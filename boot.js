/* VEGA Air — start-up: sizing, splash timing, install support. */
(function () {
  var params = new URLSearchParams(location.search);
  var isPhone = function () { return Math.min(window.innerWidth, window.innerHeight) < 560 || ('ontouchstart' in window && window.innerWidth < 900); };
  var phone = isPhone();
  document.body.classList.toggle('phone', phone);

  var app = window.VegaApp.start({
    start: params.get('start') || 'splash',
    showChrome: !phone,            // on a real phone iOS draws its own status bar
    largerText: params.get('text') === 'large'
  });

  function fit() {
    var frame = document.getElementById('frame'), fitEl = document.getElementById('fit');
    var w = window.innerWidth, h = window.innerHeight, k, appH;
    if (document.body.classList.contains('phone')) {
      k = w / 390; appH = h / k;
      frame.style.width = w + 'px'; frame.style.height = h + 'px';
    } else {
      k = Math.min(1, (h - 64) / 844, (w - 64) / 390); appH = 844;
      frame.style.width = 390 * k + 'px'; frame.style.height = 844 * k + 'px';
      frame.style.setProperty('--frameR', 54 * k + 'px');
    }
    fitEl.style.width = '390px'; fitEl.style.height = appH + 'px';
    fitEl.style.transform = 'scale(' + k + ')';
    document.documentElement.style.setProperty('--appH', appH + 'px');
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', function () { setTimeout(fit, 200); });

  // Splash: play the aircraft and wordmark reveal, then continue on its own.
  if ((params.get('start') || 'splash') === 'splash') {
    setTimeout(function () {
      var v = window.__vegaVals;
      if (v && v.isSplash && v.goOnboard) v.goOnboard();
    }, 3200);
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }
})();
