/* Applies site-config.js. Safe to load on every page. */
(function () {
  var cfg = window.UMSTER_SITE || {};
  var social = cfg.social || {};

  var socialLinks = document.querySelectorAll("[data-social]");
  for (var i = 0; i < socialLinks.length; i++) {
    var key = socialLinks[i].getAttribute("data-social");
    if (social[key]) socialLinks[i].setAttribute("href", social[key]);
  }

  if (cfg.appStoreUrl) {
    var storeLinks = document.querySelectorAll("[data-app-store]");
    for (var j = 0; j < storeLinks.length; j++) {
      storeLinks[j].setAttribute("href", cfg.appStoreUrl);
    }
  }

  var pressAddress = cfg.pressEmail || "support@umstergames.com";
  var pressLinks = document.querySelectorAll("[data-press-email]");
  for (var k = 0; k < pressLinks.length; k++) {
    pressLinks[k].setAttribute("href", "mailto:" + pressAddress);
    pressLinks[k].textContent = pressAddress;
  }

  var form = document.getElementById("signup");
  if (!form) return;

  var note = document.getElementById("signup-note");
  var endpoint = String(cfg.newsletterEndpoint || "").replace(/^\s+|\s+$/g, "");
  var ready = /^https:\/\/\S+$/i.test(endpoint) && !/YOUR_USERNAME|PASTE_|placeholder|example\.com/i.test(endpoint);

  function writeNote(before, address, after) {
    if (!note) return;
    note.textContent = "";
    if (before) note.appendChild(document.createTextNode(before));
    if (address) {
      var link = document.createElement("a");
      link.href = "mailto:" + address;
      link.textContent = address;
      note.appendChild(link);
    }
    if (after) note.appendChild(document.createTextNode(after));
  }

  if (ready) {
    form.setAttribute("action", endpoint);
    form.removeAttribute("onsubmit");
    form.onsubmit = null;
    if (note) note.textContent = "Just news about Umster and the next games. Unsubscribe any time.";
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    writeNote("Nothing was sent. The mailing list isn't connected yet. Write to ", pressAddress, " and we'll add you.");
  });
})();
