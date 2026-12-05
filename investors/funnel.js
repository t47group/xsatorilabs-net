(function () {
  var cfg = window.XL_INVESTORS || {};
  var form = document.getElementById('investorForm');
  if (!form) return;
  var started = Date.now();
  var MIN_MS = 3000;      // the server rejects anything under 2.5 s as automated
  var CONTACT = 'investors@xsatorilabs.net';
  var NAMES = { xsatori: 'Xsatori', rydehop: 'RydeHop', pulcie: 'Pulcie', buildmyboo: 'Build My Boo', hookahroyale: 'Hookah Royale' };
  var params = new URLSearchParams(location.search);
  var utm = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { if (params.get(k)) utm[k] = params.get(k).slice(0, 100); });
  try {
    if (Object.keys(utm).length) sessionStorage.setItem('xl_utm', JSON.stringify(utm));
    else utm = JSON.parse(sessionStorage.getItem('xl_utm') || '{}');
  } catch (e) { /* storage unavailable */ }
  var ref = (params.get('ref') || '').slice(0, 100);

  function select(project) {
    var box = form.querySelector('input[name="projects"][value="' + project + '"]');
    if (box) box.checked = true;
  }
  document.querySelectorAll('[data-project]').forEach(function (a) {
    a.addEventListener('click', function () { select(a.getAttribute('data-project')); });
  });
  if (params.get('project')) select(params.get('project'));

  var captcha = window.xlCaptcha(document.getElementById('captcha'));

  function values(name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (el) { return el.value; });
  }
  function fail(msg) { var e = document.getElementById('formErr'); e.textContent = msg; e.style.display = 'block'; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, Math.max(0, ms)); }); }
  function rpc(fn, body) {
    return fetch(cfg.SUPABASE_URL + '/rest/v1/rpc/' + fn, {
      method: 'POST', headers: { apikey: cfg.SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) { if (!r.ok) throw new Error('rpc'); return r.json(); });
  }
  function sendLink(email, token) {
    var body = { email: email, create_user: true };
    if (token) body.gotrue_meta_security = { captcha_token: token };
    return fetch(cfg.SUPABASE_URL + '/auth/v1/otp?redirect_to=' + encodeURIComponent(location.origin + '/investors/materials/'), {
      method: 'POST', headers: { apikey: cfg.SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  function notifyTeam(d) {
    return fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: cfg.WEB3FORMS_KEY, from_name: 'Xsatori Labs | Investor Relations', replyto: d.email,
        subject: 'New investor inquiry: ' + d.full_name + ' (' + d.ventures.map(function (p) { return NAMES[p] || p; }).join(', ') + ')',
        'Full name': d.full_name, Email: d.email, Phone: d.phone, Company: d.company, Country: d.country,
        'Investor type': d.investor_type, 'Accredited status': d.accredited,
        Ventures: d.ventures.map(function (p) { return NAMES[p] || p; }).join(', '), 'Areas of interest': d.areas.join(', '),
        Source: (utm.utm_source || ref || 'website') + (utm.utm_campaign ? ' / ' + utm.utm_campaign : ''), Message: d.message,
        'Admin dashboard': location.origin + '/investors/admin/'
      })
    }).catch(function () {});
  }
  function done(html) {
    var sent = document.getElementById('sent');
    sent.innerHTML = html; sent.style.display = 'block'; form.style.display = 'none';
    sent.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    document.getElementById('formErr').style.display = 'none';
    var d = {
      full_name: form.full_name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(),
      company: form.company.value.trim(), country: form.country.value.trim(), investor_type: form.investor_type.value,
      accredited: form.accredited.value, ventures: values('projects'), areas: values('areas'),
      message: form.message.value.trim(), consent: form.consent.checked,
      hp: form.botcheck.checked ? 'x' : '', utm: utm, ref: ref, referrer: document.referrer.slice(0, 300)
    };
    if (!d.full_name || !d.email || !d.country || !d.investor_type) return fail('Please fill in the required fields.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return fail('Please enter a valid email address.');
    if (!d.ventures.length) return fail('Please choose at least one opportunity.');
    if (!d.consent) return fail('Please agree to the privacy notice to continue.');
    var token = captcha.token();
    if (captcha.required && !token) return fail('Please complete the verification check above the button.');

    var btn = document.getElementById('submitBtn'); btn.disabled = true; btn.textContent = 'Sending...';
    // A person using autofill can finish quickly; hold the request until the minimum time has passed.
    wait(MIN_MS - (Date.now() - started)).then(function () {
      d.elapsed_ms = Date.now() - started;
      return rpc('submit_investor_lead', { p: d });
    }).then(function (result) {
      if (result !== 'ok') throw new Error(result);
      notifyTeam(d);
      return sendLink(d.email, token).then(function (linkSent) {
        done(linkSent
          ? 'Thank you. We sent a verification link to <b>' + d.email.replace(/[<>&]/g, '') + '</b> from ' + CONTACT + '. Open it to verify your email and access your investor portal.'
          : 'Thank you. Your request was received, but we could not send the verification email just now. Our team will follow up from ' + CONTACT + '.');
      });
    }).catch(function (err) {
      btn.disabled = false; btn.textContent = 'Request Investment Package'; captcha.reset();
      var m = err && err.message;
      fail(m === 'rate_limited' ? 'Too many requests from this connection or email. Please try again in an hour, or email ' + CONTACT + '.'
        : m === 'invalid' ? 'Some details could not be accepted. Please check the form and try again.'
        : m === 'rejected' ? 'We could not confirm this submission came from a person. Please try again, or email ' + CONTACT + '.'
        : 'Something went wrong. Please try again, or email ' + CONTACT + '.');
    });
  });
})();
