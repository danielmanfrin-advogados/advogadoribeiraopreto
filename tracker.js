(function () {
  var C = window.SITE_CONFIG || {};
  function so(s) { return String(s || '').replace(/\D/g, ''); }
  function sessionId() {
    try { var s = sessionStorage.getItem('sid'); if (!s) { s = Math.random().toString(36).slice(2, 10); sessionStorage.setItem('sid', s); } return s; }
    catch (e) { return ''; }
  }
  function param(nome) { try { return new URLSearchParams(location.search).get(nome) || ''; } catch (e) { return ''; } }
  function registrar(acao, local, detalhe) {
    if (!C.endpoint) return;
    var d = {site:C.site || location.hostname,nicho:C.nicho || '',acao:acao,local:local || '',pagina:location.pathname,titulo:document.title,origem:document.referrer || '',utm_source:param('utm_source'),utm_medium:param('utm_medium'),utm_campaign:param('utm_campaign'),utm_term:param('utm_term'),gclid:param('gclid') ? 'sim' : '',dispositivo:/Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'celular' : 'computador',tela:screen.width + 'x' + screen.height,idioma:navigator.language || '',detalhe:detalhe || '',sessao:sessionId()};
    var q = Object.keys(d).map(function(k){return k + '=' + encodeURIComponent(d[k]);}).join('&');
    var url = C.endpoint + '?' + q;
    try { fetch(url,{method:'GET',mode:'no-cors',keepalive:true}).catch(function(){try{new Image().src=url;}catch(e2){}}); }
    catch (e) { try { new Image().src = url; } catch (e2) {} }
  }
  var links = document.querySelectorAll('[data-acao]');
  for (var i=0; i<links.length; i++) {
    var a=links[i], acao=a.getAttribute('data-acao');
    if (acao === 'whatsapp') { var msg=a.getAttribute('data-msg') || C.mensagem || ''; a.href='https://wa.me/'+so(C.whatsapp)+'?text='+encodeURIComponent(msg); a.target='_blank'; a.rel='noopener noreferrer'; }
    else if (acao === 'ligar') { a.href='tel:+'+so(C.telefone); }
    else if (acao === 'site-oficial' && C.siteOficial) { a.href=C.siteOficial; }
  }
  document.addEventListener('click',function(ev){
    var el=ev.target.closest ? ev.target.closest('a,button') : null; if (!el) return;
    var acao=el.getAttribute('data-acao') || 'navegacao';
    var local=el.getAttribute('data-local') || (el.closest('header') ? 'topo' : 'final');
    var detalhe=el.getAttribute('data-msg') || (el.textContent || '').trim().slice(0,180);
    registrar(acao,local,detalhe);
  },true);
  registrar('visualizacao','entrada',document.title);
  window.registrarClique=registrar;
})();
