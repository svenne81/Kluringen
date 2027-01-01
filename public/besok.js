// Anonym besöksräknare för Veckans Fall. Skickas bara när en sida faktiskt visas i en webbläsare.
// Robotar och förhandshämtningar kör inte skriptet. Inga cookies och ingen lagring används,
// och inga frågeparametrar utom utm_source skickas. Påverkar inte cookievalet, Google Analytics eller annonser.
(function () {
  try {
    var host = location.hostname;
    if (host !== "veckansfall.se" && host !== "www.veckansfall.se") return;
    if (window.__vfVisitSent) return;
    window.__vfVisitSent = true;
    var path = location.pathname || "/";
    var utm = "";
    try { utm = new URLSearchParams(location.search).get("utm_source") || ""; } catch (e) {}
    var body = JSON.stringify({ site: "veckansfall", path: path, utm_source: utm, referrer: document.referrer || "" });
    var url = "https://spela.veckansfall.se/api/visit";
    var send = function () {
      try {
        if (window.__vfVisitPosted) return;
        window.__vfVisitPosted = true;
        if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: "text/plain" }))) return;
        fetch(url, { method: "POST", body: body, keepalive: true, mode: "cors", credentials: "omit", headers: { "content-type": "text/plain" } })["catch"](function () {});
      } catch (e) {}
    };
    if (document.visibilityState === "prerender") {
      document.addEventListener("visibilitychange", function onVis() {
        if (document.visibilityState !== "prerender") {
          document.removeEventListener("visibilitychange", onVis);
          send();
        }
      });
    } else {
      send();
    }
  } catch (e) {}
})();
