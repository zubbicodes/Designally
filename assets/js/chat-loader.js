/* Load the third-party chat client only when a visitor asks to use chat. */
(function () {
  "use strict";

  var loader = document.currentScript;
  var source = loader && loader.getAttribute("data-tawk-src");
  var started = false;
  var shouldOpen = false;

  function openWidget() {
    if (!window.Tawk_API) {
      return false;
    }
    if (typeof window.Tawk_API.maximize === "function") {
      window.Tawk_API.maximize();
      return true;
    }
    if (typeof window.Tawk_API.toggle === "function") {
      window.Tawk_API.toggle();
      return true;
    }
    return false;
  }

  function load(openAfterLoad) {
    shouldOpen = shouldOpen || Boolean(openAfterLoad);

    if (openWidget()) {
      return;
    }
    if (started || !source) {
      return;
    }

    started = true;
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    var previousOnLoad = window.Tawk_API.onLoad;
    window.Tawk_API.onLoad = function () {
      if (typeof previousOnLoad === "function") {
        previousOnLoad();
      }
      if (shouldOpen) {
        openWidget();
      }
    };

    var script = document.createElement("script");
    script.async = true;
    script.src = source;
    script.charset = "UTF-8";
    document.head.appendChild(script);
  }

  window.DesignallyChat = {
    load: function () { load(false); },
    open: function () { load(true); }
  };
})();
