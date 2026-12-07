/* Alternância de identidade visual: Portal do prescritor (padrão) × A Fórmula Mais.
   Carrega no <head> sem defer para trocar o CSS antes da 1ª pintura; escolha fica no localStorage. */
(function () {
  var KEY = "pp-marca";
  var MARCAS = {
    portal: { nome: "Portal do prescritor", logo: "logo/portal-logo.svg", css: ["assets/portal-base.css", "assets/portal.css"] },
    mais: { nome: "A Fórmula Mais", logo: "logo/afmais-logo.svg", css: ["assets/portal-base.mais.css", "assets/portal.mais.css"] }
  };
  var atual = "portal";
  try { if (localStorage.getItem(KEY) === "mais") atual = "mais"; } catch (e) { }

  function aplicarCSS(m) {
    var links = document.querySelectorAll('link[rel="stylesheet"][data-marca]');
    links.forEach(function (l, i) { if (l.getAttribute("href") !== MARCAS[m].css[i]) l.setAttribute("href", MARCAS[m].css[i]); });
    document.documentElement.setAttribute("data-marca", m);
  }
  function set(el, k, v) { if (el && el[k] !== v) el[k] = v; }
  function aplicarTextos(m) {
    var M = MARCAS[m];
    if (document.title !== M.nome) document.title = M.nome;
    var img = document.querySelector(".pp-logo img");
    if (img) {
      if (img.getAttribute("src") !== M.logo) img.setAttribute("src", M.logo);
      set(img, "alt", M.nome); var h = m === "mais" ? "54px" : "42px"; if (img.style.height !== h) img.style.height = h;
    }
    var a = document.querySelector(".pp-logo"); if (a && a.getAttribute("aria-label") !== M.nome) a.setAttribute("aria-label", M.nome);
    document.querySelectorAll(".afp-eyebrow").forEach(function (e) { if (e.textContent !== M.nome && /^(Portal do prescritor|A Fórmula Mais)$/.test(e.textContent)) e.textContent = M.nome; });
    document.querySelectorAll("#pp-marca button").forEach(function (b) { var v = b.dataset.m === m ? "true" : "false"; if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v); });
  }
  function trocar(m) {
    atual = m;
    try { localStorage.setItem(KEY, m); } catch (e) { }
    aplicarCSS(m); aplicarTextos(m);
  }
  aplicarCSS(atual);

  var CSS = "body{padding-bottom:72px}body:has(.afp-rxbar){padding-bottom:150px}#pp-marca{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;gap:4px;padding:5px;border-radius:999px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(15,23,42,.10);box-shadow:0 12px 32px -12px rgba(15,23,42,.35);font:600 13px/1 system-ui,-apple-system,sans-serif}" +
    "#pp-marca button{all:unset;cursor:pointer;display:flex;align-items:center;gap:7px;padding:9px 14px;min-height:24px;border-radius:999px;color:#475569;white-space:nowrap;transition:background .2s,color .2s}" +
    "#pp-marca button:hover{color:#0f172a}#pp-marca button:focus-visible{outline:2px solid #0f172a;outline-offset:2px}" +
    "#pp-marca button i{width:10px;height:10px;border-radius:50%;flex:none}" +
    "#pp-marca button[data-m=portal] i{background:#4f46e5}#pp-marca button[data-m=mais] i{background:#008896}" +
    "#pp-marca button[aria-pressed=true][data-m=portal]{background:#4f46e5;color:#fff}#pp-marca button[aria-pressed=true][data-m=mais]{background:#008896;color:#fff}" +
    "#pp-marca button[aria-pressed=true] i{background:#fff}" +
    "body:has(.afp-rxbar) #pp-marca{bottom:96px}" +
    "@media (max-width:480px){#pp-marca{font-size:12px}#pp-marca button{padding:8px 11px}}" +
    "@media print{#pp-marca{display:none}}";

  function montar() {
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var d = document.createElement("div"); d.id = "pp-marca"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Identidade visual");
    d.innerHTML = '<button type="button" data-m="portal"><i></i>Portal do prescritor</button><button type="button" data-m="mais"><i></i>A Fórmula Mais</button>';
    d.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b && b.dataset.m !== atual) trocar(b.dataset.m); });
    document.body.appendChild(d);
    aplicarTextos(atual);
    var agendado = false;
    new MutationObserver(function () { if (atual !== "mais" || agendado) return; agendado = true; requestAnimationFrame(function () { agendado = false; aplicarTextos(atual); }); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})();
