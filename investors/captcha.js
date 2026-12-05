// Cloudflare Turnstile helper shared by the investor form, portal and admin sign-in.
// Supabase Auth checks the token on every sign-in email request when CAPTCHA protection is on.
(function () {
  var cfg = window.XL_INVESTORS || {};
  var loading = null;
  function load() {
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      window.__xlTurnstileReady = resolve;
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__xlTurnstileReady';
      s.async = true; s.onerror = reject; document.head.appendChild(s);
    });
    return loading;
  }
  window.xlCaptcha = function (holder) {
    var state = { token: null, id: null };
    var api = {
      required: !!cfg.TURNSTILE_SITE_KEY,
      token: function () { return state.token; },
      reset: function () { state.token = null; if (state.id !== null && window.turnstile) window.turnstile.reset(state.id); }
    };
    if (!api.required || !holder) return api;
    load().then(function () {
      state.id = window.turnstile.render(holder, {
        sitekey: cfg.TURNSTILE_SITE_KEY, theme: 'dark', action: holder.getAttribute('data-action') || 'investors',
        callback: function (t) { state.token = t; },
        'expired-callback': function () { state.token = null; },
        'error-callback': function () { state.token = null; }
      });
    }).catch(function () { holder.textContent = 'The verification check could not load. Please refresh the page.'; });
    return api;
  };
})();
