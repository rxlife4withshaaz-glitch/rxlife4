/* Visit counter: shows "Site opened N times" in the footer.
   Uses a free public counter (no login, no cookies, no personal data stored by the site).
   If the counter service is down, the line simply stays hidden. */
(function(){
  var el=document.getElementById('visit-count');
  if(!el||location.protocol.indexOf('http')!==0)return;
  fetch('https://abacus.jasoncameron.dev/hit/rxlife4withshaaz-glitch-site/page-opens',{cache:'no-store'})
    .then(function(r){if(!r.ok)throw new Error('counter');return r.json()})
    .then(function(d){
      if(typeof d.value!=='number')return;
      el.textContent='Site opened '+d.value.toLocaleString('en-IN')+' times';
      el.hidden=false;
    })
    .catch(function(){});
})();
