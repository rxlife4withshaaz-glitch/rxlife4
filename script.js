/* ---------- homepage hero: poster slideshow (one poster per main menu item; Home is not shown) ----------
   To change a poster, edit its line in HERO_POSTERS: tag = pill at the top, cat = small caps line, name = big title,
   desc = one plain line, chips = 3-4 short chips, href = where the poster opens ("#id" jumps on this page),
   accent = colour, icon = 24x24 icon paths (drawn in the accent colour). Dots, auto-advance (5 s), swipe and reduced motion are handled below. */
var HERO_POSTERS=[
  {tag:'B.Pharm notes',cat:'NOTES & SYLLABUS',name:'Notes',desc:'Tick your semester and get notes arranged to follow the B.Pharm syllabus.',chips:['Semester-wise','B.Pharm syllabus','Exam prep'],href:'notes.html',accent:'#19C7BE',icon:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'},
  {tag:'Pharmacy reels',cat:'SHORT PHARMACY EXPLAINERS',name:'Reels',desc:'Short explainers that help you understand one concept at a time.',chips:['Short explainers','One concept','Watch and learn'],href:'#reels',accent:'#FF8A7A',icon:'<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 9.5v5l4-2.5z" fill="currentColor"/>'},
  {tag:'GPAT',cat:'GPAT ROADMAP',name:'GPAT',desc:'A GPAT roadmap and prep material, added as it becomes available.',chips:['Roadmap','In progress','Prep material'],href:'#gpat',accent:'#FFC56B',icon:'<path d="M6 21V4h11l-2 4 2 4H6"/>'},
  {tag:'Career guidance',cat:'AFTER PHARMACY',name:'Careers',desc:'Explore what you can do after pharmacy, starting with career reels and posters.',chips:['After pharmacy','Career reels','Career posters'],href:'#careers',accent:'#9BE37E',icon:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'},
  {tag:'Study tools',cat:'STUDY HOURS, ORGANISED',name:'Study Tracker',desc:'Pomodoro timer, daily target, streak and a weekly summary of your study hours.',chips:['Pomodoro timer','Daily target','Streak','Weekly summary'],href:'studytracker.html',accent:'#B9A3FF',icon:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/>'},
  {tag:'Virtual lab',cat:'3D EXPERIMENTS, LIVE GRAPHS',name:'Virtual Lab',desc:'Run SFE, Soxhlet, HPLC and HPTLC experiments in 3D and see the graphs live.',chips:['SFE','Soxhlet','HPLC','HPTLC'],href:'virtual-lab.html',accent:'#6CC4FF',icon:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>'},
  {tag:'Student-made',cat:'ABOUT RXLIFE4',name:'About',desc:'A student-focused platform for pharmacy learning, from B.Pharm notes to exam prep and career awareness.',chips:['Built by a student','B.Pharm notes','Exam prep','Career awareness'],href:'#about',accent:'#F4A6D7',icon:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>'}
];
(function(){
  var card=document.getElementById('featcard');
  if(!card||!HERO_POSTERS.length)return;
  var art=document.getElementById('fc-art'),link=document.getElementById('fc-link'),deco=document.getElementById('fc-deco'),
      badge=document.getElementById('fc-badge'),body=document.getElementById('fc-body'),pills=document.getElementById('fc-pills'),
      dotsBox=document.getElementById('fc-dots');
  if(!art||!link||!deco||!badge||!body||!pills||!dotsBox)return;
  var N=HERO_POSTERS.length,INTERVAL=5000,FADE=350,cur=0,timer=null,swap=null,hovered=false,dots=[],
      still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches; /* reduced motion: no animation, no auto-rotate (dots and swipe still work) */
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;e.textContent=txt;return e}
  function decoSVG(p){
    return '<svg viewBox="0 0 200 250" aria-hidden="true" focusable="false">'+
      '<polygon points="122,58 182,92 182,162 122,196 62,162 62,92" fill="none" stroke="rgba(150,190,230,.16)" stroke-width="1.4"/>'+
      '<polygon points="150,82 200,111 200,169 150,198 100,169 100,111" fill="none" stroke="rgba(150,190,230,.12)" stroke-width="1.2"/>'+
      '<circle cx="132" cy="136" r="33" fill="'+p.accent+'" fill-opacity=".16"/>'+
      '<g transform="translate(105.6 109.6) scale(2.2)" color="'+p.accent+'" fill="none" stroke="'+p.accent+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+p.icon+'</g></svg>';
  }
  function paint(i){
    var p=HERO_POSTERS[i];
    art.style.setProperty('--acc',p.accent);
    deco.innerHTML=decoSVG(p);
    badge.textContent=p.tag;
    body.style.setProperty('--n',p.name.length);
    body.textContent='';
    body.appendChild(el('span','fc-cat',p.cat));
    body.appendChild(el('span','fc-name',p.name));
    body.appendChild(el('span','fc-desc',p.desc));
    pills.textContent='';
    p.chips.forEach(function(t){pills.appendChild(el('span','fc-pill',t))});
    link.setAttribute('href',p.href);
    if(p.href.charAt(0)==='#')link.setAttribute('data-nav','');else link.removeAttribute('data-nav');
    link.setAttribute('aria-label',p.name+'. '+p.desc);
    card.setAttribute('aria-label','Poster '+(i+1)+' of '+N+': '+p.name);
    for(var k=0;k<dots.length;k++){if(k===i)dots[k].setAttribute('aria-current','true');else dots[k].removeAttribute('aria-current')}
  }
  function show(i,anim){
    if(i===cur&&anim)return;
    clearTimeout(swap);link.classList.remove('is-out','is-in');
    if(!anim||still){cur=i;paint(i);return}
    link.classList.add('is-out');
    swap=setTimeout(function(){
      cur=i;paint(i);
      link.classList.remove('is-out');link.classList.add('is-in');
      void link.offsetWidth;
      link.classList.remove('is-in');
    },FADE);
  }
  function paused(){
    var f=false;try{f=!!card.querySelector(':focus-visible')}catch(e){}
    return hovered||f||document.hidden;
  }
  function schedule(){
    clearTimeout(timer);
    if(still||N<2)return;
    timer=setTimeout(function(){
      if(!paused())show((cur+1)%N,true);
      schedule();
    },INTERVAL);
  }
  if(N>1){
    HERO_POSTERS.forEach(function(p,i){
      var b=document.createElement('button');b.type='button';b.className='fc-dot';
      b.setAttribute('aria-label','Show '+p.name);
      b.onclick=function(){show(i,true);schedule()};
      dotsBox.appendChild(b);dots.push(b);
    });
    dotsBox.hidden=false;
  }
  /* swipe left or right on the poster to change it; a swipe does not open the link */
  var sx=null,sy=null,swiped=false,clearT=null;
  art.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;swiped=false},{passive:true});
  art.addEventListener('touchcancel',function(){sx=null},{passive:true});
  art.addEventListener('touchend',function(e){
    if(sx===null)return;
    var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;
    if(N<2||Math.abs(dx)<=40||Math.abs(dx)<=Math.abs(dy))return;
    swiped=true;clearTimeout(clearT);clearT=setTimeout(function(){swiped=false},400);
    show((cur+(dx<0?1:-1)+N)%N,true);schedule();
  });
  link.addEventListener('click',function(e){if(swiped){e.preventDefault();swiped=false}});
  card.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hovered=true});
  card.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hovered=false;schedule()}});
  card.addEventListener('focusout',function(){schedule()});
  paint(0);schedule();
})();

