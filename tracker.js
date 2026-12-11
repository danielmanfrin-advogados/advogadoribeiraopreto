(function () {
  var C = window.SITE_CONFIG || {};
  function param(nome) {
    try { return new URLSearchParams(location.search).get(nome) || ""; } catch (e) { return ""; }
  }
  function sessao() {
    try {
      var s = sessionStorage.getItem("sid");
      if (!s) { s = Math.random().toString(36).slice(2, 10); sessionStorage.setItem("sid", s); }
      return s;
    } catch (e) { return ""; }
  }
  function registrar(acao, local, detalhe) {
    if (!C.endpoint) return;
    var dados = {
      site: C.site || location.hostname,
      nicho: C.nicho || "",
      acao: acao,
      local: local || "",
      pagina: location.pathname,
      titulo: document.title,
      origem: document.referrer || "",
      utm_source: param("utm_source"),
      utm_medium: param("utm_medium"),
      utm_campaign: param("utm_campaign"),
      utm_term: param("utm_term"),
      gclid: param("gclid") ? "sim" : "",
      dispositivo: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "celular" : "computador",
      tela: screen.width + "x" + screen.height,
      idioma: navigator.language || "",
      detalhe: detalhe || "",
      sessao: sessao()
    };
    var url = C.endpoint + "?" + Object.keys(dados).map(function (k) {
      return k + "=" + encodeURIComponent(dados[k]);
    }).join("&");
    try {
      fetch(url, { method: "GET", mode: "no-cors", keepalive: true }).catch(function () {
        try { new Image().src = url; } catch (e) {}
      });
    } catch (e) {
      try { new Image().src = url; } catch (e2) {}
    }
  }
  function acaoDoLink(el) {
    var href = el.getAttribute("href") || "";
    if (href.indexOf("wa.me") !== -1) return "whatsapp";
    if (href.indexOf("tel:") === 0) return "ligar";
    if (href.indexOf("danielmanfrin.adv.br") !== -1) return "site-oficial";
    return el.getAttribute("data-acao") || "navegacao";
  }
  function localDoLink(el) {
    if (el.closest(".barra-fixa")) return "barra-fixa";
    if (el.closest("header")) return "topo";
    if (el.closest("footer")) return "rodape";
    return "conteudo";
  }
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("a,button") : null;
    if (!el) return;
    registrar(acaoDoLink(el), localDoLink(el), (el.textContent || "").trim().slice(0, 180));
  }, true);
  registrar("visualizacao", "entrada", document.title);
})();
