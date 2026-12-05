(function () {
  var cfg = window.XL_INVESTORS || {};
  var statusEl = document.getElementById('status'), portal = document.getElementById('portal');
  var NAMES = { xsatori: 'Xsatori', rydehop: 'RydeHop', pulcie: 'Pulcie', buildmyboo: 'Build My Boo', hookahroyale: 'Hookah Royale', xsatorilabs: 'Xsatori Labs (strategic partnership)' };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_PUBLISHABLE_KEY || !window.supabase) {
    statusEl.textContent = 'The investor portal is not open yet. Please request materials and our team will follow up by email.';
    return;
  }
  var sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_PUBLISHABLE_KEY);

  document.getElementById('relink').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('r-email').value.trim();
    sb.auth.signInWithOtp({ email: email, options: { shouldCreateUser: false, emailRedirectTo: location.origin + '/investors/materials/' } })
      .finally(function () { document.getElementById('relinkNote').textContent = 'If that email has a request on file, a new link is on its way.'; });
  });
  document.getElementById('signout').addEventListener('click', function (e) {
    e.preventDefault(); sb.auth.signOut().then(function () { location.reload(); });
  });

  function open(docId, btn) {
    btn.disabled = true; btn.textContent = 'Opening...';
    sb.rpc('open_investor_document', { p_document_id: docId }).then(function (r) {
      if (r.error || !r.data) throw r.error || new Error('not allowed');
      return sb.storage.from(cfg.BUCKET).createSignedUrl(r.data, 300);
    }).then(function (r) {
      if (r.error) throw r.error;
      window.open(r.data.signedUrl, '_blank', 'noopener');
    }).catch(function () { alert('This document is not available to you yet.'); })
      .finally(function () { btn.disabled = false; btn.textContent = 'Open'; });
  }

  function render(rows) {
    if (!rows.length) {
      statusEl.textContent = 'Your email is verified. Your materials are being prepared, and our team will be in touch.';
      return;
    }
    statusEl.textContent = 'Your email is verified. Overview materials are available now; financial and investment materials are released after review.';
    var by = {};
    rows.forEach(function (r) { (by[r.project] = by[r.project] || []).push(r); });
    portal.innerHTML = Object.keys(by).map(function (p) {
      return '<div class="box proj"><h3>' + esc(NAMES[p] || p) + '</h3>' + by[p].map(function (d) {
        var right = d.available
          ? '<button class="btn" data-doc="' + esc(d.document_id) + '" style="border:none;cursor:pointer">Open</button>'
          : '<span class="pending">' + (d.tier === 'restricted' ? 'Available after review' : 'Coming soon') + '</span>';
        return '<div class="doc"><div><b>' + esc(d.title) + '</b><small>' + esc(d.description) + '</small></div>' + right + '</div>';
      }).join('') + '</div>';
    }).join('');
    portal.querySelectorAll('[data-doc]').forEach(function (b) {
      b.addEventListener('click', function () { open(b.getAttribute('data-doc'), b); });
    });
  }

  sb.auth.getSession().then(function (r) {
    var session = r.data && r.data.session;
    if (!session) {
      statusEl.textContent = 'Sign in with the link we emailed you.';
      document.getElementById('login').style.display = 'block';
      return;
    }
    document.getElementById('signout').style.display = 'inline';
    return sb.rpc('get_my_investor_materials').then(function (res) {
      if (res.error) throw res.error;
      render(res.data || []);
    });
  }).catch(function () { statusEl.textContent = 'Something went wrong loading your portal. Please email hello@xsatorilabs.net.'; });
})();
