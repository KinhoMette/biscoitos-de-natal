// ============================================================
// LINK DE CHECKOUT DA OFERTA PRINCIPAL (Cakto)
// ============================================================
const CHECKOUT_URL = "https://pay.cakto.com.br/4wx53vb_1408511";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

// Monta a URL de checkout repassando os UTMs presentes na URL atual
function buildCheckoutUrl() {
  const target = new URL(CHECKOUT_URL);
  const current = new URLSearchParams(window.location.search);
  UTM_KEYS.forEach(function (key) {
    const value = current.get(key);
    if (value) target.searchParams.set(key, value);
  });
  return target.toString();
}

document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const url = buildCheckoutUrl();

  document.querySelectorAll(".js-buy").forEach(function (btn) {
    btn.setAttribute("href", url);
    btn.addEventListener("click", function () {
      if (typeof fbq === "function") {
        fbq("track", "InitiateCheckout");
      }
      // O navegador segue o href normalmente (o evento é enviado via beacon do Pixel)
    });
  });
});
