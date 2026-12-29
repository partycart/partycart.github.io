// PartyCart conversion tracking. Requires GA4 gtag with measurement ID in page head.
// Events: affiliate_click {article_slug, product_label, merchant, placement, link_url}
//         newsletter_signup {article_slug, placement}
//         outbound_click {link_url, placement}
(function(){
  function slug(){return location.pathname.replace(/^\//,'').replace(/\.html$/,'')||'index';}
  function placement(el){var s=el.closest('[data-placement],section,footer,header');return (s&&s.dataset&&s.dataset.placement)||(s?s.tagName.toLowerCase():'body');}
  function send(name,params){if(typeof window.gtag==='function'){window.gtag('event',name,params);}}
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href]'); if(!a) return;
    var url=a.href;
    if(/amazon\.|amzn\.|awin1\.com/.test(url)){
      send('affiliate_click',{article_slug:slug(),product_label:((a.dataset&&a.dataset.product)||a.textContent||'').trim().slice(0,100),merchant:(/awin1\.com/.test(url)?'awin':'amazon'),placement:placement(a),link_url:url});
    } else if(a.hostname && a.hostname!==location.hostname){
      send('outbound_click',{article_slug:slug(),placement:placement(a),link_url:url});
    }
  },true);
  document.addEventListener('submit',function(e){
    var f=e.target;
    if(f && /buttondown/.test(f.action||'')){send('newsletter_signup',{article_slug:slug(),placement:placement(f)});}
  },true);
})();
