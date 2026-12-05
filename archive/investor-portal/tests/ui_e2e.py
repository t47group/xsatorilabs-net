import json, os, re, subprocess, sys, time, urllib.request, tempfile
from playwright.sync_api import sync_playwright
URL="https://uskllwpcwgnmkpozkwxw.supabase.co"; KEY="sb_publishable_dIRKR4znrGXCRoCuvIMzOg_ldPPllWF"
SITE="http://localhost:8080"; STORE="sb-uskllwpcwgnmkpozkwxw-auth-token"
results=[]
RUN=time.strftime("%H%M%S")
def check(n,c,info=""): results.append((n,bool(c))); print(("PASS " if c else "FAIL ")+n+("" if c else f"  -> {info}"))
def session(email,pw):
    r=urllib.request.Request(URL+"/auth/v1/token?grant_type=password",data=json.dumps({"email":email,"password":pw}).encode(),
        headers={"apikey":KEY,"Content-Type":"application/json"}); return json.load(urllib.request.urlopen(r))
srv=subprocess.Popen([sys.executable,"-m","http.server","8080","--bind","127.0.0.1"],cwd="/home/claude/xsatorilabs-net",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
tmp=tempfile.mkdtemp()
for n in ["summary.pdf","financials.pdf","financials-v2.pdf","rh.pdf"]:
    open(os.path.join(tmp,n),"wb").write(b"%PDF-1.4\n% test file "+n.encode()+b"\n"+b"x"*5000+b"\n%%EOF\n")
open(os.path.join(tmp,"import.csv"),"w").write('full_name,email,company,investor_type,ventures,status,lead_source,notes\n"Test Prospect, One '+RUN+'",ui-prospect'+RUN+'@example.test,Acme Fund '+RUN+',Venture fund,xsatori;rydehop,prospect,Test list,"note, with comma"\nTest Prospect Two '+RUN+',,Beta Family Office,Family office,pulcie,prospect,Test list,\n')
blocked=[]
def stub(route):
    blocked.append(route.request.url); route.fulfill(status=200,content_type="application/json",body='{"success":true}')
def cors_fn(route):
    if route.request.method=="OPTIONS":
        return route.fulfill(status=200,headers={"Access-Control-Allow-Origin":SITE,"Access-Control-Allow-Headers":"authorization, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"})
    r=route.fetch(headers={**route.request.headers,"origin":"https://xsatorilabs.net"})
    h=dict(r.headers); h["access-control-allow-origin"]=SITE; h["access-control-expose-headers"]="content-disposition"
    route.fulfill(response=r,headers=h)
def ctx_for(b,email=None,pw=None):
    c=b.new_context(accept_downloads=True)
    c.route("https://api.web3forms.com/**",stub); c.route(URL+"/auth/v1/otp**",stub); c.route(URL+"/functions/v1/get-document",cors_fn)
    if email:
        s=session(email,pw); c.add_init_script(f"localStorage.setItem({json.dumps(STORE)}, {json.dumps(json.dumps(s))});")
    return c
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    # 1. public form
    c=ctx_for(b); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(SITE+"/investors/?utm_source=linkedin&utm_campaign=dec-test&ref=ui-test")
    check("public page has no dollar figures", "$" not in pg.inner_text("main"))
    check("Xsatori Labs not offered as investment", pg.locator('input[name="projects"][value="xsatorilabs"]').count()==0)
    check("five ventures offered", pg.locator('input[name="projects"]').count()==5)
    pg.click('[data-project="pulcie"]'); check("Request button preselects venture", pg.is_checked('input[name="projects"][value="pulcie"]'))
    pg.fill('[name=full_name]',"UI Investor"); pg.fill('[name=email]',"ui-investor@example.test"); pg.fill('[name=country]',"United States")
    pg.select_option('[name=investor_type]',"Angel investor"); pg.select_option('[name=accredited]',"Accredited investor")
    pg.check('input[name="projects"][value="xsatori"]'); pg.check('[name=consent]')
    pg.wait_for_timeout(3000); pg.click('#submitBtn')
    pg.wait_for_selector('#sent:visible, #formErr:visible',timeout=15000)
    if pg.is_visible('#formErr'):
        check("repeat submissions rate-limited with a clear message", "Too many requests" in pg.inner_text('#formErr'), pg.inner_text('#formErr'))
    else:
        check("thank-you shown with verification message", "verification link" in pg.inner_text('#sent'))
        check("team email + magic link requested (stubbed)", any("web3forms" in u for u in blocked) and any("/otp" in u for u in blocked), blocked)
    c.close()
    c=ctx_for(b); pg=c.new_page(); pg.goto(SITE+"/investors/")
    pg.fill('[name=full_name]',"Fast Bot"); pg.fill('[name=email]',"ui-bot@example.test"); pg.fill('[name=country]',"US")
    pg.select_option('[name=investor_type]',"Other"); pg.check('input[name="projects"][value="pulcie"]'); pg.check('[name=consent]'); pg.click('#submitBtn')
    pg.wait_for_selector('#sent:visible, #formErr:visible',timeout=15000); c.close()
    # 2. investor portal before approval
    c=ctx_for(b,"ui-investor@example.test","Ui-Test-Inv-82!"); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(SITE+"/investors/materials/"); pg.wait_for_selector('#portal .box',timeout=15000)
    check("portal loads for verified investor", "verified" in pg.inner_text('#status') and "Pulcie" in pg.inner_text('#portal'), pg.inner_text('#status'))
    add=pg.locator('[data-add]')
    if add.count():
        slug=add.first.get_attribute('data-add'); add.first.click(); pg.wait_for_selector(f'[data-add="{slug}"]',state="detached",timeout=10000)
        check("investor adds a venture from portal", pg.locator(f'[data-add="{slug}"]').count()==0)
    if pg.locator('[data-add="rydehop"]').count():
        pg.click('[data-add="rydehop"]'); pg.wait_for_selector('[data-add="rydehop"]',state="detached",timeout=10000)
    pg.goto(SITE+"/investors/admin/"); pg.wait_for_selector('#denied:not(.hidden)',timeout=10000)
    check("investor is refused by admin dashboard", pg.is_visible('#denied') and not pg.is_visible('#app'))
    c.close()
    # 3. admin
    c=ctx_for(b,"ui-admin@example.test","Ui-Test-Admin-81!"); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.on("dialog",lambda d: d.accept("Test revoke reason"))
    pg.goto(SITE+"/investors/admin/"); pg.wait_for_selector('#list table',timeout=15000)
    row=pg.locator('#list tr.click',has_text="UI Investor")
    check("lead appears in pipeline", row.count()==1)
    t=row.inner_text(); check("pipeline shows ventures, source and verified", "Pulcie" in t and "Xsatori" in t and "RydeHop" in t and "linkedin" in t and "Yes" in t, t)
    cur=pg.locator('#list tr.click',has_text="UI Investor").locator('.pill').inner_text()
    pg.select_option('#fs',cur); pg.wait_for_timeout(1500); check("status filter works", pg.locator('#list tr.click',has_text="UI Investor").count()==1)
    pg.select_option('#fs',"invested"); pg.wait_for_timeout(1500); check("status filter excludes", pg.locator('#list tr.click').count()==0)
    pg.select_option('#fs',""); pg.wait_for_timeout(1500)
    pg.locator('#list tr.click',has_text="UI Investor").click(); pg.wait_for_selector('#invForm')
    pg.fill('#invForm [name=notes]',"Met at test event"); pg.select_option('#invForm [name=status]',"contacted"); pg.fill('#invForm [name=next_follow_up]',"2026-12-10")
    pg.click('#invForm button[type=submit]'); pg.wait_for_selector('#toast:has-text("Saved")',timeout=10000)
    check("admin edits status, notes, follow-up", pg.input_value('#invForm [name=status]')=="contacted")
    pg.fill('#actForm [name=summary]',"Intro call"); pg.click('#actForm button'); pg.wait_for_selector('text=Intro call',timeout=10000); check("activity logged", True)
    pg.select_option('#grantForm [name=venture]',"xsatori"); pg.fill('#grantForm [name=reason]',"Qualified after call"); pg.click('#grantForm button')
    pg.wait_for_selector('#toast:has-text("Access granted")',timeout=10000); pg.wait_for_selector('[data-revoke]',timeout=10000); pg.wait_for_timeout(1000); check("restricted access granted", "Active" in pg.inner_text('[data-pane=detail]'))
    # documents
    pg.click('#tabs [data-tab=documents]'); pg.wait_for_selector('#docForm')
    def add_doc(v,title,cat,tier,f):
        pg.select_option('#docForm [name=venture]',v); pg.fill('#docForm [name=title]',title); pg.select_option('#docForm [name=category]',cat)
        pg.select_option('#docForm [name=tier]',tier); pg.set_input_files('#docForm [name=file]',os.path.join(tmp,f)); pg.click('#docForm button')
        pg.wait_for_selector(f'#docList h3:has-text("{title}")',timeout=15000)
    add_doc("pulcie","UI Pulcie summary "+RUN,"executive_summary","general","summary.pdf")
    add_doc("xsatori","UI Xsatori projections "+RUN,"financial_projections","restricted","financials.pdf")
    add_doc("rydehop","UI RydeHop budget "+RUN,"commercialization_budget","restricted","rh.pdf")
    check("admin uploads three documents", pg.locator('#docList .panel',has_text=RUN).count()==3)
    panel=pg.locator('#docList .panel',has_text="UI Xsatori projections "+RUN)
    panel.locator('input[type=file]').set_input_files(os.path.join(tmp,"financials-v2.pdf")); panel.locator('[data-notes]').fill("Updated Q1")
    panel.locator('[data-up]').click(); pg.wait_for_function("[...document.querySelectorAll('#docList .panel')].some(p=>p.textContent.includes('"+RUN+"')&&p.textContent.includes('financials-v2.pdf'))",timeout=15000)
    panel=pg.locator('#docList .panel',has_text="UI Xsatori projections "+RUN)
    check("new version becomes current", "v2" in panel.inner_text() and panel.locator('[data-cur]').count()==1)
    c.close()
    # 4. portal after approval
    c=ctx_for(b,"ui-investor@example.test","Ui-Test-Inv-82!"); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(SITE+"/investors/materials/"); pg.wait_for_selector('#portal .doc',timeout=15000)
    txt=pg.inner_text('#portal')
    check("general doc downloadable", pg.locator('.doc:has-text("UI Pulcie summary '+RUN+'") [data-doc]').count()==1, txt)
    check("approved restricted doc downloadable", pg.locator('.doc:has-text("UI Xsatori projections '+RUN+'") [data-doc]').count()==1, txt)
    check("unapproved restricted doc gated", "Available after review" in pg.inner_text('.doc:has-text("UI RydeHop budget '+RUN+'")'), txt)
    check("portal shows version 2", "version 2" in pg.inner_text('.doc:has-text("UI Xsatori projections '+RUN+'")'))
    with pg.expect_download(timeout=20000) as d: pg.click('.doc:has-text("UI Xsatori projections '+RUN+'") [data-doc]')
    path=d.value.path(); data=open(path,"rb").read()
    check("download delivers current version file", b"financials-v2.pdf" in data and d.value.suggested_filename=="financials-v2.pdf", d.value.suggested_filename)
    c.close()
    # 5. admin: tracking, revoke, CSV, logs, settings
    c=ctx_for(b,"ui-admin@example.test","Ui-Test-Admin-81!"); pg=c.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.on("dialog",lambda d: d.accept("Test revoke reason"))
    pg.goto(SITE+"/investors/admin/"); pg.wait_for_selector('#list table',timeout=15000); pg.wait_for_timeout(1500)
    check("pipeline counts completed download", re.search(r"\b[1-9]\d* / [1-9]",  pg.locator('#list tr.click',has_text="UI Investor").inner_text()))
    pg.locator('#list tr.click',has_text="UI Investor").click(); pg.wait_for_selector('[data-revoke]')
    check("document activity shows served", "served" in pg.inner_text('[data-pane=detail]'))
    pg.locator('[data-revoke]').first.click(); pg.wait_for_selector('#toast:has-text("Access revoked")',timeout=10000); pg.wait_for_selector('[data-pane=detail] td:has-text("Test revoke reason")',timeout=10000); check("access revoked with reason", "Test revoke reason" in pg.inner_text('[data-pane=detail]'))
    pg.click('#tabs [data-tab=import]'); pg.set_input_files('#csvFile',os.path.join(tmp,"import.csv")); pg.fill('#csvSource',"UI test import"); pg.click('#csvGo')
    pg.wait_for_selector('#csvOut:has-text("Done")',timeout=15000); check("CSV import creates 2 prospects", "2 created" in pg.inner_text('#csvOut'), pg.inner_text('#csvOut'))
    with pg.expect_download() as d: pg.click('#expAll')
    csv=open(d.value.path()).read(); check("bot-speed submission not stored", "ui-bot@example.test" not in csv)
    check("CSV export includes imported + inbound", "Test Prospect, One "+RUN in csv and "ui-investor@example.test" in csv and "Acme Fund" in csv)
    pg.click('#tabs [data-tab=pipeline]'); pg.select_option('#fo',"outbound"); pg.wait_for_timeout(1500)
    check("outbound filter shows imported prospects", pg.locator('#list tr.click').count()>=2)
    pg.click('#tabs [data-tab=activity]'); pg.wait_for_selector('[data-pane=activity] h3:has-text("Audit log")',timeout=10000)
    a=pg.inner_text('[data-pane=activity]'); check("audit log records grant and revoke", "access_grants" in a and "ui-admin@example.test" in a)
    pg.click('#tabs [data-tab=settings]'); pg.wait_for_selector('#newA'); check("settings list ventures and admins", "hookahroyale" in pg.inner_text('[data-pane=settings]') and "ui-admin@example.test" in pg.inner_text('[data-pane=settings]'))
    c.close(); b.close()
srv.terminate()
check("no JavaScript errors on any page", not errs, errs)
print(f"\n{sum(r for _,r in results)}/{len(results)} passed")
