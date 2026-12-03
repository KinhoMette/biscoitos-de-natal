// ============================================================
// LINKS DE CHECKOUT (Cakto)
// ============================================================
// Oferta principal (guia). O kit aparece neste checkout como oferta adicional (order bump).
const CHECKOUT_URL = "https://pay.cakto.com.br/4wx53vb_1408511";
// Kit de Tags + Planilha avulso, para quem já comprou o guia.
const KIT_URL = "https://pay.cakto.com.br/bfr7oi5_1408543";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

// Monta a URL de checkout repassando os UTMs presentes na URL atual
function buildCheckoutUrl(base) {
  const target = new URL(base);
  const current = new URLSearchParams(window.location.search);
  UTM_KEYS.forEach(function (key) {
    const value = current.get(key);
    if (value) target.searchParams.set(key, value);
  });
  return target.toString();
}

// Aplica o link e o evento InitiateCheckout do Meta Pixel a todos os elementos do seletor
function setupBuyLinks(selector, base) {
  const url = buildCheckoutUrl(base);
  document.querySelectorAll(selector).forEach(function (btn) {
    btn.setAttribute("href", url);
    btn.addEventListener("click", function () {
      if (typeof fbq === "function") {
        fbq("track", "InitiateCheckout");
      }
      // O navegador segue o href normalmente (o evento é enviado via beacon do Pixel)
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  setupBuyLinks(".js-buy", CHECKOUT_URL);
  setupBuyLinks(".js-buy-kit", KIT_URL);
});
