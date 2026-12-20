// Pixel da Meta (carrega só se houver ID em js/config.js)
(function(){
  var id = window.MC && MC.pixel;
  if (!id) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', id);
  fbq('track', 'PageView');
})();
window.aaTrack = function(ev, params, custom){
  try { if (window.fbq) { custom ? fbq('trackCustom', ev, params || {}) : fbq('track', ev, params || {}); } } catch(e){}
};

// Preenche os links de checkout (data-co="main" etc.) e repassa UTMs/parâmetros da URL
(function(){
  var q = location.search.replace(/^\?/, '');
  try { if (q) sessionStorage.setItem('mc_q', q); else q = sessionStorage.getItem('mc_q') || ''; } catch(e){}
  var co = (window.MC && MC.checkout) || {};
  document.querySelectorAll('a[data-co]').forEach(function(a){
    var url = co[a.getAttribute('data-co')];
    if (!url) return;
    a.href = url + (q ? (url.indexOf('?') > -1 ? '&' : '?') + q : '');
  });
  if (!q) return;
  document.querySelectorAll('a[data-keepq]').forEach(function(a){
    a.href += (a.href.indexOf('?') > -1 ? '&' : '?') + q;
  });
})();
