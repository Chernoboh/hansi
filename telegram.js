(() => {
  // Desktop web remains an ordinary static site. Only load Telegram's SDK for
  // a launch that supplies Telegram WebApp parameters.
  const inside = /(?:^|[#?&])tgWebApp(?:Version|Platform|Data)=/.test(location.hash + location.search);
  const api = () => window.Telegram?.WebApp;
  function notifyReady() {
    try { api()?.ready?.(); } catch { /* The browser version also works. */ }
  }
  if (inside) {
    if (api()) notifyReady();
    else {
      const sdk = document.createElement('script');
      sdk.src = 'https://telegram.org/js/telegram-web-app.js?65';
      sdk.async = true;
      sdk.addEventListener('load', notifyReady, { once: true });
      document.head.append(sdk);
    }
  }

  document.addEventListener('click', event => {
    if (!inside || event.defaultPrevented || event.button > 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[href]');
    const app = api();
    if (!link || !app || app.platform === 'unknown') return;
    const url = new URL(link.href, location.href);
    if (url.protocol !== 'https:') return;
    try {
      if (url.hostname === 't.me' && typeof app.openTelegramLink === 'function') {
        app.openTelegramLink(url.href);
      } else if (link.matches('[data-focusrow]') && typeof app.openLink === 'function') {
        app.openLink(url.href);
      } else return;
      event.preventDefault();
    } catch { /* The ordinary link is still available. */ }
  }, true);
})();
