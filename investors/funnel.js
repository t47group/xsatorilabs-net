(function () {
  var cfg = window.XL_INVESTORS || {};
  var live = !!(cfg.SUPABASE_URL && cfg.SUPABASE_PUBLISHABLE_KEY);
  var form = document.getElementById('investorForm');
  if (!form) return;
  var NAMES = { xsatori: 'Xsatori', rydehop: 'RydeHop', pulcie: 'Pulcie', buildmyboo: 'Build My Boo', hookahroyale: 'Hookah Royale', xsatorilabs: 'Xsatori Labs (strategic partnership)' };

  function select(project) {
    var box = form.querySelector('input[name="projects"][value="' + project + '"]');
    if (box) box.checked = true;
  }
  document.querySelectorAll('[data-project]').forEach(function (a) {
    a.addEventListener('click', function () { select(a.getAttribute('data-project')); });
  });
  var q = new URLSearchParams(location.search).get('project');
  if (q) { select(q); }

  function values(name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (el) { return el.value; });
  }
  function fail(msg) { var e = document.getElementById('formErr'); e.textContent = msg; e.style.display = 'block'; }

  function loadSupabase() {
    return new Promise(function (res, rej) {
      if (window.supabase) return res(window.supabase);
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      s.onload = function () { res(window.supabase); };
      s.onerror = function () { rej(new Error('Could not load the investor portal.')); };
      document.head.appendChild(s);
    });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    document.getElementById('formErr').style.display = 'none';
    if (form.botcheck.checked) return;
    var d = {
      full_name: form.full_name.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(),
      company: form.company.value.trim(), country: form.country.value.trim(), investor_type: form.investor_type.value,
      accredited: form.accredited.value, projects: values('projects'), areas: values('areas'),
      message: form.message.value.trim(), consent: form.consent.checked
    };
    if (!d.full_name || !d.email || !d.country || !d.investor_type) return fail('Please fill in the required fields.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return fail('Please enter a valid email address.');
    if (!d.projects.length) return fail('Please choose at least one opportunity.');
    if (!d.consent) return fail('Please agree to the privacy notice to continue.');

    var btn = document.getElementById('submitBtn'); btn.disabled = true; btn.textContent = 'Sending...';

    // 1) Notify the team of every submission.
    var notify = fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: cfg.WEB3FORMS_KEY, subject: 'Investor package request: ' + d.projects.map(function (p) { return NAMES[p]; }).join(', '),
        from_name: 'xsatorilabs.net investors page', replyto: d.email,
        'Full name': d.full_name, Email: d.email, Phone: d.phone, Company: d.company, Country: d.country,
        'Investor type': d.investor_type, 'Accredited status': d.accredited,
        Projects: d.projects.map(function (p) { return NAMES[p]; }).join(', '), 'Areas of interest': d.areas.join(', '),
        Message: d.message, Consent: 'Yes'
      })
    }).then(function (r) { return r.json(); });

    // 2) Save the lead and send the verification link (once the portal is configured).
    var portal = !live ? Promise.resolve(false) : loadSupabase().then(function (sb) {
      var client = sb.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_PUBLISHABLE_KEY);
      return client.rpc('submit_investor_lead', {
        p_full_name: d.full_name, p_email: d.email, p_phone: d.phone, p_company: d.company, p_country: d.country,
        p_investor_type: d.investor_type, p_accredited: d.accredited, p_projects: d.projects, p_areas: d.areas,
        p_message: d.message, p_consent: d.consent
      }).then(function (r) {
        if (r.error) throw r.error;
        return client.auth.signInWithOtp({ email: d.email, options: { emailRedirectTo: location.origin + '/investors/materials/' } });
      }).then(function (r) { if (r.error) throw r.error; return true; });
    });

    Promise.all([notify, portal]).then(function (res) {
      var ok = res[0] && res[0].success;
      if (!ok && !res[1]) throw new Error('send failed');
      var sent = document.getElementById('sent');
      sent.innerHTML = res[1]
        ? 'Thank you. We sent a verification link to <b>' + d.email.replace(/</g, '&lt;') + '</b>. Open it to verify your email and access your investor portal.'
        : 'Thank you. Your request was received, and we will email your investment package after review.';
      sent.style.display = 'block'; form.style.display = 'none';
      sent.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'Request Investment Package';
      fail('Something went wrong. Please try again, or email hello@xsatorilabs.net.');
    });
  });
})();
