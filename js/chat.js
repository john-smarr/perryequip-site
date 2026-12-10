/* Perry Brothers Equipment — Chat Loader */
(function () {
  var s = document.createElement("script");
  s.src = "/js/chatbot.js";
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      document.body.appendChild(s);
    });
  } else {
    document.body.appendChild(s);
  }
})();

/* GA4 — Track phone call link clicks */
document.addEventListener('click', function(e) {
  var link = e.target.closest('a[href^="tel:"]');
  if (link && typeof gtag === 'function') {
    gtag('event', 'contact', { event_category: 'phone', event_label: 'call_click' });
  }
});
