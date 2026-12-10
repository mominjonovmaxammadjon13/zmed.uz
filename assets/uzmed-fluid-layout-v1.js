/* UZMED fluid layout v1 loader: CSS faylni <head> oxiriga qo'yadi (boshqa qatlamlardan keyin), olib tashlansa qaytaradi. */
(function () {
  'use strict';
  var ID = 'uzmed-fluid-layout-v1-css';
  function ensure() {
    try {
      if (document.getElementById(ID)) return;
      var l = document.createElement('link');
      l.id = ID; l.rel = 'stylesheet'; l.href = '/assets/uzmed-fluid-layout-v1.css?v=1';
      (document.head || document.documentElement).appendChild(l);
    } catch (e) {}
  }
  ensure();
  window.addEventListener('load', ensure, { passive: true });
  document.addEventListener('visibilitychange', ensure, { passive: true });
  setTimeout(ensure, 1500); setTimeout(ensure, 5000);
})();
