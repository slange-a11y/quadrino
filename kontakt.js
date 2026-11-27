// Mailadresse erst im Browser zusammensetzen, damit Adress-Sammler sie im
// Quelltext nicht finden. Im HTML steht sie nur Base64-kodiert in data-m;
// ohne JavaScript bleibt die lesbare Schreibweise mit (at) stehen.
document.querySelectorAll("a[data-m]").forEach(function (a) {
  var m = atob(a.getAttribute("data-m"));
  a.href = "mailto:" + m;
  a.textContent = m;
});
