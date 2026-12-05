// Investor inquiry form. Sends through Web3Forms, the same form service and key as the
// site's contact form, with the same honeypot spam check. No accounts or database.
(function () {
  var WEB3FORMS_KEY = 'e0ab7440-77a9-4c91-b01f-16f6baeb9d51';
  var CONTACT = 'investors@xsatorilabs.net';
  var MIN_MS = 3000;   // quick submissions are held briefly; real people with autofill still get through
  var NAMES = { xsatori: 'Xsatori', rydehop: 'RydeHop', pulcie: 'Pulcie', buildmyboo: 'Build My Boo', hookahroyale: 'Hookah Royale' };
  var AREAS = { capital_investment: 'Capital investment', marketing_distribution: 'Marketing and distribution',
    strategic_partnership: 'Strategic partnership', acquisition_licensing: 'Acquisition or licensing' };
  var form = document.getElementById('investorForm');
  if (!form) return;
  var started = Date.now();
  var params = new URLSearchParams(location.search);
  var source = ['utm_source', 'utm_medium', 'utm_campaign'].map(function (k) { return params.get(k); }).filter(Boolean).join(' / ') || params.get('ref') || '';
  try { if (source) sessionStorage.setItem('xl_src', source); else source = sessionStorage.getItem('xl_src') || ''; } catch (e) { /* storage unavailable */ }

  function select(project) { var box = form.querySelector('input[name="projects"][value="' + project + '"]'); if (box) box.checked = true; }
  document.querySelectorAll('[data-project]').forEach(function (a) { a.addEventListener('click', function () { select(a.getAttribute('data-project')); }); });
  if (params.get('project')) select(params.get('project'));

  function values(name) { return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (el) { return el.value; }); }
  function fail(msg) { var e = document.getElementById('formErr'); e.textContent = msg; e.style.display = 'block'; }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    document.getElementById('formErr').style.display = 'none';
    var d = {
      name: form.full_name.value.trim(), email: form.email.value.trim(), company: form.company.value.trim(),
      country: form.country.value.trim(), type: form.investor_type.value, ventures: values('projects'),
      areas: values('areas'), message: form.message.value.trim()
    };
    if (!d.name || !d.email || !d.country || !d.type) return fail('Please fill in the required fields.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return fail('Please enter a valid email address.');
    if (!d.ventures.length) return fail('Please choose at least one opportunity.');
    if (!form.consent.checked) return fail('Please agree to the privacy notice to continue.');
    if (form.botcheck.checked) return fail('We could not send this request. Please email ' + CONTACT + '.');

    var btn = document.getElementById('submitBtn'); btn.disabled = true; btn.textContent = 'Sending...';
    var ventureNames = d.ventures.map(function (v) { return NAMES[v] || v; });
    var payload = {
      access_key: WEB3FORMS_KEY, botcheck: false,
      subject: 'Investor inquiry: ' + d.name + (d.company ? ' (' + d.company + ')' : '') + ' – ' + ventureNames.join(', '),
      from_name: 'Xsatori Labs | Investor Relations', replyto: d.email,
      'Full name': d.name, Email: d.email, Company: d.company || '—', Country: d.country, 'Investor type': d.type,
      'Ventures of interest': ventureNames.join(', '),
      'Partnership interests': d.areas.map(function (a) { return AREAS[a] || a; }).join(', ') || '—',
      Message: d.message || '—', Source: source || 'xsatorilabs.net/investors', 'Privacy consent': 'Yes'
    };
    new Promise(function (r) { setTimeout(r, Math.max(0, MIN_MS - (Date.now() - started))); }).then(function () {
      return fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload)
      });
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || 'send'); }); })
      .then(function () {
        var links = d.ventures.map(function (v) { return '<a href="/investors/overview/#' + v + '" style="text-decoration:underline">' + esc(NAMES[v] || v) + '</a>'; }).join(', ');
        var sent = document.getElementById('sent');
        sent.innerHTML = '<b>Thank you, ' + esc(d.name.split(' ')[0]) + '.</b> Your request was received, and our team will follow up personally from ' + CONTACT + '.' +
          '<br><br>In the meantime, here is our nonconfidential overview: ' + links + '.' +
          '<br><br><a class="btn" href="/investors/overview/" style="display:inline-block;margin-top:4px">Open the portfolio overview</a>';
        sent.style.display = 'block'; form.style.display = 'none';
        sent.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).catch(function () {
        btn.disabled = false; btn.textContent = 'Request Investment Package';
        fail('Your request could not be sent. Please try again in a moment, or email ' + CONTACT + '.');
      });
  });
})();
