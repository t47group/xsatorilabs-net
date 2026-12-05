(function () {
  'use strict';
  var cfg = window.XL_INVESTORS || {};
  var sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_PUBLISHABLE_KEY, { auth: { flowType: 'implicit', detectSessionInUrl: true } });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m) { var t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(function () { t.style.display = 'none'; }, 3500); }
  function day(d) { return d ? String(d).slice(0, 10) : ''; }
  function when(d) { return d ? new Date(d).toLocaleString() : ''; }
  function ok(r) { if (r.error) { toast('Error: ' + r.error.message); throw r.error; } return r.data; }

  var STATUSES = ['prospect', 'new', 'contacted', 'meeting', 'diligence', 'partnered', 'invested', 'passed', 'not_a_fit'];
  var TYPES = ['Angel investor', 'Angel group', 'Venture fund', 'Family office', 'Accelerator', 'Corporate or strategic investor',
    'Marketing or operating partner', 'Industry partner', 'Potential acquirer', 'Other'];
  var CATS = ['executive_summary', 'product_overview', 'product_demo', 'pitch_deck', 'commercialization_budget', 'financial_projections',
    'ownership_structure', 'investment_terms', 'due_diligence', 'portfolio_overview', 'other'];
  var ventures = [];
  function vname(s) { var v = ventures.filter(function (x) { return x.slug === s; })[0]; return v ? v.name : s; }
  function opts(list, sel, blank) { return (blank ? '<option value="">' + esc(blank) + '</option>' : '') + list.map(function (o) { var v = o.value !== undefined ? o.value : o, l = o.label || o; return '<option value="' + esc(v) + '"' + (String(v) === String(sel == null ? '' : sel) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join(''); }
  function vopts(sel, blank) { return opts(ventures.map(function (v) { return { value: v.slug, label: v.name }; }), sel, blank); }

  // ---------------------------------------------------------------- tabs
  function show(tab) {
    $$('#tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === tab); });
    $$('[data-pane]').forEach(function (p) { p.classList.toggle('hidden', p.getAttribute('data-pane') !== tab); });
    var fn = { pipeline: pipeline, documents: documents, import: importExport, activity: activityLog, settings: settings }[tab];
    if (fn) fn();
  }
  $$('#tabs button').forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-tab')); }); });

  // ---------------------------------------------------------------- pipeline
  var filters = { q: '', status: '', venture: '', origin: '', due: false };
  function pipeline() {
    var pane = $('[data-pane="pipeline"]');
    pane.innerHTML = '<div class="bar"><input id="fq" placeholder="Search name, email, company" value="' + esc(filters.q) + '" style="min-width:240px">' +
      '<select id="fs">' + opts(STATUSES, filters.status, 'All statuses') + '</select>' +
      '<select id="fv">' + vopts(filters.venture, 'All ventures') + '</select>' +
      '<select id="fo">' + opts(['inbound', 'outbound'], filters.origin, 'Inbound + outbound') + '</select>' +
      '<label class="muted"><input type="checkbox" id="fd"' + (filters.due ? ' checked' : '') + '> Follow-up due</label>' +
      '<button class="btn sm" id="addLead">+ Add prospect</button><span class="muted" id="count"></span></div><div id="list" class="muted">Loading...</div>';
    $('#addLead').onclick = function () { openInvestor(null); };
    ['#fq', '#fs', '#fv', '#fo', '#fd'].forEach(function (id) {
      $(id).addEventListener(id === '#fq' ? 'input' : 'change', function () {
        filters = { q: $('#fq').value.trim(), status: $('#fs').value, venture: $('#fv').value, origin: $('#fo').value, due: $('#fd').checked };
        loadList();
      });
    });
    loadList();
  }
  function loadList() {
    var q = sb.from('investor_pipeline').select('*').order('created_at', { ascending: false }).limit(1000);
    if (filters.status) q = q.eq('status', filters.status);
    if (filters.origin) q = q.eq('origin', filters.origin);
    if (filters.venture) q = q.ilike('ventures', '%' + filters.venture + '%');
    if (filters.due) q = q.lte('next_follow_up', new Date().toISOString().slice(0, 10));
    if (filters.q) { var s = filters.q.replace(/[,()%]/g, ' '); q = q.or('full_name.ilike.%' + s + '%,email.ilike.%' + s + '%,company.ilike.%' + s + '%'); }
    q.then(function (r) {
      var rows = ok(r), today = new Date().toISOString().slice(0, 10);
      $('#count').textContent = rows.length + ' contact' + (rows.length === 1 ? '' : 's');
      $('#list').innerHTML = rows.length ? '<table class="t"><thead><tr><th>Name</th><th>Company</th><th>Type</th><th>Ventures</th><th>Status</th><th>Source</th><th>Verified</th><th>Access</th><th>Downloads</th><th>Follow-up</th><th>Added</th></tr></thead><tbody>' +
        rows.map(function (i) {
          return '<tr class="click" data-id="' + esc(i.id) + '"><td><b>' + esc(i.full_name) + '</b><br><span class="muted">' + esc(i.email || '') + '</span></td><td>' + esc(i.company || '') +
            '</td><td>' + esc(i.investor_type || '') + '</td><td>' + esc((i.ventures || '').split('; ').map(vname).join(', ')) + '</td><td><span class="pill">' + esc(i.status) + '</span></td><td>' +
            esc(i.origin) + (i.lead_source ? '<br><span class="muted">' + esc(i.lead_source) + (i.campaign ? ' / ' + esc(i.campaign) : '') + '</span>' : '') + '</td><td>' + (i.email_verified ? 'Yes' : '') +
            '</td><td>' + esc(i.active_grants || '') + (i.nda_status !== 'none' ? '<br><span class="muted">NDA ' + esc(i.nda_status) + '</span>' : '') + '</td><td>' + esc(i.downloads_completed) + ' / ' + esc(i.download_requests) +
            '</td><td class="' + (i.next_follow_up && i.next_follow_up <= today ? 'due' : '') + '">' + esc(i.next_follow_up || '') + '</td><td>' + day(i.created_at) + '</td></tr>';
        }).join('') + '</tbody></table>' : '<p>No contacts match.</p>';
      $$('#list tr.click').forEach(function (tr) { tr.onclick = function () { openInvestor(tr.getAttribute('data-id')); }; });
    });
  }

  // ---------------------------------------------------------------- investor detail
  function field(name, label, val, type) { return '<div><label>' + label + '</label><input name="' + name + '" type="' + (type || 'text') + '" value="' + esc(val || '') + '"></div>'; }
  function openInvestor(id) {
    $('#detailTab').classList.remove('hidden'); show('detail');
    var pane = $('[data-pane="detail"]'); pane.innerHTML = '<p class="muted">Loading...</p>';
    var loads = id ? [sb.from('investors').select('*').eq('id', id).single(), sb.from('investor_ventures').select('*').eq('investor_id', id),
      sb.from('activities').select('*').eq('investor_id', id).order('occurred_at', { ascending: false }),
      sb.from('access_grants').select('*').eq('investor_id', id).order('granted_at', { ascending: false }),
      sb.from('document_events').select('*, documents(title)').eq('investor_id', id).order('at', { ascending: false }).limit(100),
      sb.from('form_submissions').select('received_at,outcome,payload').eq('investor_id', id).order('received_at', { ascending: false })] : [];
    Promise.all(loads).then(function (r) {
      var i = id ? ok(r[0]) : { status: 'prospect', origin: 'outbound', nda_status: 'none' };
      var iv = id ? ok(r[1]) : [], acts = id ? ok(r[2]) : [], grants = id ? ok(r[3]) : [], evs = id ? ok(r[4]) : [], subs = id ? ok(r[5]) : [];
      var mine = iv.map(function (x) { return x.venture; });
      pane.innerHTML =
        '<div class="panel"><h3>' + (id ? esc(i.full_name) : 'New prospect') + (i.verified_at ? ' <span class="pill">email verified ' + day(i.verified_at) + '</span>' : '') + '</h3>' +
        '<form id="invForm" class="f">' + field('full_name', 'Full name *', i.full_name) + field('email', 'Email', i.email, 'email') + field('phone', 'Phone', i.phone) +
        field('company', 'Company', i.company) + field('title', 'Title', i.title) + field('website', 'Website', i.website) + field('linkedin', 'LinkedIn', i.linkedin) +
        field('city', 'City', i.city) + field('country', 'Country', i.country) +
        '<div><label>Investor type</label><select name="investor_type">' + opts(TYPES, i.investor_type, '—') + '</select></div>' +
        field('focus_industries', 'Focus industries (comma separated)', (i.focus_industries || []).join(', ')) + field('check_size', 'Typical check size', i.check_size) +
        field('accredited', 'Accredited status (self-reported)', i.accredited) +
        '<div><label>Origin</label><select name="origin">' + opts(['inbound', 'outbound'], i.origin) + '</select></div>' +
        field('lead_source', 'Lead source', i.lead_source) + field('campaign', 'Campaign', i.campaign) + field('referrer', 'Referred by', i.referrer) +
        '<div><label>Status</label><select name="status">' + opts(STATUSES, i.status) + '</select></div>' + field('next_follow_up', 'Next follow-up', i.next_follow_up, 'date') +
        '<div><label>NDA</label><select name="nda_status">' + opts(['none', 'sent', 'signed', 'expired'], i.nda_status) + '</select></div>' +
        field('nda_signed_at', 'NDA signed', i.nda_signed_at, 'date') + field('nda_expires_at', 'NDA expires', i.nda_expires_at, 'date') +
        '<div class="full"><label>Ventures</label>' + ventures.map(function (v) { return '<label style="display:inline-block;margin-right:14px;color:var(--ink)"><input type="checkbox" name="v" value="' + esc(v.slug) + '"' + (mine.indexOf(v.slug) >= 0 ? ' checked' : '') + '> ' + esc(v.name) + '</label>'; }).join('') + '</div>' +
        '<div class="full"><label>Message from the form</label><textarea name="message" readonly>' + esc(i.message || '') + '</textarea></div>' +
        '<div class="full"><label>Internal notes</label><textarea name="notes">' + esc(i.notes || '') + '</textarea></div>' +
        '<div><button class="btn sm" type="submit">Save</button></div></form></div>';
      if (id) {
        pane.innerHTML +=
          '<div class="panel"><h3>Access to restricted and NDA materials</h3><p class="muted" style="margin-bottom:10px">General materials open after email verification. Grant restricted or NDA access per venture after review. Grants are never deleted; revoking keeps the record.</p>' +
          '<form id="grantForm" class="f"><div><label>Venture</label><select name="venture">' + vopts(mine[0]) + '</select></div><div><label>Level</label><select name="level">' + opts([{ value: 'restricted', label: 'Restricted (financials)' }, { value: 'nda', label: 'NDA (includes restricted)' }]) + '</select></div>' +
          field('expires_at', 'Expires (optional)', '', 'date') + field('reason', 'Reason / note', '') + '<div><button class="btn sm" type="submit">Grant access</button></div></form>' +
          '<table class="t" style="margin-top:14px"><thead><tr><th>Venture</th><th>Level</th><th>Granted</th><th>Expires</th><th>Status</th><th></th></tr></thead><tbody>' +
          grants.map(function (g) {
            var live = !g.revoked_at && (!g.expires_at || new Date(g.expires_at) > new Date());
            return '<tr><td>' + esc(vname(g.venture)) + '</td><td>' + esc(g.level) + '</td><td>' + day(g.granted_at) + ' <span class="muted">' + esc(g.granted_by_email || '') + '</span><br><span class="muted">' + esc(g.reason || '') + '</span></td><td>' + day(g.expires_at) +
              '</td><td>' + (g.revoked_at ? 'Revoked ' + day(g.revoked_at) + '<br><span class="muted">' + esc(g.revoke_reason || '') + '</span>' : live ? 'Active' : 'Expired') + '</td><td>' + (live ? '<button class="btn ghost sm" data-revoke="' + esc(g.id) + '">Revoke</button>' : '') + '</td></tr>';
          }).join('') + '</tbody></table></div>' +
          '<div class="panel"><h3>Activities</h3><form id="actForm" class="f"><div><label>Type</label><select name="kind">' + opts(['email', 'call', 'meeting', 'linkedin', 'note', 'other']) + '</select></div>' +
          field('occurred_at', 'When', new Date().toISOString().slice(0, 10), 'date') + '<div class="full"><label>Summary</label><textarea name="summary" required></textarea></div><div><button class="btn sm" type="submit">Log activity</button></div></form>' +
          '<table class="t" style="margin-top:14px"><tbody>' + acts.map(function (a) { return '<tr><td style="width:110px">' + day(a.occurred_at) + '</td><td style="width:90px"><span class="pill">' + esc(a.kind) + '</span></td><td>' + esc(a.summary) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
          '<div class="panel"><h3>Document activity</h3><table class="t"><tbody>' + (evs.length ? evs.map(function (e) { return '<tr><td style="width:170px">' + when(e.at) + '</td><td>' + esc(e.event) + '</td><td>' + esc(e.documents ? e.documents.title : '') + '</td><td>' + (e.bytes ? Math.round(e.bytes / 1024) + ' KB' : '') + '</td><td class="muted">' + esc(e.ip || '') + '</td></tr>'; }).join('') : '<tr><td class="muted">No downloads yet.</td></tr>') + '</tbody></table></div>' +
          '<div class="panel"><h3>Form submissions</h3><table class="t"><tbody>' + subs.map(function (s) { return '<tr><td style="width:170px">' + when(s.received_at) + '</td><td>' + esc(s.outcome) + '</td><td class="muted">' + esc((s.payload.ventures || []).join(', ')) + (s.payload.utm && s.payload.utm.utm_source ? ' &middot; ' + esc(s.payload.utm.utm_source) : '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
      }
      $('#invForm').onsubmit = function (e) { e.preventDefault(); saveInvestor(id, e.target, mine); };
      if (!id) return;
      $('#grantForm').onsubmit = function (e) {
        e.preventDefault(); var f = e.target;
        sb.from('access_grants').insert({ investor_id: id, venture: f.venture.value, level: f.level.value, reason: f.reason.value.trim() || null,
          expires_at: f.expires_at.value ? new Date(f.expires_at.value + 'T23:59:59').toISOString() : null })
          .then(function (r) { ok(r); toast('Access granted'); openInvestor(id); });
      };
      $$('[data-revoke]').forEach(function (b) {
        b.onclick = function () {
          var reason = prompt('Reason for revoking access (required):'); if (!reason || !reason.trim()) return;
          sb.from('access_grants').update({ revoked_at: new Date().toISOString(), revoke_reason: reason.trim() }).eq('id', b.getAttribute('data-revoke'))
            .then(function (r) { ok(r); toast('Access revoked'); openInvestor(id); });
        };
      });
      $('#actForm').onsubmit = function (e) {
        e.preventDefault(); var f = e.target;
        sb.from('activities').insert({ investor_id: id, kind: f.kind.value, summary: f.summary.value.trim(), occurred_at: new Date(f.occurred_at.value + 'T12:00:00').toISOString() })
          .then(function (r) { ok(r); toast('Activity logged'); openInvestor(id); });
      };
    });
  }
  function saveInvestor(id, f, mine) {
    var val = function (n) { var v = f[n].value.trim(); return v === '' ? null : v; };
    var row = { full_name: val('full_name'), email: val('email') ? val('email').toLowerCase() : null, phone: val('phone'), company: val('company'), title: val('title'),
      website: val('website'), linkedin: val('linkedin'), city: val('city'), country: val('country'), investor_type: val('investor_type'),
      focus_industries: (f.focus_industries.value || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean), check_size: val('check_size'),
      accredited: val('accredited'), origin: f.origin.value, lead_source: val('lead_source'), campaign: val('campaign'), referrer: val('referrer'),
      status: f.status.value, next_follow_up: val('next_follow_up'), nda_status: f.nda_status.value, nda_signed_at: val('nda_signed_at'),
      nda_expires_at: val('nda_expires_at'), notes: val('notes') };
    if (!row.full_name) return toast('Full name is required.');
    var chosen = $$('input[name="v"]:checked', f).map(function (x) { return x.value; });
    var p = id ? sb.from('investors').update(row).eq('id', id).select('id').single() : sb.from('investors').insert(row).select('id').single();
    p.then(function (r) {
      var newId = ok(r).id;
      var add = chosen.filter(function (v) { return mine.indexOf(v) < 0; }), del = mine.filter(function (v) { return chosen.indexOf(v) < 0; });
      var ops = [];
      if (add.length) ops.push(sb.from('investor_ventures').insert(add.map(function (v) { return { investor_id: newId, venture: v, source: 'matched' }; })));
      if (del.length) ops.push(sb.from('investor_ventures').delete().eq('investor_id', newId).in('venture', del));
      return Promise.all(ops).then(function (rs) { rs.forEach(ok); toast('Saved'); openInvestor(newId); });
    });
  }

  // ---------------------------------------------------------------- documents
  function documents() {
    var pane = $('[data-pane="documents"]');
    pane.innerHTML = '<div class="panel"><h3>Add a document</h3><form id="docForm" class="f"><div><label>Venture</label><select name="venture">' + vopts() + '</select></div>' +
      field('title', 'Title *', '') + '<div><label>Category</label><select name="category">' + opts(CATS) + '</select></div>' +
      '<div><label>Tier</label><select name="tier">' + opts([{ value: 'general', label: 'General (after email verification)' }, { value: 'restricted', label: 'Restricted (after approval)' }, { value: 'nda', label: 'NDA (approval + signed NDA)' }]) + '</select></div>' +
      field('available_until', 'Available until (optional)', '', 'date') + field('sort_order', 'Sort order', '100', 'number') +
      '<div class="full"><label>Description</label><input name="description"></div><div class="full"><label>File *</label><input type="file" name="file" required></div>' +
      '<div><button class="btn sm" type="submit">Upload</button></div></form></div><div id="docList" class="muted">Loading...</div>';
    $('#docForm').onsubmit = function (e) {
      e.preventDefault(); var f = e.target, file = f.file.files[0]; if (!file) return;
      sb.from('documents').insert({ venture: f.venture.value, title: f.title.value.trim(), category: f.category.value, tier: f.tier.value,
        description: f.description.value.trim() || null, sort_order: parseInt(f.sort_order.value, 10) || 100,
        available_until: f.available_until.value ? new Date(f.available_until.value + 'T23:59:59').toISOString() : null })
        .select('id').single().then(function (r) { return uploadVersion(ok(r).id, f.venture.value, file, 'Initial version'); })
        .then(function () { toast('Document uploaded'); documents(); });
    };
    Promise.all([sb.from('documents').select('*').order('venture').order('sort_order'), sb.from('document_versions').select('*').order('version', { ascending: false })]).then(function (r) {
      var docs = ok(r[0]), vers = ok(r[1]);
      $('#docList').innerHTML = docs.length ? docs.map(function (d) {
        var vs = vers.filter(function (v) { return v.document_id === d.id; });
        var expired = d.available_until && new Date(d.available_until) < new Date();
        return '<div class="panel"><h3>' + esc(d.title) + ' <span class="pill">' + esc(vname(d.venture)) + '</span> <span class="pill">' + esc(d.tier) + '</span> <span class="pill">' + esc(d.category) + '</span>' +
          (!d.active ? ' <span class="pill">inactive</span>' : '') + (expired ? ' <span class="pill">expired</span>' : '') + '</h3>' +
          '<p class="muted">' + esc(d.description || '') + (d.available_until ? ' &middot; available until ' + day(d.available_until) : '') + '</p>' +
          '<table class="t" style="margin:10px 0"><tbody>' + vs.map(function (v) {
            return '<tr><td style="width:60px">v' + v.version + '</td><td>' + esc(v.file_name) + ' <span class="muted">' + (v.size_bytes ? Math.round(v.size_bytes / 1024) + ' KB' : '') + '</span><br><span class="muted">' + esc(v.notes || '') + '</span></td><td>' + when(v.uploaded_at) +
              '</td><td>' + (v.is_current ? '<span class="pill">current</span>' : '<button class="btn ghost sm" data-cur="' + esc(v.id) + '">Make current</button>') + ' <button class="btn ghost sm" data-view="' + esc(v.storage_path) + '">View</button></td></tr>';
          }).join('') + '</tbody></table>' +
          '<div class="bar"><input type="file" data-file="' + esc(d.id) + '"><input placeholder="Version notes" data-notes="' + esc(d.id) + '"><button class="btn sm" data-up="' + esc(d.id) + '" data-venture="' + esc(d.venture) + '">Upload new version</button>' +
          '<button class="btn ghost sm" data-toggle="' + esc(d.id) + '" data-active="' + d.active + '">' + (d.active ? 'Deactivate' : 'Activate') + '</button></div></div>';
      }).join('') : '<p>No documents yet.</p>';
      $$('[data-cur]').forEach(function (b) { b.onclick = function () { sb.rpc('admin_set_current_version', { p_version: b.getAttribute('data-cur') }).then(function (r) { ok(r); toast('Current version changed'); documents(); }); }; });
      $$('[data-view]').forEach(function (b) { b.onclick = function () { sb.storage.from(cfg.BUCKET).createSignedUrl(b.getAttribute('data-view'), 60).then(function (r) { window.open(ok(r).signedUrl, '_blank', 'noopener'); }); }; });
      $$('[data-toggle]').forEach(function (b) { b.onclick = function () { sb.from('documents').update({ active: b.getAttribute('data-active') !== 'true' }).eq('id', b.getAttribute('data-toggle')).then(function (r) { ok(r); documents(); }); }; });
      $$('[data-up]').forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-up'), file = $('[data-file="' + id + '"]').files[0]; if (!file) return toast('Choose a file first.');
          uploadVersion(id, b.getAttribute('data-venture'), file, $('[data-notes="' + id + '"]').value.trim()).then(function () { toast('New version uploaded'); documents(); });
        };
      });
    });
  }
  function uploadVersion(docId, venture, file, notes) {
    var safe = file.name.replace(/[^A-Za-z0-9._-]+/g, '-').slice(-120);
    var path = venture + '/' + docId + '/' + Date.now() + '-' + safe;
    return sb.storage.from(cfg.BUCKET).upload(path, file, { contentType: file.type || 'application/octet-stream', upsert: false }).then(function (r) {
      ok(r);
      return sb.rpc('admin_add_version', { p_document: docId, p_path: path, p_file_name: file.name, p_content_type: file.type || null, p_size: file.size, p_notes: notes || null });
    }).then(ok);
  }

  // ---------------------------------------------------------------- CSV import / export
  function parseCSV(text) {
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    rows = rows.filter(function (r) { return r.some(function (x) { return x.trim() !== ''; }); });
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return h.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); });
    return rows.slice(1).map(function (r) { var o = {}; head.forEach(function (h, k) { if (h) o[h] = (r[k] || '').trim(); }); return o; });
  }
  function toCSV(rows) {
    if (!rows.length) return '';
    var cols = Object.keys(rows[0]);
    var cell = function (v) { v = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); if (/^[=+\-@]/.test(v)) v = "'" + v; return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return cols.join(',') + '\n' + rows.map(function (r) { return cols.map(function (c) { return cell(r[c]); }).join(','); }).join('\n');
  }
  function save(name, text) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000); }
  function importExport() {
    var pane = $('[data-pane="import"]');
    pane.innerHTML = '<div class="panel"><h3>Import prospects from CSV</h3><p class="muted" style="margin-bottom:10px">Columns (header row): full_name (required), email, phone, company, title, website, linkedin, city, country, investor_type, focus_industries, check_size, ventures (separated by ;), status, next_follow_up, lead_source, campaign, notes. Matches existing contacts by email, or name + company; matches only fill blank fields. New rows are added as outbound prospects.</p>' +
      '<div class="bar"><input type="file" id="csvFile" accept=".csv,text/csv"><input id="csvSource" placeholder="Source label, e.g. Crunchbase list Dec 2026" style="min-width:280px"><button class="btn sm" id="csvGo">Import</button></div><p id="csvOut" class="muted"></p>' +
      '<p class="muted"><a href="#" id="tmpl" style="text-decoration:underline">Download a blank template</a></p></div>' +
      '<div class="panel"><h3>Export</h3><div class="bar"><button class="btn sm" id="expAll">Export pipeline (CSV)</button><button class="btn ghost sm" id="expEv">Export document activity (CSV)</button><button class="btn ghost sm" id="expAudit">Export audit log (CSV)</button></div>' +
      '<p class="muted">Exports contain personal data. Store them securely and delete copies you no longer need.</p></div>';
    $('#tmpl').onclick = function (e) { e.preventDefault(); save('investor-import-template.csv', 'full_name,email,phone,company,title,website,linkedin,city,country,investor_type,focus_industries,check_size,ventures,status,next_follow_up,lead_source,campaign,notes\n'); };
    $('#csvGo').onclick = function () {
      var f = $('#csvFile').files[0]; if (!f) return toast('Choose a CSV file.');
      f.text().then(function (t) {
        var rows = parseCSV(t); if (!rows.length) return toast('No rows found.');
        if (rows.length > 2000) return toast('Please import 2,000 rows or fewer at a time.');
        $('#csvOut').textContent = 'Importing ' + rows.length + ' rows...';
        sb.rpc('admin_import_investors', { p_rows: rows, p_source: $('#csvSource').value.trim() || ('CSV ' + f.name) }).then(function (r) {
          var d = ok(r); $('#csvOut').textContent = 'Done: ' + d.created + ' created, ' + d.updated + ' updated, ' + d.skipped + ' skipped.';
        });
      });
    };
    $('#expAll').onclick = function () { sb.from('investor_pipeline').select('*').order('created_at').limit(10000).then(function (r) { save('investor-pipeline-' + new Date().toISOString().slice(0, 10) + '.csv', toCSV(ok(r))); }); };
    $('#expEv').onclick = function () { sb.from('document_events').select('at,event,bytes,ip,investors(full_name,email),documents(title,venture)').order('at').limit(10000).then(function (r) { save('document-activity.csv', toCSV(ok(r).map(function (e) { return { at: e.at, event: e.event, investor: e.investors && e.investors.full_name, email: e.investors && e.investors.email, document: e.documents && e.documents.title, venture: e.documents && e.documents.venture, bytes: e.bytes, ip: e.ip }; }))); }); };
    $('#expAudit').onclick = function () { sb.from('audit_log').select('*').order('at').limit(10000).then(function (r) { save('audit-log.csv', toCSV(ok(r))); }); };
  }

  // ---------------------------------------------------------------- activity log
  function activityLog() {
    var pane = $('[data-pane="activity"]'); pane.innerHTML = '<p class="muted">Loading...</p>';
    Promise.all([sb.from('audit_log').select('*').order('at', { ascending: false }).limit(300),
      sb.from('document_events').select('at,event,ip,investors(full_name),documents(title)').order('at', { ascending: false }).limit(200),
      sb.from('form_submissions').select('received_at,email,outcome,ip').order('received_at', { ascending: false }).limit(200)]).then(function (r) {
      var a = ok(r[0]), e = ok(r[1]), s = ok(r[2]);
      pane.innerHTML = '<div class="panel"><h3>Downloads</h3><table class="t"><tbody>' + e.map(function (x) { return '<tr><td style="width:170px">' + when(x.at) + '</td><td>' + esc(x.event) + '</td><td>' + esc(x.investors ? x.investors.full_name : '') + '</td><td>' + esc(x.documents ? x.documents.title : '') + '</td><td class="muted">' + esc(x.ip || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="panel"><h3>Form submissions</h3><table class="t"><tbody>' + s.map(function (x) { return '<tr><td style="width:170px">' + when(x.received_at) + '</td><td>' + esc(x.email || '') + '</td><td>' + esc(x.outcome) + '</td><td class="muted">' + esc(x.ip || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div class="panel"><h3>Audit log (cannot be edited or deleted)</h3><table class="t"><tbody>' + a.map(function (x) { return '<tr><td style="width:170px">' + when(x.at) + '</td><td>' + esc(x.actor_email || 'system') + '</td><td>' + esc(x.action) + '</td><td>' + esc(x.table_name || '') + '</td><td class="muted" style="max-width:420px;word-break:break-word">' + esc(x.details ? JSON.stringify(x.details).slice(0, 300) : '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    });
  }

  // ---------------------------------------------------------------- settings (ventures, admins)
  function settings() {
    var pane = $('[data-pane="settings"]'); pane.innerHTML = '<p class="muted">Loading...</p>';
    Promise.all([sb.from('ventures').select('*').order('sort_order'), sb.from('admins').select('*').order('email')]).then(function (r) {
      var vs = ok(r[0]), ad = ok(r[1]);
      pane.innerHTML = '<div class="panel"><h3>Ventures</h3><table class="t"><thead><tr><th>Slug</th><th>Name</th><th>Order</th><th>On public form</th><th>Portfolio package</th><th>Active</th><th></th></tr></thead><tbody>' +
        vs.map(function (v) { return '<tr data-slug="' + esc(v.slug) + '"><td>' + esc(v.slug) + '</td><td><input value="' + esc(v.name) + '" data-k="name"></td><td><input type="number" style="width:80px" value="' + v.sort_order + '" data-k="sort_order"></td><td><input type="checkbox" data-k="is_public"' + (v.is_public ? ' checked' : '') + '></td><td><input type="checkbox" data-k="is_portfolio"' + (v.is_portfolio ? ' checked' : '') + '></td><td><input type="checkbox" data-k="active"' + (v.active ? ' checked' : '') + '></td><td><button class="btn ghost sm" data-savev>Save</button></td></tr>'; }).join('') +
        '</tbody></table><form id="newV" class="bar" style="margin-top:12px"><input name="slug" placeholder="slug (lowercase)" pattern="[a-z0-9_-]{2,40}" required><input name="name" placeholder="Display name" required><button class="btn sm">Add venture</button></form>' +
        '<p class="muted">Adding a venture here makes it selectable in the CRM and portal. Add its card and checkbox to the public page separately.</p></div>' +
        '<div class="panel"><h3>Admins</h3><table class="t"><tbody>' + ad.map(function (a) { return '<tr><td>' + esc(a.email) + '</td><td><button class="btn ghost sm" data-deladmin="' + esc(a.email) + '">Remove</button></td></tr>'; }).join('') + '</tbody></table>' +
        '<form id="newA" class="bar" style="margin-top:12px"><input name="email" type="email" placeholder="admin email" required><button class="btn sm">Add admin</button></form></div>';
      $$('[data-savev]').forEach(function (b) {
        b.onclick = function () {
          var tr = b.closest('tr'), row = {};
          $$('[data-k]', tr).forEach(function (i) { row[i.getAttribute('data-k')] = i.type === 'checkbox' ? i.checked : i.type === 'number' ? parseInt(i.value, 10) : i.value.trim(); });
          sb.from('ventures').update(row).eq('slug', tr.getAttribute('data-slug')).then(function (r) { ok(r); toast('Venture saved'); loadVentures(); });
        };
      });
      $('#newV').onsubmit = function (e) { e.preventDefault(); sb.from('ventures').insert({ slug: e.target.slug.value.trim(), name: e.target.name.value.trim() }).then(function (r) { ok(r); loadVentures().then(settings); }); };
      $('#newA').onsubmit = function (e) { e.preventDefault(); sb.from('admins').insert({ email: e.target.email.value.trim().toLowerCase() }).then(function (r) { ok(r); toast('Admin added'); settings(); }); };
      $$('[data-deladmin]').forEach(function (b) {
        b.onclick = function () {
          if (ad.length <= 1) return toast('Keep at least one admin.');
          if (!confirm('Remove admin ' + b.getAttribute('data-deladmin') + '?')) return;
          sb.from('admins').delete().eq('email', b.getAttribute('data-deladmin')).then(function (r) { ok(r); settings(); });
        };
      });
    });
  }
  function loadVentures() { return sb.from('ventures').select('slug,name,sort_order,active').order('sort_order').then(function (r) { ventures = ok(r).filter(function (v) { return v.active; }); }); }

  // ---------------------------------------------------------------- auth
  var captcha = window.xlCaptcha($('#loginCaptcha'));
  $('#loginForm').onsubmit = function (e) {
    e.preventDefault();
    if (captcha.required && !captcha.token()) { $('#loginNote').textContent = 'Please complete the verification check first.'; return; }
    sb.auth.signInWithOtp({ email: $('#loginEmail').value.trim(), options: { shouldCreateUser: true, emailRedirectTo: location.origin + '/investors/admin/', captchaToken: captcha.token() || undefined } })
      .finally(function () { captcha.reset(); $('#loginNote').textContent = 'If that email is an admin, a sign-in link is on its way.'; });
  };
  $('#signout').onclick = function (e) { e.preventDefault(); sb.auth.signOut().then(function () { location.reload(); }); };
  sb.auth.getSession().then(function (r) {
    var s = r.data.session;
    if (!s) { $('#login').classList.remove('hidden'); return; }
    history.replaceState(null, '', location.pathname);
    $('#signout').classList.remove('hidden'); $('#who').textContent = s.user.email;
    return sb.rpc('is_admin').then(function (a) {
      if (a.error || a.data !== true) { $('#denied').classList.remove('hidden'); return; }
      $('#app').classList.remove('hidden');
      return loadVentures().then(function () { show('pipeline'); });
    });
  });
})();
