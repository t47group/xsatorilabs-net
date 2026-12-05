(function () {
  var cfg = window.XL_INVESTORS || {};
  var statusEl = document.getElementById('status'), portal = document.getElementById('portal');
  var CATS = { executive_summary: 'Executive summary', product_overview: 'Product overview', product_demo: 'Product demonstration',
    pitch_deck: 'Investor pitch deck', commercialization_budget: '12-month commercialization budget', financial_projections: 'Financial projections',
    ownership_structure: 'Ownership and equity structure', investment_terms: 'Proposed investment terms', due_diligence: 'Due diligence',
    portfolio_overview: 'Portfolio overview', other: 'Document' };
  var STATE = { needs_approval: 'Available after review', needs_nda: 'Requires a signed NDA' };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  if (!cfg.SUPABASE_URL || !window.supabase) { statusEl.textContent = 'The investor portal is unavailable right now. Please email investors@xsatorilabs.net.'; return; }
  var sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_PUBLISHABLE_KEY, { auth: { flowType: 'implicit', detectSessionInUrl: true } });

  var captcha = window.xlCaptcha(document.getElementById('relinkCaptcha'));
  document.getElementById('relink').addEventListener('submit', function (e) {
    e.preventDefault();
    var note = document.getElementById('relinkNote');
    if (captcha.required && !captcha.token()) { note.textContent = 'Please complete the verification check first.'; return; }
    sb.auth.signInWithOtp({ email: document.getElementById('r-email').value.trim(),
      options: { shouldCreateUser: false, emailRedirectTo: location.origin + '/investors/materials/', captchaToken: captcha.token() || undefined } })
      .finally(function () { captcha.reset(); note.textContent = 'If that email has a request on file, a new link is on its way from investors@xsatorilabs.net.'; });
  });
  document.getElementById('signout').addEventListener('click', function (e) { e.preventDefault(); sb.auth.signOut().then(function () { location.href = '/investors/'; }); });

  function download(docId, btn) {
    btn.disabled = true; btn.textContent = 'Preparing...';
    sb.auth.getSession().then(function (r) {
      var s = r.data.session; if (!s) throw new Error('signed out');
      return fetch(cfg.SUPABASE_URL + '/functions/v1/get-document', {
        method: 'POST', headers: { Authorization: 'Bearer ' + s.access_token, apikey: cfg.SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ document_id: docId })
      });
    }).then(function (res) {
      if (!res.ok) throw new Error(String(res.status));
      var m = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') || '');
      return res.blob().then(function (b) { return { blob: b, name: m ? m[1] : 'document' }; });
    }).then(function (f) {
      var url = URL.createObjectURL(f.blob), a = document.createElement('a');
      a.href = url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    }).catch(function () { alert('This document is not available to you right now.'); })
      .finally(function () { btn.disabled = false; btn.textContent = 'Download'; });
  }

  function addVenture(slug, btn) {
    btn.disabled = true;
    sb.rpc('request_my_venture', { p_venture: slug }).then(function (r) { if (r.error) throw r.error; load(); })
      .catch(function () { btn.disabled = false; alert('Could not add that venture. Please try again.'); });
  }

  function render(rows, ventures, mine) {
    var by = {}, order = [];
    mine.forEach(function (v) { by[v.slug] = { name: v.name, docs: [] }; order.push(v.slug); });
    rows.forEach(function (r) { if (!by[r.venture]) { by[r.venture] = { name: r.venture_name, docs: [] }; order.push(r.venture); } by[r.venture].docs.push(r); });
    if (!rows.length && !order.length) {
      statusEl.innerHTML = 'We could not find an investment package request for this email. Please <a href="/investors/#request" style="text-decoration:underline">submit the request form</a> with this address, or email investors@xsatorilabs.net.';
      portal.innerHTML = ''; return;
    }
    statusEl.textContent = rows.some(function (r) { return r.state === 'available'; })
      ? 'Your email is verified. Overview materials are available now; financial and investment materials are released after review.'
      : 'Your email is verified. Your materials are being prepared, and our team will be in touch.';
    var html = order.map(function (v) {
      if (!by[v].docs.length) return '<div class="box proj"><h3>' + esc(by[v].name) + '</h3><p class="pending">Materials for this venture are being prepared. We will email you when they are ready.</p></div>';
      return '<div class="box proj"><h3>' + esc(by[v].name) + '</h3>' + by[v].docs.map(function (d) {
        var right = d.state === 'available'
          ? '<button class="btn" data-doc="' + esc(d.document_id) + '" style="border:none;cursor:pointer">Download</button>'
          : '<span class="pending">' + esc(STATE[d.state] || 'Not available yet') + '</span>';
        return '<div class="doc"><div><b>' + esc(d.title) + '</b><small>' + esc(CATS[d.category] || '') +
          (d.version ? ' &middot; version ' + esc(d.version) : '') + (d.description ? ' &middot; ' + esc(d.description) : '') + '</small></div>' + right + '</div>';
      }).join('') + '</div>';
    }).join('');
    var others = ventures.filter(function (v) { return order.indexOf(v.slug) < 0; });
    if (others.length) {
      html += '<div class="box proj"><h3>Interested in another venture?</h3><p style="color:var(--muted);margin-bottom:12px">Add it to your request and its overview materials will appear here.</p>' +
        others.map(function (v) { return '<button class="btn ghost" data-add="' + esc(v.slug) + '" style="cursor:pointer;margin:0 8px 8px 0">+ ' + esc(v.name) + '</button>'; }).join('') + '</div>';
    }
    portal.innerHTML = html;
    portal.querySelectorAll('[data-doc]').forEach(function (b) { b.addEventListener('click', function () { download(b.getAttribute('data-doc'), b); }); });
    portal.querySelectorAll('[data-add]').forEach(function (b) { b.addEventListener('click', function () { addVenture(b.getAttribute('data-add'), b); }); });
  }

  function load() {
    return Promise.all([sb.rpc('get_my_investor_materials'), sb.rpc('public_ventures'), sb.rpc('get_my_ventures')]).then(function (res) {
      if (res[0].error) throw res[0].error;
      render(res[0].data || [], res[1].data || [], res[2].data || []);
    });
  }

  sb.auth.getSession().then(function (r) {
    if (!r.data.session) {
      statusEl.textContent = 'Sign in with the link we emailed you.';
      document.getElementById('login').style.display = 'block';
      return;
    }
    document.getElementById('signout').style.display = 'inline';
    history.replaceState(null, '', location.pathname);
    return load();
  }).catch(function () { statusEl.textContent = 'Something went wrong loading your portal. Please email investors@xsatorilabs.net.'; });
})();