(function(){
  var $=function(i){return document.getElementById(i)};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IG='https://www.instagram.com/rxlife4/';

  /* ---------- helpers ---------- */
  function goTo(id){
    var el=$(id);if(!el)return;
    el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    try{el.focus({preventScroll:true})}catch(e){}
  }
  function legacyCopy(t,sel){
    var ta=sel||document.createElement('textarea');
    if(!sel){ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(ta)}
    ta.focus();ta.select();try{ta.setSelectionRange(0,t.length)}catch(e){}
    var ok=false;try{ok=document.execCommand('copy')}catch(e){}
    if(!sel)document.body.removeChild(ta);
    return ok;
  }
  function copyText(t,sel){
    return new Promise(function(res){
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(t).then(function(){res(true)},function(){res(legacyCopy(t,sel))});
      }else res(legacyCopy(t,sel));
    });
  }

  /* ---------- nav ---------- */
  var menu=$('menu'),mb=$('menubtn');
  function setMenu(open){menu.classList.toggle('open',open);mb.setAttribute('aria-expanded',open?'true':'false');$('menulbl').textContent=open?'Close':'Menu'}
  mb.onclick=function(){setMenu(!menu.classList.contains('open'))};
  var navLinks=[].slice.call(menu.querySelectorAll('a'));
  var spyMap={home:'home',syllabus:'syllabus',ephedrine:'syllabus',unit2:'syllabus',unit3:'syllabus',reels:'reels',gpat:'gpat',careers:'careers',request:'',about:'about'};
  function setActive(k){navLinks.forEach(function(a){if(a.getAttribute('href')==='#'+k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
  setActive($('home')?'home':'syllabus');
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-nav]');
    if(!a)return;
    var id=a.getAttribute('href').slice(1);if(!$(id))return;
    e.preventDefault();setMenu(false);
    if(NOTE_IDS.indexOf(id)>-1){openNote(id);try{history.replaceState(null,'','#'+id)}catch(x){}}
    else goTo(id);
    if(spyMap[id]!==undefined)setActive(spyMap[id]);
  });

  /* unit 3 jump links */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-open]');
    if(!a)return;
    var d=$(a.getAttribute('href').slice(1));if(!d)return;
    e.preventDefault();d.open=true;
    d.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
    var s=d.querySelector('summary');if(s)s.focus({preventScroll:true});
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);mb.focus()}});
  function spy(){
    var cur=$('home')?'home':'syllabus';
    Object.keys(spyMap).forEach(function(id){var el=$(id);if(el&&!el.hidden&&el.getBoundingClientRect().top<=140)cur=id});
    setActive(spyMap[cur]);
  }
  window.addEventListener('scroll',spy,{passive:true});

  /* ---------- notes gate: notes show only after a semester is ticked ----------
     To publish notes for another semester: add a .nlist block with data-sem="V" (cards inside) in the notes panel,
     and any full note sections with data-note data-sem="V". This is a page gate, not security. */
  var ROMANS=['I','II','III','IV','V','VI','VII','VIII'];
  var NOTE_IDS=[].slice.call(document.querySelectorAll('section[data-note]')).map(function(x){return x.id});
  var picks=[].slice.call(document.querySelectorAll('input[name="semsel"]'));
  var panel=$('notespanel'),npbody=$('npbody'),nhint=$('nhint'),soon=$('npsoon'),selected=null;
  var lists=[].slice.call(document.querySelectorAll('.nlist'));
  function hideNotes(){NOTE_IDS.forEach(function(i){$(i).hidden=true})}
  function select(r){
    if(!panel)return;
    selected=r||null;
    picks.forEach(function(p){p.checked=(p.value===selected)});
    if(!selected){npbody.hidden=true;nhint.hidden=false;hideNotes();return}
    nhint.hidden=true;npbody.hidden=false;
    $('nptitle').textContent='Semester '+selected+' notes';
    var has=false;
    lists.forEach(function(l){var on=l.dataset.sem===selected;l.hidden=!on;if(on)has=true});
    soon.hidden=has;
    if(!has)$('soonh').textContent='Notes coming soon for Semester '+selected;
    NOTE_IDS.forEach(function(i){var n=$(i);if(n.dataset.sem!==selected)n.hidden=true});
  }
  function toPanel(){
    if(!panel)return;
    panel.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    try{panel.focus({preventScroll:true})}catch(e){}
  }
  picks.forEach(function(p){p.addEventListener('change',function(){if(p.checked){select(p.value);setActive('syllabus')}})});
  var npc=$('npclose');if(npc)npc.onclick=function(){select(null);var c=$('semgate');c.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});var f=picks[0];if(f)f.focus({preventScroll:true})};
  function openNote(id,opt){
    var el=$(id);if(!el)return;
    select(el.dataset.sem);
    NOTE_IDS.forEach(function(i){$(i).hidden=(i!==id)});
    if(id==='ephedrine')showSlide(curSlide);
    if(!opt||opt.scroll!==false)goTo(id);
    setActive('syllabus');
  }
  function backToList(){hideNotes();toPanel()}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button[data-back]');
    if(b){e.preventDefault();backToList();return}
    var p=e.target.closest&&e.target.closest('button[data-pick]');
    if(p){select(p.dataset.pick);toPanel();setActive('syllabus')}
  });
  /* each semester panel gets a small notes row */
  [].slice.call(document.querySelectorAll('details.sem')).forEach(function(d){
    var r=d.id.replace('sem-',''),sb=d.querySelector('.sb');if(!sb)return;
    var l=lists.filter(function(x){return x.dataset.sem===r})[0],row=document.createElement('div');
    row.className='semnotes';
    if(l){
      var k=l.querySelectorAll('.res').length;
      row.innerHTML='<span><b>Notes for this semester:</b> '+k+' available</span>';
      var bt=document.createElement('button');bt.type='button';bt.className='btn btn-p btn-sm';bt.dataset.pick=r;bt.textContent='Show Semester '+r+' notes';row.appendChild(bt);
    }else{
      row.innerHTML='<span><b>Notes for this semester:</b> coming soon</span>';
      var a=document.createElement('a');a.className='btn btn-s btn-sm';a.href='index.html#request';a.textContent='Suggest a topic';row.appendChild(a);
    }
    sb.insertBefore(row,sb.firstChild);
  });
  function openSem(r){
    var d=$('sem-'+r);if(!d)return;
    d.open=true;setActive('syllabus');
    d.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    try{d.querySelector('summary').focus({preventScroll:true})}catch(e){}
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-sem]');
    if(a){e.preventDefault();e.stopPropagation();openSem(a.dataset.sem);return}
    var b=e.target.closest&&e.target.closest('button[data-notes]');if(!b)return;
    select('IV');toPanel();setActive('syllabus');
  },true);
  /* deep links: #ephedrine, #unit2, #unit3, #refs, #sem-IV, #notes */
  function route(initial){
    var id=decodeURIComponent((location.hash||'').slice(1));if(!id||!panel)return;
    if(NOTE_IDS.indexOf(id)>-1){openNote(id);return}
    if(id==='refs'){openNote('ephedrine',{scroll:false});goTo('refs');return}
    var m=/^sem-(I|II|III|IV|V|VI|VII|VIII)$/.exec(id);
    if(m){select(m[1]);var d=$(id);d.open=true;setActive('syllabus');setTimeout(toPanel,0);return}
    if(id==='notes'){goTo('syllabus');setActive('syllabus')}
  }
  window.addEventListener('hashchange',function(){route(false)});

  /* ---------- slide viewer ---------- */
  var TITLES=['Ephedrine: mixed-acting drug (cover)','What is Ephedrine?','Why Ephedrine works by mouth','Direct + indirect action','Direct vs indirect action','Why repeated doses work less','How the body handles it','Effects on each organ','Where it is used','Side effects and cautions','Contraindications and interactions','Exam recall in six lines'];
  var thumbs=[].slice.call(document.querySelectorAll('#thumbs button')),n=thumbs.length,cur=0,vimg=$('vimg');
  var curSlide=0;function showSlide(i){show(i)}
  function show(i,focusThumb){
    if(!vimg||!n)return;
    cur=(i+n)%n;curSlide=cur;
    vimg.src=thumbs[cur].querySelector('img').src;
    vimg.alt='Ephedrine slide '+(cur+1)+' of '+n+': '+TITLES[cur];
    $('vcount').textContent='Slide '+(cur+1)+' of '+n;
    $('vtitle').textContent=TITLES[cur];
    thumbs.forEach(function(b,k){if(k===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
    var t=thumbs[cur].parentNode,st=$('thumbs');
    st.scrollLeft=t.offsetLeft-st.clientWidth/2+t.clientWidth/2;
  }
  thumbs.forEach(function(b,k){b.onclick=function(){show(k)}});
  var vp=$('vprev'),vn=$('vnext'),vw=$('viewer'),vsl=$('viewslides');
  if(vp)vp.onclick=function(){show(cur-1)};
  if(vn)vn.onclick=function(){show(cur+1)};
  if(vw)vw.addEventListener('keydown',function(e){
    if(e.target.tagName==='INPUT')return;
    if(e.key==='ArrowLeft'){show(cur-1);e.preventDefault()}
    if(e.key==='ArrowRight'){show(cur+1);e.preventDefault()}
  });
  var sx=null,vs=document.querySelector('.vstage');
  if(vs){
    vs.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    vs.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(cur+(d<0?1:-1));sx=null});
  }
  show(0);
  if(vsl&&vw)vsl.onclick=function(){openNote('ephedrine',{scroll:false});show(0);vw.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});vw.focus({preventScroll:true});setActive('notes')};

  /* ---------- reels player ---------- */
  var REELS={
    eph:{t:'Ephedrine: Double Action',topic:'Pharmacology I',src:'assets/video/reel-ephedrine.mp4',poster:''},
    car:{t:'7 High-Paying Careers After Pharmacy',topic:'Careers',src:'assets/video/reel-careers.mp4',poster:''}
  };
  var pv=$('pv'),pl=$('player'),lastBtn=null;
  function openReel(k,btn){
    var r=REELS[k];lastBtn=btn||null;
    pv.pause();pv.poster=document.querySelector('.thumb[data-reel="'+k+'"] img').src;
    pv.src=r.src;pv.setAttribute('aria-label','Reel: '+r.t);
    $('ptitle').textContent=r.t;$('ptopic').textContent=r.topic;
    pl.hidden=false;
    $('reels').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    setActive('reels');
    var p=pv.play();if(p&&p.catch)p.catch(function(){});
    $('pclose').focus({preventScroll:true});
  }
  function closeReel(){pv.pause();pv.removeAttribute('src');pv.load();pl.hidden=true;if(lastBtn)lastBtn.focus()}
  document.querySelectorAll('[data-reel]').forEach(function(b){b.onclick=function(){openReel(b.dataset.reel,b)}});
  var pc=$('pclose');if(pc)pc.onclick=closeReel;

  /* ---------- topic request ---------- */
  var rt=$('rtopic'),rs=$('rsub'),rp=$('rprev');
  if(rt&&rs&&rp){
  function compose(){
    var t=rt.value.trim(),s=rs.value.trim();
    return 'Hi RxLife4! Please explain this topic next: '+(t||'[your topic]')+'.'+(s?' Subject/semester: '+s+'.':'')+' (sent from the RxLife4 website)';
  }
  function upd(){rp.value=compose();$('rok').textContent='';$('rok').className='fmsg'}
  rt.addEventListener('input',function(){upd();$('rerr').textContent=''});rs.addEventListener('input',upd);upd();
  $('rcopy').onclick=function(){
    if(!rt.value.trim()){$('rerr').textContent='Write the topic first, then copy.';rt.focus();return}
    $('rerr').textContent='';
    copyText(rp.value,rp).then(function(ok){
      var m=$('rok');
      if(ok){m.className='fmsg';m.textContent='Copied. Now tap Open Instagram DM and paste it in the chat.'}
      else{rp.focus();rp.select();m.className='fmsg bad';m.textContent='Automatic copy was blocked here. The message is selected: use Copy from your phone or keyboard menu, then open Instagram DM.'}
    });
  };
  }

  /* ---------- share ---------- */
  function shareUrl(){return /^https?:/.test(location.protocol)?location.href.split('#')[0]:IG}
  function say(btn,msg){var s=btn.parentNode.querySelector('.status');if(s){s.textContent='';setTimeout(function(){s.textContent=msg},30)}}
  document.querySelectorAll('[data-share]').forEach(function(b){
    b.onclick=function(){
      var note=b.dataset.share==='note';
      var data={title:note?'Ephedrine: Double Action | RxLife4':'RxLife4 | Your Pharmacy Learning Space',text:note?'Ephedrine ke do raaste: direct aur indirect. Dono milkar mixed-acting. RxLife4 par dekho.':'B.Pharm notes, reels and career guidance on RxLife4.',url:shareUrl()};
      function fallback(){
        copyText(data.url).then(function(ok){say(b,ok?(data.url===IG?'Link copied (RxLife4 Instagram).':'Link copied. Paste it anywhere to share.'):'Could not copy automatically. Link: '+data.url)});
      }
      if(navigator.share){navigator.share(data).then(function(){say(b,'Shared.')},function(e){if(e&&e.name==='AbortError')return;fallback()})}
      else fallback();
    };
  });
  route(true);

  /* ---------- careers posters slideshow (separate from the ephedrine viewer) ---------- */
  (function(){
    var root=document.getElementById('ps-viewer');
    if(!root)return;
    var P=[
      ['Medical or Scientific Writer','01'],
      ['Pharmacovigilance Associate','02'],
      ['Clinical Data Management','03'],
      ['Regulatory Affairs Executive','04'],
      ['Medical Coding','05'],
      ['Hospital or Clinical Pharmacist','06'],
      ['Pharma Sales and Marketing','07']
    ];
    var n=P.length,cur=0,img=document.getElementById('ps-img'),link=document.getElementById('ps-link'),
        strip=document.getElementById('ps-thumbs'),thumbs=strip?[].slice.call(strip.querySelectorAll('button')):[];
    function render(i){
      cur=(i+n)%n;
      var src='assets/img/career-slide-'+P[cur][1]+'.webp';
      img.src=src;img.alt=P[cur][0];link.href=src;
      document.getElementById('ps-count').textContent=(cur+1)+' of '+n;
      document.getElementById('ps-title').textContent=P[cur][0];
      thumbs.forEach(function(b,k){if(k===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
      var t=thumbs[cur]&&thumbs[cur].parentNode;
      if(strip&&t)strip.scrollLeft=t.offsetLeft-strip.clientWidth/2+t.clientWidth/2;
    }
    var timer=null;
    function show(i){render(i);clearInterval(timer);timer=setInterval(function(){render(cur+1)},4000)}
    timer=setInterval(function(){render(cur+1)},4000);
    thumbs.forEach(function(b,k){b.onclick=function(){show(k)}});
    document.getElementById('ps-prev').onclick=function(){show(cur-1)};
    document.getElementById('ps-next').onclick=function(){show(cur+1)};
    root.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'){show(cur-1);e.preventDefault()}
      if(e.key==='ArrowRight'){show(cur+1);e.preventDefault()}
    });
    var stage=document.getElementById('ps-stage'),sx=null,sy=null,swiped=false,clearT=null;
    stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;swiped=false},{passive:true});
    stage.addEventListener('touchend',function(e){
      if(sx===null)return;
      var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){
        swiped=true;clearTimeout(clearT);clearT=setTimeout(function(){swiped=false},400);
        show(cur+(dx<0?1:-1));
      }
      sx=null;
    });
    /* a swipe should change the poster, not open it */
    link.addEventListener('click',function(e){if(swiped){e.preventDefault();swiped=false}});
    show(0);
  })();
})();

