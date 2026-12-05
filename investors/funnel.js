(function () {
  var cfg = window.XL_INVESTORS || {};
  var form = document.getElementById('investorForm');
  if (!form) return;
  var started = Date.now();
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

  // Optional Cloudflare Turnstile bot check (used by Supabase Auth when enabled there).
  var captchaToken = null;
  if (cfg.TURNSTILE_SITE_KEY) {
    window.xlCaptcha = function (t) { captchaToken = t; };
    var holder = document.getElementById('captcha');
    holder.innerHTML = '<div class="cf-turnstile" data-sitekey="' + cfg.TURNSTILE_SITE_KEY + '" data-callback="xlCaptcha" data-theme="dark"></div>';
    var ts = document.createElement('script'); ts.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'; ts.async = true; document.head.appendChild(ts);
  }

  function values(name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (el) { return el.value; });
  }
  function fail(msg) { var e = document.getElementById('formErr'); e.textContent = msg; e.style.display = 'block'; }
  function rpc(fn, body) {
    return fetch(cfg.SUPABASE_URL + '/rest/v1/rpc/' + fn, {
      method: 'POST', headers: { apikey: cfg.SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) { if (!r.ok) throw new Error('rpc ' + r.status); return r.json(); });
  }
  function sendLink(email) {
    var body = { email: email, create_user: true };
    if (captchaToken) body.gotrue_meta_security = { captcha_token: captchaToken };
    return fetch(cfg.SUPABASE_URL + '/auth/v1/otp?redirect_to=' + encodeURIComponent(location.origin + '/investors/materials/'), {
      method: 'POST', headers: { apikey: cfg.SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    document.getElementById('formErr').style.display = 'none';
    var d = {
      full_name: form.full_name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(),
      company: form.company.value.trim(), country: form.country.value.trim(), investor_type: form.investor_type.value,
      accredited: form.accredited.value, ventures: values('projects'), areas: values('areas'),
      message: form.message.value.trim(), consent: form.consent.checked,
      hp: form.botcheck.checked ? 'x' : '', elapsed_ms: Date.now() - started,
      utm: utm, ref: ref, referrer: document.referrer.slice(0, 300)
    };
    if (!d.full_name || !d.email || !d.country || !d.investor_type) return fail('Please fill in the required fields.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return fail('Please enter a valid email address.');
    if (!d.ventures.length) return fail('Please choose at least one opportunity.');
    if (!d.consent) return fail('Please agree to the privacy notice to continue.');
    if (cfg.TURNSTILE_SITE_KEY && !captchaToken) return fail('Please complete the verification check.');

    var btn = document.getElementById('submitBtn'); btn.disabled = true; btn.textContent = 'Sending...';
    rpc('submit_investor_lead', { p: d }).then(function (result) {
      if (result === 'rate_limited') throw new Error('rate');
      if (result === 'invalid') throw new Error('invalid');
      if (d.hp) return false;
      // Team notification (best effort) and the email-verification link.
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: cfg.WEB3FORMS_KEY, from_name: 'xsatorilabs.net investors page', replyto: d.email,
          subject: 'Investor package request: ' + d.ventures.map(function (p) { return NAMES[p] || p; }).join(', '),
          'Full name': d.full_name, Email: d.email, Phone: d.phone, Company: d.company, Country: d.country,
          'Investor type': d.investor_type, 'Accredited status': d.accredited,
          Ventures: d.ventures.map(function (p) { return NAMES[p] || p; }).join(', '), 'Areas of interest': d.areas.join(', '),
          Source: (utm.utm_source || ref || 'website') + (utm.utm_campaign ? ' / ' + utm.utm_campaign : ''), Message: d.message
        })
      }).catch(function () {});
      return sendLink(d.email);
    }).then(function (linkSent) {
      var sent = document.getElementById('sent');
      sent.innerHTML = linkSent
        ? 'Thank you. We sent a verification link to <b>' + d.email.replace(/[<>&]/g, '') + '</b>. Open it to verify your email and access your investor portal.'
        : 'Thank you. Your request was received, and our team will follow up by email.';
      sent.style.display = 'block'; form.style.display = 'none';
      sent.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function (err) {
      btn.disabled = false; btn.textContent = 'Request Investment Package';
      fail(err.message === 'rate' ? 'Too many requests. Please try again in an hour, or email hello@xsatorilabs.net.'
        : 'Something went wrong. Please check the form, or email hello@xsatorilabs.net.');
    });
  });
})();
