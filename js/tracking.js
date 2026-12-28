if (window.location.protocol !== 'file:') {
  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  window.fbq('init', '724690213345799');
  window.fbq('track', 'PageView');

  const utmifyScript = document.createElement('script');
  utmifyScript.src = 'https://cdn.utmify.com.br/scripts/utms/latest.js';
  utmifyScript.async = true;
  utmifyScript.defer = true;
  utmifyScript.setAttribute('data-utmify-prevent-xcod-sck', '');
  utmifyScript.setAttribute('data-utmify-prevent-subids', '');
  document.head.appendChild(utmifyScript);
}