/* ---------- unit download buttons on theory cards ----------
   One line per subject: the units that have a PDF live on the site.
   To publish Unit 3 of BP501T later, add 3:'assets/pdf/RxLife4-MedChem-II-Unit-3.pdf' to its line.
   Any unit not listed shows as a greyed "soon" button. Each card shows 5 buttons (data-units on the card). */
(function(){
  var UNIT_PDFS={
    BP101T:{1:'assets/pdf/RxLife4-Human-Anatomy-Physiology-I-Unit-1.pdf',2:'assets/pdf/RxLife4-Human-Anatomy-Physiology-I-Unit-2.pdf',3:'assets/pdf/RxLife4-Human-Anatomy-Physiology-I-Unit-3.pdf',4:'assets/pdf/RxLife4-Human-Anatomy-Physiology-I-Unit-4.pdf',5:'assets/pdf/RxLife4-Human-Anatomy-Physiology-I-Unit-5.pdf'},
    BP102T:{1:'assets/pdf/RxLife4-Pharmaceutical-Analysis-I-Unit-1-Notes-Titration.pdf',2:'assets/pdf/RxLife4-Pharmaceutical-Analysis-I-Unit-2-Notes-Titration.pdf',3:'assets/pdf/RxLife4-Pharmaceutical-Analysis-I-Unit-3-Notes-Titration.pdf',4:'assets/pdf/RxLife4-Pharmaceutical-Analysis-I-Unit-4-Notes-Titration.pdf',5:'assets/pdf/RxLife4-Pharmaceutical-Analysis-I-Unit-5-Notes-Titration.pdf'},
    BP103T:{1:'assets/pdf/RxLife4-Pharmaceutics-I-1st-Sem-Unit-1.pdf',2:'assets/pdf/RxLife4-Pharmaceutics-I-1st-Sem-Unit-2.pdf',3:'assets/pdf/RxLife4-Pharmaceutics-I-1st-Sem-Unit-3.pdf',4:'assets/pdf/RxLife4-Pharmaceutics-I-1st-Sem-Unit-4.pdf',5:'assets/pdf/RxLife4-Pharmaceutics-I-1st-Sem-Unit-5.pdf'},
    BP104T:{1:'assets/pdf/RxLife4-Pharmaceutical-Inorganic-Chemistry-1st-Sem-Unit-1.pdf',2:'assets/pdf/RxLife4-Pharmaceutical-Inorganic-Chemistry-1st-Sem-Unit-2.pdf',3:'assets/pdf/RxLife4-Pharmaceutical-Inorganic-Chemistry-1st-Sem-Unit-3.pdf',4:'assets/pdf/RxLife4-Pharmaceutical-Inorganic-Chemistry-1st-Sem-Unit-4.pdf',5:'assets/pdf/RxLife4-Pharmaceutical-Inorganic-Chemistry-1st-Sem-Unit-5.pdf'},
    BP501T:{1:'assets/pdf/RxLife4-MedChem-II-Unit-1-Final.pdf',2:'assets/pdf/RxLife4-MedChem-II-Unit-2.pdf',3:'assets/pdf/RxLife4-MedChem-II-Unit-3.pdf',4:'assets/pdf/RxLife4-MedChem-II-Unit-4.pdf',5:'assets/pdf/RxLife4-MedChem-II-Unit-5.pdf'},
    BP202T:{1:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-I-Unit-1.pdf',2:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-I-Unit-2.pdf',3:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-I-Unit-3.pdf',4:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-I-Unit-4.pdf',5:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-I-Unit-5.pdf'},
    BP301T:{1:'assets/pdf/RxLife4-POC-II-Unit-1.pdf',2:'assets/pdf/RxLife4-POC-II-Unit-2.pdf',3:'assets/pdf/RxLife4-POC-II-Unit-3.pdf',4:'assets/pdf/RxLife4-POC-II-Unit-4.pdf',5:'assets/pdf/RxLife4-POC-II-Unit-5.pdf'},
    BP302T:{1:'assets/pdf/RxLife4-Physical-Pharmaceutics-I-Unit-1.pdf',2:'assets/pdf/RxLife4-Physical-Pharmaceutics-I-Unit-2.pdf',3:'assets/pdf/RxLife4-Physical-Pharmaceutics-I-Unit-3.pdf',4:'assets/pdf/RxLife4-Physical-Pharmaceutics-I-Unit-4.pdf',5:'assets/pdf/RxLife4-Physical-Pharmaceutics-I-Unit-5.pdf'},
    BP303T:{1:'assets/pdf/RxLife4-Microbiology-Unit-1.pdf',2:'assets/pdf/RxLife4-Microbiology-Unit-2.pdf',3:'assets/pdf/RxLife4-Microbiology-Unit-3.pdf',4:'assets/pdf/RxLife4-Microbiology-Unit-4.pdf',5:'assets/pdf/RxLife4-Microbiology-Unit-5.pdf'},
    BP304T:{1:'assets/pdf/RxLife4-Pharmaceutical-Engineering-Unit-1.pdf',2:'assets/pdf/RxLife4-Pharmaceutical-Engineering-Unit-2.pdf',3:'assets/pdf/RxLife4-Pharmaceutical-Engineering-Unit-3.pdf',4:'assets/pdf/RxLife4-Pharmaceutical-Engineering-Unit-4.pdf',5:'assets/pdf/RxLife4-Pharmaceutical-Engineering-Unit-5.pdf'},
    BP502T:{1:'assets/pdf/RxLife4-Industrial-Pharmacy-I-Unit-1.pdf',2:'assets/pdf/RxLife4-Industrial-Pharmacy-I-Unit-2.pdf',3:'assets/pdf/RxLife4-Industrial-Pharmacy-I-Unit-3.pdf',4:'assets/pdf/RxLife4-Industrial-Pharmacy-I-Unit-4.pdf',5:'assets/pdf/RxLife4-Industrial-Pharmacy-I-Unit-5.pdf'},
    BP503T:{1:'assets/pdf/RxLife4-Pharmacology-II-Unit-1.pdf',2:'assets/pdf/RxLife4-Pharmacology-II-Unit-2.pdf',3:'assets/pdf/RxLife4-Pharmacology-II-Unit-3.pdf',4:'assets/pdf/RxLife4-Pharmacology-II-Unit-4.pdf',5:'assets/pdf/RxLife4-Pharmacology-II-Unit-5.pdf'},
    BP504T:{1:'assets/pdf/RxLife4-Pharmacognosy-II-Unit-1.pdf',2:'assets/pdf/RxLife4-Pharmacognosy-II-Unit-2.pdf',3:'assets/pdf/RxLife4-Pharmacognosy-II-Unit-3.pdf',4:'assets/pdf/RxLife4-Pharmacognosy-II-Unit-4.pdf',5:'assets/pdf/RxLife4-Pharmacognosy-II-Unit-5.pdf'},
    BP505T:{1:'assets/pdf/RxLife4-Jurisprudence-Unit-1.pdf',2:'assets/pdf/RxLife4-Jurisprudence-Unit-2.pdf',3:'assets/pdf/RxLife4-Jurisprudence-Unit-3.pdf',4:'assets/pdf/RxLife4-Jurisprudence-Unit-4.pdf',5:'assets/pdf/RxLife4-Jurisprudence-Unit-5.pdf'},
    BP401T:{1:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-III-Unit-1-2026-12-11.pdf',2:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-III-Unit-2-2026-12-11.pdf',3:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-III-Unit-3-2026-12-11.pdf',4:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-III-Unit-4-2026-12-11.pdf',5:'assets/pdf/RxLife4-Pharmaceutical-Organic-Chemistry-III-Unit-5-2026-12-11.pdf'},
    BP404T:{2:'assets/pdf/RxLife4-Pharmacology-I-Unit-II.pdf',3:'assets/pdf/RxLife4-Pharmacology-I-Unit-III.pdf'}
  };
  [].slice.call(document.querySelectorAll('.ubtns[data-code]')).forEach(function(row){
    var code=row.dataset.code,n=parseInt(row.dataset.units,10)||5,pdfs=UNIT_PDFS[code]||{};
    var li=row.closest('li'),cn=li&&li.querySelector('.cn'),name=cn?cn.textContent.trim():code;
    row.setAttribute('role','group');
    row.setAttribute('aria-label','Unit notes for '+name);
    for(var u=1;u<=n;u++){
      var href=pdfs[u],el;
      if(href){
        el=document.createElement('a');
        el.className='ubtn';el.href=href;el.setAttribute('download','');
        el.setAttribute('aria-label','Unit '+u+' notes, PDF: '+name);
        el.textContent='Unit '+u;
      }else{
        el=document.createElement('button');
        el.type='button';el.className='ubtn is-off';
        el.setAttribute('aria-disabled','true');
        el.title='Unit '+u+' notes: coming soon';
        el.setAttribute('aria-label','Unit '+u+' notes, coming soon: '+name);
        el.appendChild(document.createTextNode('Unit '+u));
        var s=document.createElement('small');s.textContent='soon';el.appendChild(s);
      }
      row.appendChild(el);
    }
  });
})();
