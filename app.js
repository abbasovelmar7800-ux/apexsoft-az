/* ApexSoft — «Sadə» dizayn (sahib 09.12.2026). Kitabxanasız.
   Məhsullar products.js-dən, əlaqə nömrələri config.js-dən.
   Qiymət HAMISINDA eynidir: «razılaşma yolu ilə» (sahib: «yazırsansa hamısına yaz, yazmırsansa heç birinə»). */
(function(){
  'use strict';
  var D=document,root=D.documentElement;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id){return D.getElementById(id)}
  function el(tag,cls,text){var e=D.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
  function svg(id){return '<svg aria-hidden="true"><use href="#'+id+'"/></svg>'}
  root.classList.add('js');
  /* Google şrifti ilk çəkilişi gözlətməsin (index.html-də media="print") */
  var fc=$('fontCss');if(fc)fc.media='all';
  var yr=$('year');if(yr)yr.textContent=String(new Date().getFullYear());

  /* ============================================================
     SAYĞAC — abacus.jasoncameron.dev (hesabsız, yalnız rəqəm artırır;
     ad, telefon və s. göndərilmir). Nəticələr: apexsoft.az/stat/
     ============================================================ */
  var STAT='https://abacus.jasoncameron.dev/hit/apexsoft.az/';
  var counting=/(^|\.)apexsoft\.az$/.test(location.hostname)&&!navigator.webdriver&&!!window.fetch;
  try{if(localStorage.getItem('apx-me'))counting=false}catch(e){}
  function count(k){
    if(!counting)return;
    try{fetch(STAT+k,{credentials:'omit',keepalive:true,referrerPolicy:'no-referrer'}).catch(function(){})}catch(e){}
  }
  (function(){
    var day=new Date(Date.now()+144e5).toISOString().slice(0,10).replace(/-/g,''); /* Bakı vaxtı, UTC+4 */
    var last=null;try{last=localStorage.getItem('apx-v');localStorage.setItem('apx-v',day)}catch(e){}
    if(last!==day){count('ziyaret');count('gun-'+day)}
  })();

  /* ============================================================
     ƏLAQƏ — config.js-dəki APEX_SITE
     ============================================================ */
  var SITE=window.APEX_SITE||{};
  var WA=String(SITE.whatsapp||'').replace(/\D/g,'');
  var PHONE=String(SITE.phone||'').trim(),TEL=PHONE.replace(/[^\d+]/g,'');
  var IG=String(SITE.instagram||'').replace(/^@/,'').trim(),TT=String(SITE.tiktok||'').replace(/^@/,'').trim();
  function waUrl(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t||'Salam, ApexSoft!')}
  function wireContacts(scope){
    [].forEach.call(scope.querySelectorAll('[data-wa]'),function(a){
      if(!WA){a.hidden=true;return}
      a.href=waUrl(a.getAttribute('data-wa'));a.target='_blank';a.rel='noopener';
    });
    [].forEach.call(scope.querySelectorAll('[data-tel]'),function(a){if(!TEL){a.hidden=true;return}a.href='tel:'+TEL});
    [].forEach.call(scope.querySelectorAll('[data-ig]'),function(a){if(!IG){a.hidden=true;return}a.href='https://instagram.com/'+IG});
    [].forEach.call(scope.querySelectorAll('[data-tt]'),function(a){if(!TT){a.hidden=true;return}a.href='https://tiktok.com/@'+TT});
  }
  [].forEach.call(D.querySelectorAll('[data-phone]'),function(b){if(PHONE)b.textContent=PHONE});
  [].forEach.call(D.querySelectorAll('[data-igt]'),function(b){if(IG)b.textContent='@'+IG});
  [].forEach.call(D.querySelectorAll('[data-ttt]'),function(b){if(TT)b.textContent='@'+TT});
  var NEED={wa:WA,tel:TEL,ig:IG,tt:TT};
  [].forEach.call(D.querySelectorAll('[data-need]'),function(li){if(!NEED[li.getAttribute('data-need')])li.hidden=true});

  /* ============================================================
     MƏHSULLAR — products.js
     ============================================================ */
  var ALL=(window.APEX_PRODUCTS||[]).filter(function(p){return p&&p.id&&p.name});
  var MAIN=ALL.filter(function(p){return p.status!=='soon'&&p.group!=='layihe'&&p.kind!=='case'});
  var LAY=ALL.filter(function(p){return p.group==='layihe'||p.kind==='case'});
  var PLAY={topdan:'https://play.google.com/store/apps/details?id=az.apexsoft.mobilerp',tendir:'https://play.google.com/store/apps/details?id=az.apexsoft.tendir'};
  var DEMOS={};
  function pad2(n){return (n<10?'0':'')+n}
  function hasDemo(p){return !!(p.demo&&p.demo.url)}
  function rgba(hex,a){var m=/^#?([0-9a-f]{6})$/i.exec(hex||'');if(!m)return '';var n=parseInt(m[1],16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'}

  function lum(hex){var m=/#([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/i.exec(hex||'');if(!m)return 1;var h=m[1];if(h.length===3)h=h.replace(/(.)/g,'$1$1');var n=parseInt(h,16);return (.2126*(n>>16)+.7152*(n>>8&255)+.0722*(n&255))/255}
  function shotFig(p,i,cls){
    var src=p.shots[i],top=p.shotTop&&p.shotTop[i],sz=p.shotSize||[440,782],f=el('figure',cls),sc=el('div',top?'ph-scr':'ph-scr nb'),im=el('img');
    if(top){sc.style.setProperty('--sb',top);var sb=el('div','ph-sb'+(lum(top)<.5?' dk':''));sb.setAttribute('aria-hidden','true');sb.appendChild(el('span',null,'09:41'));sb.appendChild(el('i'));sc.appendChild(sb)}
    im.src=src;im.alt=i===0?p.name+' — ekran':'';im.loading='lazy';im.decoding='async';im.width=sz[0];im.height=sz[1];im.style.aspectRatio=sz[0]+'/'+sz[1];
    sc.appendChild(im);sc.appendChild(el('i','ph-isl'));f.appendChild(sc);return f;
  }
  function phonesVis(p){
    var w=el('div','phones');
    p.shots.slice(0,3).forEach(function(s,i){w.appendChild(shotFig(p,i,'ph p'+i))});
    return w;
  }
  function mockVis(p){
    var w=el('div','mx'),s=p.screen||{},ph=p.phone||{};
    if(p.colors){w.style.setProperty('--pp',p.colors.primary);w.style.setProperty('--pd',p.colors.dark)}
    var win=el('div','win');win.setAttribute('aria-hidden','true');
    var bar=el('div','win-bar');bar.appendChild(el('i'));bar.appendChild(el('i'));bar.appendChild(el('i'));bar.appendChild(el('b',null,s.title||p.name));win.appendChild(bar);
    var bd=el('div','win-body'),mn=el('div','win-menu');
    (s.menu||[]).forEach(function(m,i){mn.appendChild(el('span',i===0?'on':null,m))});
    var mm=el('div','win-main');mm.appendChild(el('h4',null,s.heading||''));
    if(s.kpi&&s.kpi.length){var kp=el('div','win-kpi');s.kpi.forEach(function(k){var c=el('div');c.appendChild(el('small',null,k[0]));c.appendChild(el('b',null,k[1]));kp.appendChild(c)});mm.appendChild(kp)}
    (s.rows||[]).forEach(function(r){var row=el('div','win-row');r.forEach(function(c,i){row.appendChild(el('span',i===2?'st':null,c))});mm.appendChild(row)});
    bd.appendChild(mn);bd.appendChild(mm);win.appendChild(bd);
    /* noutbuk: qapaq (çərçivə + kamera) içində ekran, altında klaviatura hissəsi */
    var lap=el('div','lap'),lid=el('div','lap-lid');lap.setAttribute('aria-hidden','true');lid.appendChild(win);lap.appendChild(lid);lap.appendChild(el('div','lap-base'));w.appendChild(lap);
    var pm=el('div','pm'),sc=el('div','pm-s');pm.setAttribute('aria-hidden','true');
    var hh=el('div','pm-h'),sb=el('div','pm-sb');sb.appendChild(el('span',null,'09:41'));sb.appendChild(el('i'));hh.appendChild(sb);
    hh.appendChild(el('small',null,ph.badge||''));hh.appendChild(el('b',null,ph.title||''));sc.appendChild(hh);
    var bal=el('div','pm-bal');bal.appendChild(el('small',null,ph.balanceLabel||''));bal.appendChild(el('b',null,ph.balance||''));bal.appendChild(el('em',null,ph.note||''));sc.appendChild(bal);
    if(ph.button)sc.appendChild(el('div','pm-btn',ph.button));
    if(ph.listTitle)sc.appendChild(el('div','pm-l',ph.listTitle));
    (ph.rows||[]).forEach(function(r){var x=el('div','pm-r');x.appendChild(el('span',null,r[0]));x.appendChild(el('b',null,r[1]));sc.appendChild(x)});
    if(ph.nav&&ph.nav.length){var nv=el('div','pm-nav'),ic=ph.navIcons||[];nv.style.setProperty('--n',ph.nav.length);ph.nav.forEach(function(t,i){var c=(ic[i]?'ic-'+ic[i]:'')+(i===ph.navOn?' on':'');nv.appendChild(el('span',c.replace(/^ /,'')||null,t))});sc.appendChild(nv);sc.className+=' nv'}
    pm.appendChild(sc);w.appendChild(pm);
    return w;
  }
  function btnA(cls,html,href,blank){var a=el('a','btn '+cls);a.innerHTML=html;a.href=href;if(blank){a.target='_blank';a.rel='noopener'}return a}

  var prods=$('prods');
  if(prods&&MAIN.length){
    MAIN.forEach(function(p,i){
      var ar=el('article','prod');ar.id=p.id;ar.setAttribute('aria-labelledby','pt-'+p.id);
      var tx=el('div','prod-tx');
      var n=el('p','prod-n',pad2(i+1));if(p.status==='new')n.appendChild(el('i',null,'Yeni'));tx.appendChild(n);
      var h=el('h3',null,p.name);h.id='pt-'+p.id;tx.appendChild(h);
      if(p.title&&p.title.length)tx.appendChild(el('p','prod-sub',p.title.join(' ')));
      tx.appendChild(el('p','prod-lead',p.lead||p.short||''));
      if(p.flow&&p.flow.length){var fl=el('ol','prod-flow');fl.setAttribute('aria-label','İş axını');p.flow.forEach(function(s){var li=el('li',null,s[0]);li.title=s[1]||'';fl.appendChild(li)});tx.appendChild(fl)}
      if(p.parts&&p.parts.length){var ul=el('ul','prod-parts');p.parts.forEach(function(x){var li=el('li');li.appendChild(el('b',null,x[0]));li.appendChild(el('span',null,x[1]||''));ul.appendChild(li)});tx.appendChild(ul)}
      var meta=el('div','prod-meta');
      var pr=el('p','prod-price','Qiymət: ');pr.appendChild(el('b',null,'razılaşma yolu ilə'));meta.appendChild(pr);
      if(p.tags&&p.tags.length)meta.appendChild(el('p','prod-tags',p.tags.join(' · ')));
      tx.appendChild(meta);
      var act=el('div','prod-act');
      if(WA){var wa=btnA('btn-gold',svg('i-wa')+'WhatsApp-da soruşun',waUrl('Salam! '+p.name+' ilə maraqlanıram.'),true);wa.setAttribute('data-wa','Salam! '+p.name+' ilə maraqlanıram.');act.appendChild(wa)}
      if(hasDemo(p)){DEMOS[p.id]=p;var lv=btnA('btn-line',svg('i-play')+'Canlı demo',p.demo.url,true);lv.setAttribute('data-live',p.id);act.appendChild(lv)}
      if(PLAY[p.id])act.appendChild(btnA('btn-line',svg('i-gp')+'Google Play',PLAY[p.id],true));
      tx.appendChild(act);
      var vis=el('div','prod-vis');
      if(p.colors&&p.colors.primary)vis.style.setProperty('--pc',rgba(p.colors.primary,.55));
      vis.appendChild(p.shots&&p.shots.length?phonesVis(p):mockVis(p));
      ar.appendChild(tx);ar.appendChild(vis);
      ar.setAttribute('data-rv','');
      prods.appendChild(ar);
    });
  }
  /* müştəri layihələri — ümumi siyahı (products.js-də group:'layihe') */
  var cases=$('cases');
  if(cases&&LAY.length){
    cases.appendChild(el('h3',null,'Hazırladığımız digər sistemlər'));
    LAY.forEach(function(x){var p=el('p');p.appendChild(el('b',null,x.name+' — '));p.appendChild(D.createTextNode(x.caseNote||(x.title||[]).join(' ')));cases.appendChild(p)});
    cases.hidden=false;cases.setAttribute('data-rv','');
  }

  /* ============================================================
     ƏLAQƏ FORMASI — mesaj WhatsApp-da açılır (sayt heç nə saxlamır)
     ============================================================ */
  var chips=$('chips'),form=$('ctForm');
  if(chips){
    MAIN.map(function(p){return [p.id,p.name]}).concat([['ferdi','Fərdi proqram']]).forEach(function(c,i){
      var l=el('label','chip'),inp=el('input');inp.type='checkbox';inp.name='mehsul';inp.value=c[1];inp.setAttribute('data-id',c[0]);
      l.appendChild(inp);l.appendChild(el('span',null,c[1]));chips.appendChild(l);
    });
  }
  if(form){
    if(!WA)form.hidden=true;
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var pick=[].map.call(form.querySelectorAll('input[name=mehsul]:checked'),function(i){return i.value});
      var nm=$('fName').value.trim(),msg=$('fMsg').value.trim();
      var t='Salam, ApexSoft!'+(nm?' Mənim adım '+nm+'.':'');
      if(pick.length)t+='\nMaraqlandığım: '+pick.join(', ')+'.';
      if(msg)t+='\n'+msg;
      count('sorgu');
      window.open(waUrl(t),'_blank','noopener');
    });
  }
  function pickChip(id){
    if(!chips)return;
    var i=chips.querySelector('input[data-id="'+id+'"]');if(i)i.checked=true;
  }

  wireContacts(D);

  /* ============================================================
     MENYU — yuxarı panel, aktiv bölmə nöqtəsi, tam ekran menyu
     ============================================================ */
  var nav=$('nav'),burger=$('burger'),drawer=$('drawer');
  function onScroll(){nav.classList.toggle('solid',window.scrollY>40)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  function setMenu(open){
    if(open===!drawer.hidden)return;
    burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Menyunu bağla':'Menyunu aç');
    root.classList.toggle('menu-open',open);
    if(open){drawer.hidden=false;requestAnimationFrame(function(){drawer.classList.add('on')});var f=drawer.querySelector('a');if(f)f.focus()}
    else{drawer.classList.remove('on');setTimeout(function(){if(!drawer.classList.contains('on'))drawer.hidden=true},calm?0:350)}
  }
  burger.addEventListener('click',function(){setMenu(drawer.hidden)});
  drawer.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden){setMenu(false);burger.focus()}});

  var links=[].slice.call(D.querySelectorAll('.links a'));
  if('IntersectionObserver' in window){
    var cur=null;
    var so=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting)cur=e.target.id});
      links.forEach(function(a){a.setAttribute('aria-current',String(a.getAttribute('data-sec')===cur))});
    },{rootMargin:'-45% 0px -50% 0px'});
    ['ana','mehsullar','xidmetler','haqqimizda','elaqe'].forEach(function(id){var s=$(id);if(s)so.observe(s)});
    /* görünəndə yavaşca çıxsın */
    var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px',threshold:.08});
    [].forEach.call(D.querySelectorAll('[data-rv]'),function(x){ro.observe(x)});
  }else{
    [].forEach.call(D.querySelectorAll('[data-rv]'),function(x){x.classList.add('in')});
  }

  /* fon şəkli yavaşca yuxarı sürüşür (parallaks) */
  var bgImg=D.querySelector('.hero-bg img'),ticking=false;
  if(bgImg&&!calm){
    window.addEventListener('scroll',function(){
      if(ticking)return;ticking=true;
      requestAnimationFrame(function(){ticking=false;var y=window.scrollY;if(y<innerHeight*1.2)bgImg.style.setProperty('--py',(y*.28).toFixed(1)+'px')});
    },{passive:true});
  }

  /* ============================================================
     CANLI DEMO — böyük ekranda telefon çərçivəsində, kiçikdə yeni vərəqdə
     ============================================================ */
  var dv=$('dv'),dvScreen=$('dvScreen'),dvFrame=null;
  var big=matchMedia('(min-width: 900px) and (min-height: 600px)');
  function openLive(id){
    var p=DEMOS[id];
    if(!p||!dv||typeof dv.showModal!=='function'||!big.matches)return false;
    $('dvT').textContent=p.name;$('dvNew').href=p.demo.url;$('dvNote').textContent=p.demo.note||'Demoda nümunə məlumatlar var — real hesablara qoşulmur.';
    if(dvFrame)dvFrame.remove();
    dvScreen.classList.add('loading');
    var f=el('iframe');f.title=p.name+' — canlı demo';f.src=p.demo.url;f.setAttribute('allow','camera');
    f.addEventListener('load',function(){dvScreen.classList.remove('loading');try{f.contentWindow.addEventListener('keydown',function(e){if(e.key==='Escape')dv.close()},true)}catch(x){}});
    dvScreen.appendChild(f);dvFrame=f;
    dv.showModal();
    return true;
  }
  if(dv){
    dv.addEventListener('close',function(){if(dvFrame){dvFrame.remove();dvFrame=null}});
    dv.addEventListener('click',function(e){if(e.target===dv||e.target.closest('[data-dv-close]'))dv.close()});
  }

  /* ============================================================
     KLİKLƏR — sayğac, demo
     ============================================================ */
  D.addEventListener('click',function(e){
    var a=e.target.closest('a,button');if(!a)return;
    if(a.hasAttribute('data-wa'))count('whatsapp');
    if(a.hasAttribute('data-tel'))count('zeng');
    var lv=a.getAttribute('data-live');
    if(lv){count('demo-'+lv);if(openLive(lv))e.preventDefault()}
  });

  /* ============================================================
     KÖHNƏ LİNKLƏR — #qiymetler, #sual, #ferdi və s.
     ============================================================ */
  var OLD={qiymetler:'mehsullar',uygun:'mehsullar',main:'ana',ustunluk:'haqqimizda',proses:'haqqimizda',layiheler:'xidmetler'};
  function route(){
    var h=decodeURIComponent(location.hash.slice(1));if(!h)return;
    var t=$(OLD[h]||h);if(!t)return;
    if(OLD[h])history.replaceState(null,'','#'+OLD[h]);
    if(t.tagName==='ARTICLE'){pickChip(h)}
    t.scrollIntoView({behavior:'auto'});
  }
  if(location.hash)setTimeout(route,60);
  window.addEventListener('hashchange',function(){var h=location.hash.slice(1);if(OLD[h])route()});
})();
