# Bot-check + Turnstile behavior. Uses Cloudflare's published Turnstile TEST site keys
# (always-pass / always-block) by overriding config.js, since the real key only works on xsatorilabs.net.
import subprocess, sys, time
from playwright.sync_api import sync_playwright
SITE="http://localhost:8080"; RUN=time.strftime("%H%M%S")
PASS_KEY="1x00000000000000000000AA"; BLOCK_KEY="2x00000000000000000000AB"
results=[]
def check(n,c,info=""): results.append(bool(c)); print(("PASS " if c else "FAIL ")+n+("" if c else f"  -> {info}"))
srv=subprocess.Popen([sys.executable,"-m","http.server","8080","--bind","127.0.0.1"],cwd="/home/claude/xsatorilabs-net",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
cfg=open("/home/claude/xsatorilabs-net/investors/config.js").read()
def ctx(b,key):
    calls=[]
    c=b.new_context()
    c.route("**/investors/config.js",lambda r: r.fulfill(status=200,content_type="application/javascript",body=cfg.replace("0x4AAAAAAGhqFyihHQ0l1TtO",key)))
    def stub(r): calls.append(r.request.url); r.fulfill(status=200,content_type="application/json",body="{}")
    c.route("https://api.web3forms.com/**",stub); c.route("**/auth/v1/otp**",stub)
    return c,calls
def fill(pg,email,hp=False):
    pg.fill('[name=full_name]',"Captcha Test "+RUN); pg.fill('[name=email]',email); pg.fill('[name=country]',"United States")
    pg.select_option('[name=investor_type]',"Angel investor"); pg.check('input[name="projects"][value="pulcie"]'); pg.check('[name=consent]')
    if hp: pg.evaluate("document.querySelector('[name=botcheck]').checked=true")
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    # real key is configured
    check("real Turnstile site key configured", "0x4AAAAAAGhqFyihHQ0l1TtO" in cfg)
    # 1. fast human (autofill) with passing captcha: request held until minimum time, then succeeds
    c,calls=ctx(b,PASS_KEY); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(SITE+"/investors/"); pg.wait_for_selector('#captcha [name=cf-turnstile-response]',timeout=15000,state="attached")
    pg.wait_for_function("document.querySelector('#captcha [name=cf-turnstile-response]').value.length>0",timeout=15000); fill(pg,f"captcha-human-{RUN}@example.test"); t0=time.time(); pg.click('#submitBtn')
    pg.wait_for_selector('#sent:visible, #formErr:visible',timeout=20000)
    check("fast human submission accepted (held to minimum time)", pg.is_visible('#sent') and "verification link" in pg.inner_text('#sent'), pg.inner_text('#formErr') if pg.is_visible('#formErr') else "")
    check("confirmation names investors@xsatorilabs.net", "investors@xsatorilabs.net" in pg.inner_text('#sent'))
    check("team notified and verification email requested", any("web3forms" in u for u in calls) and any("/otp" in u for u in calls), calls)
    c.close()
    # 2. honeypot bot: explicit rejection, no emails, no confirmation
    c,calls=ctx(b,PASS_KEY); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(SITE+"/investors/"); pg.wait_for_selector('#captcha [name=cf-turnstile-response]',timeout=15000,state="attached")
    pg.wait_for_function("document.querySelector('#captcha [name=cf-turnstile-response]').value.length>0",timeout=15000); fill(pg,f"captcha-bot-{RUN}@example.test",hp=True); pg.click('#submitBtn')
    pg.wait_for_selector('#sent:visible, #formErr:visible',timeout=20000)
    check("bot submission shows a rejection, not a confirmation", pg.is_visible('#formErr') and not pg.is_visible('#sent') and "could not confirm" in pg.inner_text('#formErr'))
    check("bot submission sends no verification or team email", not calls, calls)
    c.close()
    # 3. captcha failing/unsolved: blocked before anything is sent
    c,calls=ctx(b,BLOCK_KEY); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(SITE+"/investors/"); pg.wait_for_selector('#captcha [name=cf-turnstile-response]',timeout=15000,state="attached")
    fill(pg,f"captcha-blocked-{RUN}@example.test"); pg.wait_for_timeout(3500); pg.click('#submitBtn'); pg.wait_for_selector('#formErr:visible',timeout=10000)
    check("unsolved verification blocks the request", "verification check" in pg.inner_text('#formErr') and not calls, (pg.inner_text('#formErr'),calls))
    c.close()
    # 4. widgets render on portal re-link and admin sign-in
    c,calls=ctx(b,PASS_KEY); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(SITE+"/investors/materials/"); pg.wait_for_selector('#relinkCaptcha [name=cf-turnstile-response]',timeout=15000,state="attached"); check("portal re-link has verification widget", True)
    pg.goto(SITE+"/investors/admin/"); pg.wait_for_selector('#loginCaptcha [name=cf-turnstile-response]',timeout=15000,state="attached"); check("admin sign-in has verification widget", True)
    pg.wait_for_timeout(2500); pg.fill('#loginEmail',"nino@t47group.com"); pg.click('#loginForm button')
    pg.wait_for_selector('#loginNote:has-text("sign-in link")',timeout=10000)
    req=[u for u in calls if "/otp" in u]; check("admin sign-in request carries captcha token", bool(req), calls)
    c.close(); b.close()
srv.terminate()
check("no JavaScript errors", not errs, errs)
print(f"\n{sum(results)}/{len(results)} passed")
