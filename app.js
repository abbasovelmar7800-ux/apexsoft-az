/* ApexSoft — «Vərəq» dizaynı (sahib 09.12.2026). Kitabxanasız.
   Kartlar products.js-dən (+ Fərdi proqram, Haqqımızda, Əlaqə), əlaqə nömrələri config.js-dən.
   Qiymət HAMISINDA eynidir: «razılaşma yolu ilə» (sahib: «yazırsansa hamısına yaz, yazmırsansa heç birinə»). */
(function(){
  'use strict';
  var D=document,body=D.body,root=D.documentElement;
  var calmMq=matchMedia('(prefers-reduced-motion: reduce)'),calm=calmMq.matches;
  function $(id){return D.getElementById(id)}
  function el(tag,cls,text){var e=D.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
  function svg(id,cls){return '<svg'+(cls?' class="'+cls+'"':'')+' aria-hidden="true"><use href="#'+id+'"/></svg>'}
  function cap(s){s=String(s||'');return s.charAt(0).toLocaleUpperCase('az')+s.slice(1)}
  function mod(i,n){return ((i%n)+n)%n}
  /* Google şrifti ilk çəkilişi gözlətməsin (index.html-də media="print") */
  var fc0=$('fontCss');if(fc0)fc0.media='all';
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
  var EMAIL=String(SITE.email||'').trim();
  var WA=String(SITE.whatsapp||'').replace(/\D/g,'');
  var PHONE=String(SITE.phone||'').trim(),TEL=PHONE.replace(/[^\d+]/g,'');
  var IG=String(SITE.instagram||'').replace(/^@/,''),TT=String(SITE.tiktok||'').replace(/^@/,'');
  function waUrl(text){return 'https://wa.me/'+WA+(text?'?text='+encodeURIComponent(text):'')}
  [].forEach.call(D.querySelectorAll('[data-wa]'),function(a){if(WA)a.href=waUrl(a.getAttribute('data-wa'));else a.hidden=true});

  /* ============================================================
     ARXA FON VİDEOSU — mənbələr yalnız burada qoşulur (index.html-də data-src).
     «Hərəkəti azalt» və ya Save-Data açıqdırsa heç nə yüklənmir, poster qalır.
     Vərəq dəyişəndə video bir anlıq sürətlənir (kick) və yana sürüşür (paralaks).
     ============================================================ */
  var bg=$('bg'),bgV=$('bgVideo'),vOn=false;
  (function(){
    if(!bgV||!bgV.play)return;
    var cn=navigator.connection||{};
    if(calm||cn.saveData){bgV.removeAttribute('autoplay');return}
    [].slice.call(bgV.querySelectorAll('source[data-src]')).forEach(function(s){
      if(matchMedia(s.getAttribute('data-media')||'all').matches)s.src=s.getAttribute('data-src');else bgV.removeChild(s)});
    bgV.muted=true;bgV.load();vOn=true;vPlay();
    if(calmMq.addEventListener)calmMq.addEventListener('change',function(e){calm=e.matches;if(calm)bgV.pause();else vPlay()});
  })();
  function vPlay(){if(!vOn||calm||D.hidden)return;var p=bgV.play();if(p&&p.catch)p.catch(function(){})}
  D.addEventListener('visibilitychange',function(){if(!vOn)return;if(D.hidden)bgV.pause();else vPlay()});
  var kickT=0;
  function videoKick(){
    if(!vOn||calm||bgV.paused)return;
    try{bgV.playbackRate=1.9}catch(e){}
    clearTimeout(kickT);kickT=setTimeout(function(){try{bgV.playbackRate=1}catch(e){}},700);
  }

  /* ============================================================
     MƏLUMAT
     ============================================================ */
  var PRODUCTS=(window.APEX_PRODUCTS||[]).filter(function(p){return p&&p.name});
  function isLay(p){return p.group==='layihe'||p.kind==='case'}
  var MAIN=PRODUCTS.filter(function(p){return p.status!=='soon'&&!isLay(p)});
  var LAY=PRODUCTS.filter(function(p){return p.status!=='soon'&&isLay(p)});
  MAIN.concat(LAY).forEach(function(p,k){p._id=String(p.id||'').replace(/[^\w-]/g,'')||('mehsul-'+k)});

  var PRICE='razılaşma yolu ilə';
  var PRICE_NOTE='Biznesinizin ölçüsünə — filial və cihaz sayına görə hesablanır. Yazın, sizə uyğun təklif hazırlayaq.';
  /* Google Play səhifələri (curl -sI -L ilə 200 yoxlanılıb) və məxfilik siyasətləri */
  var PLAY={topdan:'https://play.google.com/store/apps/details?id=az.apexsoft.mobilerp',tendir:'https://play.google.com/store/apps/details?id=az.apexsoft.tendir'};
  var PRIV={topdan:'/mobil-erp/mexfilik/',tendir:'/tendir/mexfilik/',apexsupply:'/apexsupply/mexfilik/'};

  var LINE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICONS={
    star:LINE+'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>',
    store:LINE+'<path d="M3 9l1.2-4.5A1.5 1.5 0 0 1 5.65 3h12.7a1.5 1.5 0 0 1 1.45 1.5L21 9"/><path d="M3 9h18v1.5a2.6 2.6 0 0 1-5.2 0A2.6 2.6 0 0 1 12 10.5a2.6 2.6 0 0 1-5.8 0A2.6 2.6 0 0 1 3 10.5V9z"/><path d="M5 13.5V21h14v-7.5"/><path d="M9.5 21v-5h5v5"/></svg>',
    bread:LINE+'<path d="M3.5 13c0-4 3.8-7 8.5-7s8.5 3 8.5 7c0 2.4-1.9 4-4.2 4H7.7C5.4 17 3.5 15.4 3.5 13z"/><path d="M8 10.6c.5-.9 1.3-1.5 2.3-1.9M7.5 17v3M12 17v3M16.5 17v3"/></svg>',
    chart:LINE+'<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/></svg>',
    cart:LINE+'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.5L22 8H6.2"/></svg>',
    card:LINE+'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/></svg>',
    phone:LINE+'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    box:LINE+'<path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
    barcode:LINE+'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10 8v8M13 8v8M17 8v8"/></svg>',
    clipboard:LINE+'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6"/></svg>',
    code:LINE+'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>',
    web:LINE+'<rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="M3 9h18M8 22h8M12 18v4"/></svg>',
    link:LINE+'<path d="M9 7H6a4 4 0 0 0 0 8h3M15 7h3a4 4 0 0 1 0 8h-3M8 11h8"/></svg>',
    bolt:LINE+'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
    head:LINE+'<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="4.5" height="7" rx="2"/><rect x="17" y="13" width="4.5" height="7" rx="2"/></svg>',
    wifi:LINE+'<path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1.2"/><path d="M3 3l18 18"/></svg>',
    info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };
  function picon(p){return ICONS[p.icon]||ICONS.box}

  /* rəng: hex qarışdırma (kartın tünd hissəsi və fon işığı üçün) */
  function rgb(h){h=String(h||'').replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var n=parseInt(h,16);return isNaN(n)?[46,61,96]:[n>>16&255,n>>8&255,n&255]}
  function mix(a,b,t){var x=rgb(a),y=rgb(b);return '#'+[0,1,2].map(function(k){var v=Math.round(x[k]+(y[k]-x[k])*t);return (v<16?'0':'')+v.toString(16)}).join('')}

  /* «Android», «Windows» kimi adlar ingiliscə qalsın */
  var EN=/^(Android|Windows|iOS|Excel|PDF)$/;
  function tagsText(t){return (t||[]).slice(0,3).join(' · ')}

  /* ---------- kartların siyahısı: məhsullar + Fərdi proqram + Haqqımızda + Əlaqə ---------- */
  var ITEMS=MAIN.map(function(p){
    var c=(p.colors&&p.colors.primary)||'#2E3D60',d=p.colors&&p.colors.dark;
    if(!d||d.toLowerCase()===c.toLowerCase())d=mix(c,'#000000',.55);
    var lead=String(p.lead||''),fm=lead.match(/^[\s\S]*?\.(?=\s|$)/),first=fm?fm[0]:lead;
    return {id:p._id,kind:'prod',p:p,name:p.name,sub:(p.title&&p.title[0])||'',short:p.short||first,meta:tagsText(p.tags),
      c:c,cd:d,ac:mix(c,'#ffffff',.25),ic:picon(p)};
  });
  var CUSTOM={_id:'ferdi',name:'Fərdi proqram',chip:'Fərdi proqram'};
  ITEMS.push(
    {id:'ferdi',kind:'custom',name:'Fərdi proqram',sub:'Biznesinizə özəl',
      short:'Mobil tətbiq, veb sayt, idarə paneli və ya 1C inteqrasiyası — ehtiyacınıza uyğun hazırlayırıq.',
      meta:'Android · Veb · 1C 8.3',c:'#5B3FD9',cd:'#170F3A',ac:'#8B74F0',ic:ICONS.code},
    {id:'haqqimizda',kind:'about',name:'Haqqımızda',sub:'ApexSoft MMC — yerli komanda',
      short:'Quraşdırmadan dəstəyə qədər yanınızdayıq: sürətli quraşdırma, yerli dəstək, sadə interfeys.',
      meta:'Sual-cavab · Məxfilik siyasəti',c:'#2E3D60',cd:'#0E1322',ac:'#C6A75E',mark:true},
    {id:'elaqe',kind:'contact',name:'Bizimlə danışın',sub:'Ən tez yol — WhatsApp',
      short:'Demo, qiymət təklifi və ya fərdi layihə üçün bizə yazın və ya zəng edin.',
      meta:[WA?'WhatsApp':'',PHONE?'Zəng':'',IG?'Instagram':'',TT?'TikTok':''].filter(Boolean).join(' · '),c:'#138A4A',cd:'#05261A',ac:'#25D366',wa:true}
  );
  var N=ITEMS.length;
  function idxOf(id){for(var i=0;i<N;i++)if(ITEMS[i].id===id)return i;return -1}
  function itemIcon(it,big){return it.mark?svg('mark','mk'):it.wa?svg('i-wa'):it.ic}

  /* ============================================================
     KARTIN ŞƏKLİ — məhsulun real ekranları, ApexSupply maketi, xidmət kompozisiyaları
     ============================================================ */
  function shot(src,alt){var i=el('img');i.src=src;i.alt=alt||'';i.width=440;i.height=782;i.loading='lazy';i.decoding='async';i.draggable=false;return i}
  function ph(cls,inner){var f=el('div','ph '+cls);f.appendChild(inner);return f}
  function phoneDom(p){
    var f=p.phone||{},m=el('div','pm');
    var top=el('div','pm-top');top.appendChild(el('b',null,f.title||p.name));if(f.badge)top.appendChild(el('span',null,f.badge));m.appendChild(top);
    if(f.balance!=null){var b=el('div','pm-bal');b.appendChild(el('small',null,f.balanceLabel||''));b.appendChild(el('strong',null,f.balance));
      if(f.note)b.appendChild(el('em',null,f.note));m.appendChild(b)}
    if(f.button)m.appendChild(el('div','pm-btn',f.button));
    if(f.rows&&f.rows.length){m.appendChild(el('div','pm-h',f.listTitle||''));
      f.rows.slice(0,3).forEach(function(r){var row=el('div','pm-row'),v=String(r[1]==null?'':r[1]);
        row.appendChild(el('span',null,r[0]));row.appendChild(el('b',/^[−-]/.test(v)?'neg':null,v));m.appendChild(row)})}
    var nv=el('div','pm-nav');(f.nav||['','','','']).forEach(function(t,k){nv.appendChild(el('span',k===(f.navOn==null?2:f.navOn)?'on':null,t||'•'))});m.appendChild(nv);
    return m;
  }
  function winDom(p){
    var s=p.screen||{},w=el('div','win');
    var t=el('div','win-t');t.appendChild(el('i'));t.appendChild(el('span',null,s.title||p.name));w.appendChild(t);
    var b=el('div','win-b'),m=el('div','win-m');
    (s.menu||[]).forEach(function(x,i){m.appendChild(el('span',i?null:'on',x))});b.appendChild(m);
    var ct=el('div','win-c'),h=el('div','win-h');h.appendChild(el('span',null,s.heading||''));h.appendChild(el('small',null,'+ Yeni'));ct.appendChild(h);
    var th=el('div','win-r th');['№','Mağaza','Status','Məbləğ'].forEach(function(x){th.appendChild(el('span',null,x))});ct.appendChild(th);
    (s.rows||[]).forEach(function(r,i){var row=el('div','win-r');row.appendChild(el('span',null,r[0]));row.appendChild(el('span',null,r[1]));
      row.appendChild(el('span','st c'+(i%4),r[2]));row.appendChild(el('b',null,r[3]));ct.appendChild(row)});
    b.appendChild(ct);w.appendChild(b);return w;
  }
  function tag(icon,text,cls){var t=el('span','tg '+cls);t.innerHTML=icon;t.appendChild(D.createTextNode(text));return t}
  function media(it){
    var box,p=it.p;
    if(it.kind==='prod'){
      if(p.screen){box=el('div','mx-sup');box.appendChild(winDom(p));box.appendChild(ph('p0',phoneDom(p)))}
      else if(p.shots&&p.shots.length){
        box=el('div','mx-shots'+(p.shots.length===1?' one':''));
        if(p.shots[1])box.appendChild(ph('p1',shot(p.shots[1],'')));
        if(p.shots[2])box.appendChild(ph('p2',shot(p.shots[2],'')));
        box.appendChild(ph('p0',shot(p.shots[0],p.name+' — proqramın real ekranı')));
      }else{box=el('div','mx-shots one');box.appendChild(ph('p0',phoneDom(p)))}
    }else if(it.kind==='custom'){
      box=el('div','mx-code');var cw=el('div','cw'),dd=el('div','cw-d');dd.innerHTML='<i></i><i></i><i></i>';cw.appendChild(dd);
      for(var k=0;k<6;k++)cw.appendChild(el('span','ln'));box.appendChild(cw);
      box.appendChild(tag(ICONS.phone,'Mobil tətbiq','t0'));box.appendChild(tag(ICONS.web,'Veb sayt və panel','t1'));box.appendChild(tag(ICONS.link,'1C inteqrasiyası','t2'));
    }else if(it.kind==='about'){
      box=el('div','mx-mark');box.innerHTML='<i class="ring r2"></i><i class="ring r1"></i><i class="ring r3"></i>'+svg('mark','mk');
      box.appendChild(tag(ICONS.bolt,'Sürətli quraşdırma','t0'));box.appendChild(tag(ICONS.head,'Yerli dəstək','t1'));
      box.appendChild(tag(ICONS.wifi,'İnternetsiz iş','t2'));box.appendChild(tag(ICONS.phone,'Sadə interfeys','t3'));
    }else{
      box=el('div','mx-wa');var w=el('span','wa-c');w.innerHTML=svg('i-wa');box.appendChild(w);
      if(PHONE)box.appendChild(el('span','wa-n',PHONE));
    }
    box.setAttribute('aria-hidden',it.kind==='prod'&&p.shots&&p.shots.length?'false':'true');
    return box;
  }
  function paint(node,it){node.style.setProperty('--c',it.c);node.style.setProperty('--cd',it.cd)}

  /* ============================================================
     KARTLAR
     ============================================================ */
  var cf=$('cf'),track=$('cfTrack'),cfLive=$('cfLive');
  var cards=ITEMS.map(function(it,i){
    var c=el('article','cc');c.setAttribute('role','group');c.setAttribute('aria-roledescription','slayd');
    c.setAttribute('aria-label',(i+1)+' / '+N+': '+it.name);c.setAttribute('data-i',String(i));
    var inn=el('div','cc-in'),m=el('div','cc-media');paint(m,it);m.appendChild(media(it));
    var ex=el('button','cc-exp');ex.type='button';ex.innerHTML=svg('i-exp')+'<span aria-hidden="true">Ətraflı</span>';ex.setAttribute('aria-label',it.name+' — ətraflı');
    var mo=el('button','cc-more');mo.type='button';mo.innerHTML=svg('i-dots');mo.setAttribute('aria-label','Digər seçimlər');mo.setAttribute('aria-haspopup','menu');mo.setAttribute('aria-expanded','false');
    m.appendChild(ex);m.appendChild(mo);inn.appendChild(m);
    var bd=el('div','cc-body'),hd=el('div','cc-hd');
    hd.appendChild(el('h2',null,it.name));var n=el('span','cc-n',(i+1)+' / '+N);n.setAttribute('aria-hidden','true');hd.appendChild(n);bd.appendChild(hd);
    bd.appendChild(el('p','cc-sub',it.sub));
    var x=el('div','cc-x'),xi=el('div');
    xi.appendChild(el('p','cc-desc',it.short));
    if(it.meta){var mt=el('p','cc-meta');mt.innerHTML=svg(it.kind==='contact'?'i-tel':it.kind==='about'?'i-chk':'i-dev');mt.appendChild(D.createTextNode(it.meta));xi.appendChild(mt)}
    if(it.kind==='prod'||it.kind==='custom'){var pr=el('p','cc-price');pr.innerHTML=svg('i-tag');pr.appendChild(D.createTextNode('Qiymət: '));pr.appendChild(el('b',null,PRICE));xi.appendChild(pr)}
    x.appendChild(xi);bd.appendChild(x);inn.appendChild(bd);c.appendChild(inn);
    track.appendChild(c);return c;
  });

  /* nöqtələr */
  var dots=$('dots'),dotBtns=ITEMS.map(function(it,i){
    var b=el('button');b.type='button';b.setAttribute('aria-label',(i+1)+'. '+it.name);b.addEventListener('click',function(){go(i)});dots.appendChild(b);return b;
  });

  /* menyu (9 nöqtə) */
  var menu=$('menu'),menuBtn=$('menuBtn'),menuGrid=$('menuGrid'),menuLinks=ITEMS.map(function(it,i){
    var a=el('a');a.href='#'+it.id;var ic=el('span','mg-ic'+(it.mark?' mk':''));ic.style.setProperty('--c',it.c);ic.innerHTML=itemIcon(it);a.appendChild(ic);
    var t=el('span');t.appendChild(el('b',null,it.name));t.appendChild(el('small',null,it.sub));a.appendChild(t);
    a.addEventListener('click',function(e){e.preventDefault();setMenu(false);go(i)});menuGrid.appendChild(a);return a;
  });
  function socLinks(host,cls,tips){
    function add(href,icon,label,ext,extra){var a=el('a',cls);a.href=href;a.innerHTML=svg(icon);a.setAttribute('aria-label',label);if(tips)a.setAttribute('data-tip',label);
      if(ext){a.target='_blank';a.rel='noopener'}if(extra)a.classList.add(extra);host.appendChild(a)}
    if(WA)add(waUrl('Salam, ApexSoft!'),'i-wa','WhatsApp',true,'ib-wa');
    if(TEL)add('tel:'+TEL,'i-tel','Zəng: '+PHONE,false);
    if(IG)add('https://instagram.com/'+IG,'i-ig','Instagram',true);
    if(TT)add('https://tiktok.com/@'+TT,'i-tt','TikTok',true);
  }
  socLinks($('menuSoc'),'ib',false);socLinks($('rail'),'ib',true);
  function setMenu(o){if(!menu)return;menu.hidden=!o;menuBtn.setAttribute('aria-expanded',String(o))}
  menuBtn.addEventListener('click',function(e){var o=menu.hidden;setMenu(o);if(o&&e.detail===0){var f=menu.querySelector('a');if(f)f.focus()}});

  /* ============================================================
     KARUSEL — 3D yerləşmə (sonsuz dövrə: sonuncudan sonra birinciyə)
     ============================================================ */
  var start=idxOf('topdan');if(start<0)start=0;
  var cur=start,pos=start;
  function wrapO(o){o=mod(o,N);if(o>N/2)o-=N;return o}
  function narrow(){return innerWidth<600}
  function K(){return narrow()?[.74,.3]:[.76,.34]}
  function layout(){
    var W=cards[0].offsetWidth||300,k=K(),nr=narrow(),full=nr?1:2;
    cards.forEach(function(c,i){
      var o=wrapO(i-pos),a=Math.abs(o),s=o<0?-1:1;
      var x=s*(a<=1?a*k[0]:k[0]+(a-1)*k[1])*W;
      var sc=a<=1?1-.2*a:Math.max(.5,.8-.1*(a-1));
      var z=-a*110,ry=calm?0:Math.max(-2,Math.min(2,o))*9;
      var op=a<=full?1:Math.max(0,1-(a-full)/.5);
      c.style.transform='perspective(1400px) translate3d('+x.toFixed(1)+'px,0,'+z.toFixed(1)+'px) rotateY('+ry.toFixed(2)+'deg) scale('+sc.toFixed(3)+')';
      c.style.opacity=op.toFixed(3);
      c.style.zIndex=String(100-Math.round(a*10));
      c.style.pointerEvents=op<.1?'none':'';
      c.style.setProperty('--dk',Math.min(.55,a*.26).toFixed(3));
    });
  }

  /* aktiv kart dəyişəndə: rəng, alt panel, ünvan sətri, nöqtələr, video */
  var dockTh=$('dockTh'),dockName=$('dockName'),dockSub=$('dockSub'),dockPrice=$('dockPrice'),dockWa=$('dockWa'),addrName=$('addrName');
  function waText(it){return it.kind==='prod'||it.kind==='custom'?'Salam! '+it.name+' ilə maraqlanıram.':'Salam, ApexSoft!'}
  function sync(announce){
    var it=ITEMS[cur];
    cards.forEach(function(c,i){var on=i===cur;c.classList.toggle('on',on);c.setAttribute('aria-hidden',on?'false':'true');
      [].forEach.call(c.querySelectorAll('button,a'),function(b){b.tabIndex=on?0:-1})});
    dotBtns.forEach(function(b,i){if(i===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
    menuLinks.forEach(function(a,i){if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    root.style.setProperty('--ac',it.ac);
    dockTh.style.setProperty('--c',it.c);dockTh.innerHTML=itemIcon(it);
    dockName.textContent=it.name;dockSub.textContent=it.sub;
    dockPrice.textContent=it.kind==='prod'||it.kind==='custom'?'Qiymət: '+PRICE:'';
    if(WA)dockWa.href=waUrl(waText(it));
    $('dockMain').setAttribute('aria-label',it.name+' — ətraflı');
    addrName.textContent=it.name;
    if(bg)bg.style.setProperty('--px',(Math.sin(cur/N*2*Math.PI)*-2.6).toFixed(2)+'%');
    if(announce)cfLive.textContent=(cur+1)+' / '+N+': '+it.name;
  }
  function go(i,quiet){
    i=mod(i,N);if(i===cur&&pos===cur){return}
    /* ən qısa yolla: pos-u i-yə ən yaxın dövrəyə gətir (wrapO işini görür) */
    cur=i;pos=i;closePop();layout();sync(!quiet);videoKick();
  }
  function step(d){go(cur+d)}

  /* ilk açılış: kartlar dərinlikdən bir-bir gəlir */
  (function intro(){
    if(calm){layout();sync(false);return}
    cf.classList.add('drag');
    cards.forEach(function(c,i){var o=wrapO(i-pos);c.style.transform='perspective(1400px) translate3d('+(o*40)+'px,60px,-700px) scale(.7)';c.style.opacity='0'});
    void cf.offsetWidth;cf.classList.remove('drag');
    cards.forEach(function(c,i){c.style.transitionDelay=(Math.abs(wrapO(i-pos))*90+60)+'ms'});
    layout();sync(false);
    setTimeout(function(){cards.forEach(function(c){c.style.transitionDelay=''})},1300);
  })();

  var rzT=0;
  addEventListener('resize',function(){if(rzT)return;rzT=requestAnimationFrame(function(){rzT=0;cf.classList.add('drag');layout();void cf.offsetWidth;cf.classList.remove('drag')})});

  /* ---------- sürüşdürmə: barmaq və siçan ---------- */
  var dr=null,justDragged=false;
  cf.addEventListener('pointerdown',function(e){
    if(e.button!==0||(e.pointerType==='mouse'&&e.target.closest('button,a')))return;
    dr={id:e.pointerId,x:e.clientX,y:e.clientY,p:pos,on:false,t:performance.now(),lx:e.clientX,lt:performance.now(),v:0};
  });
  cf.addEventListener('pointermove',function(e){
    if(!dr||e.pointerId!==dr.id)return;
    var dx=e.clientX-dr.x,dy=e.clientY-dr.y;
    if(!dr.on){
      if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.2){dr.on=true;cf.classList.add('drag','grab');try{cf.setPointerCapture(dr.id)}catch(er){}closePop()}
      else if(Math.abs(dy)>12){dr=null;return}
      else return;
    }
    var now=performance.now();dr.v=(e.clientX-dr.lx)/Math.max(1,now-dr.lt);dr.lx=e.clientX;dr.lt=now;
    var W=cards[0].offsetWidth||300;
    pos=dr.p-dx/(W*K()[0]*.93);layout();
  });
  function endDrag(e){
    if(!dr||(e&&e.pointerId!==dr.id))return;
    var d=dr;dr=null;if(!d.on)return;
    cf.classList.remove('drag','grab');justDragged=true;setTimeout(function(){justDragged=false},60);
    var moved=d.p-pos,target=Math.round(pos);
    /* qısa, sürətli «flick» da bir vərəq çevirsin */
    if(target===d.p&&(Math.abs(d.v)>.35||Math.abs(moved)>.18))target=d.p+(moved>0?1:-1);
    var t=mod(target,N);
    if(t===cur){pos=cur;layout()}else{cur=t;pos=t;closePop();layout();sync(true);videoKick()}
  }
  cf.addEventListener('pointerup',endDrag);
  cf.addEventListener('pointercancel',endDrag);
  cf.addEventListener('lostpointercapture',function(e){if(dr&&dr.on)endDrag(e)});
  cf.addEventListener('dragstart',function(e){e.preventDefault()});

  /* ---------- siçan çarxı / touchpad: bir hərəkət — bir vərəq ---------- */
  var wAcc=0,wLock=0,wLast=0;
  addEventListener('wheel',function(e){
    if(sheet.open||(dv&&dv.open)||!menu.hidden)return;
    if(e.target.closest&&e.target.closest('.menu,.pop'))return;
    var now=performance.now(),gap=now-wLast;wLast=now;
    if(now<wLock){if(gap<50)wLock=Math.max(wLock,now+90);return}
    if(gap>250)wAcc=0;
    var scroller=body.scrollHeight>innerHeight+4; /* alçaq ekranda səhifə özü sürüşür — yalnız üfüqi çarx */
    var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:(scroller?0:e.deltaY);
    if(e.deltaMode===1)d*=32;
    wAcc+=d;
    if(Math.abs(wAcc)>=40){step(wAcc>0?1:-1);wAcc=0;wLock=now+380}
  },{passive:true});

  /* ---------- kliklər kartlarda ---------- */
  track.addEventListener('click',function(e){
    if(justDragged){e.preventDefault();return}
    var c=e.target.closest('.cc');if(!c)return;
    var i=+c.getAttribute('data-i');
    if(e.target.closest('.cc-more')){togglePop(i,e.target.closest('.cc-more'));return}
    if(i!==cur){go(i);return}
    openSheet(i,c);
  });
  [].forEach.call(D.querySelectorAll('[data-step]'),function(b){b.addEventListener('click',function(){step(+b.getAttribute('data-step'))})});
  $('dockMain').addEventListener('click',function(){openSheet(cur,cards[cur])});

  /* ---------- klaviatura ---------- */
  D.addEventListener('keydown',function(e){
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;
    var t=e.target,typing=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if(e.key==='Escape'){if(!pop.hidden){closePop(true);return}if(!menu.hidden){setMenu(false);menuBtn.focus();return}}
    if(typing||(dv&&dv.open))return;
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    var d=e.key==='ArrowRight'?1:-1;
    if(sheet.open){e.preventDefault();sheetStep(d);return}
    if(!menu.hidden||!pop.hidden)return;
    e.preventDefault();step(d);
  });

  /* ---------- paylaş ---------- */
  var toastEl=$('toast'),toastT=0;
  function toast(t){toastEl.textContent=t;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){toastEl.hidden=true},2200)}
  function linkOf(it){return location.origin+location.pathname+'#'+it.id}
  function share(it){
    var url=linkOf(it),title=it.name+' — ApexSoft';
    if(navigator.share){navigator.share({title:title,url:url}).catch(function(){});return}
    function ok(){toast('Link kopyalandı')}
    function old(){var ta=el('textarea','sr');ta.value=url;body.appendChild(ta);ta.select();try{D.execCommand('copy');ok()}catch(er){toast(url)}ta.remove()}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(ok,old);else old();
  }
  $('shareBtn').addEventListener('click',function(){share(ITEMS[cur])});

  /* ============================================================
     «⋯» MENYUSU
     ============================================================ */
  var pop=$('pop'),popBtn=null;
  function popItem(icon,label,fn,href,ext){
    var a=el(href?'a':'button');if(href){a.href=href;if(ext){a.target='_blank';a.rel='noopener'}}else a.type='button';
    a.setAttribute('role','menuitem');a.innerHTML=icon;a.appendChild(D.createTextNode(label));
    a.addEventListener('click',function(e){if(fn){var r=fn(e);if(r!==true)e.preventDefault()}closePop()});pop.appendChild(a);
  }
  function togglePop(i,btn){
    if(!pop.hidden&&popBtn===btn){closePop(true);return}
    closePop();var it=ITEMS[i],p=it.p;pop.textContent='';
    popItem(svg('i-exp'),'Ətraflı',function(){openSheet(i,cards[i])});
    if(WA)popItem(svg('i-wa'),'WhatsApp-da soruşun',function(){count('whatsapp');return true},waUrl(waText(it)),true);
    if(p&&hasDemo(p))popItem(svg('i-play'),'Canlı demo',function(){if(openLive(p._id))return;count('demo-'+p._id);return true},p.demo.url,true);
    if(TEL)popItem(svg('i-tel'),'Zəng edin',function(){count('zeng');return true},'tel:'+TEL);
    popItem(svg('i-share'),'Linki paylaş',function(){share(it)});
    pop.hidden=false;popBtn=btn;btn.setAttribute('aria-expanded','true');
    var r=btn.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
    var left=Math.max(8,Math.min(r.right-w,innerWidth-w-8)),top=r.bottom+8;
    if(top+h>innerHeight-8)top=Math.max(8,r.top-h-8);
    pop.style.left=left+'px';pop.style.top=top+'px';
    var f=pop.querySelector('a,button');if(f)f.focus({preventScroll:true});
  }
  function closePop(back){if(pop.hidden)return;pop.hidden=true;if(popBtn){popBtn.setAttribute('aria-expanded','false');if(back)popBtn.focus()}popBtn=null}
  pop.addEventListener('keydown',function(e){
    if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();
    var its=[].slice.call(pop.querySelectorAll('a,button')),k=its.indexOf(D.activeElement);
    its[mod(k+(e.key==='ArrowDown'?1:-1),its.length)].focus();
  });

  /* ============================================================
     SORĞU FORMASI — WhatsApp-ı hazır mətnlə açır (və ya e-poçtu)
     ============================================================ */
  var formN=0;
  function field(fid,label,kind,ac,req,ph){
    var w=el('div','fld'),lb=el('label',null,label),inp=el(kind==='area'?'textarea':'input');
    lb.htmlFor=fid;inp.id=fid;inp.name=fid.replace(/^f\d+-/,'');
    if(kind!=='area')inp.type=kind;
    if(kind==='tel')inp.inputMode='tel';
    if(ac)inp.autocomplete=ac;
    if(req)inp.required=true;
    if(ph)inp.placeholder=ph;
    var m=el('span','msg');m.id=fid+'-m';inp.setAttribute('aria-describedby',m.id);
    w.appendChild(lb);w.appendChild(inp);w.appendChild(m);return w;
  }
  function buildForm(){
    var pre='f'+(++formN)+'-',f=el('form','form');f.noValidate=true;
    var row=el('div','f2');
    row.appendChild(field(pre+'ad','Adınız *','text','name',true,'Adınız'));
    row.appendChild(field(pre+'tel','Telefon *','tel','tel',true,'+994 50 000 00 00'));
    f.appendChild(row);
    f.appendChild(field(pre+'sirket','Şirkət','text','organization',false,'Şirkətin adı (istəyə görə)'));
    var fs=el('fieldset','fs'),cr=el('div','chips');fs.appendChild(el('legend',null,'Nə ilə maraqlanırsınız?'));
    function chip(p){
      var lb=el('label','chip-o'),cb=el('input');cb.type='checkbox';cb.name='mehsul';cb.value=p.chip||p.name;cb.setAttribute('data-pid',p._id);
      cb.addEventListener('change',function(){lb.classList.toggle('on',cb.checked)});
      lb.appendChild(cb);lb.appendChild(el('span',null,p.chip||p.name));cr.appendChild(lb);return cb;
    }
    MAIN.concat([CUSTOM]).forEach(chip);
    fs.appendChild(cr);f.appendChild(fs);
    f.appendChild(field(pre+'mesaj','Mesaj','area',null,false,'Biznesiniz və ehtiyacınız haqqında bir neçə söz…'));
    var act=el('div','f-actions');
    if(WA){var bw=el('button','btn btn-wa');bw.type='submit';bw.value='wa';bw.innerHTML=svg('i-wa')+'WhatsApp-la göndər';act.appendChild(bw)}
    if(EMAIL){var bm=el('button',WA?'btn btn-g':'btn');bm.type='submit';bm.value='mail';bm.innerHTML='E-poçtla göndər'+svg('i-arr');act.appendChild(bm)}
    f.appendChild(act);
    f.appendChild(el('p','f-note',WA?'Düymə WhatsApp-ı hazır mətnlə açır — yalnız «Göndər»i basın.'
      :EMAIL?'Düymə e-poçt proqramınızı hazır mətnlə açır — yalnız «Göndər»i basın.'
      :PHONE?'Bizə zəng edin: '+PHONE:''));
    var done=el('div','f-done');done.hidden=true;done.setAttribute('role','status');f.appendChild(done);
    function val(k){var x=f.elements[k];return x?String(x.value).trim():''}
    function setErr(k,msg){var x=f.elements[k];if(!x)return;var w=x.parentNode;
      w.classList.toggle('err',!!msg);x.setAttribute('aria-invalid',msg?'true':'false');w.querySelector('.msg').textContent=msg}
    f.addEventListener('input',function(e){var w=e.target.closest('.fld');if(w&&w.classList.contains('err'))setErr(e.target.name,'')});
    var via=WA?'wa':'mail';
    f.addEventListener('click',function(e){var b=e.target.closest('button[type=submit]');if(b)via=b.value});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(e.submitter&&e.submitter.value)via=e.submitter.value;
      var name=val('ad'),tel=val('tel'),co=val('sirket'),msg=val('mesaj');
      var eName=name.length<2?'Adınızı yazın':'',eTel=tel.replace(/\D/g,'').length<7?'Telefon nömrənizi yazın':'';
      setErr('ad',eName);setErr('tel',eTel);
      if(eName||eTel){f.elements[eName?'ad':'tel'].focus();return}
      var prods=[].map.call(f.querySelectorAll('input[name=mehsul]:checked'),function(c){return c.value});
      var lines=['Salam, ApexSoft!','','Ad: '+name,'Telefon: '+tel];
      if(co)lines.push('Şirkət: '+co);
      if(prods.length)lines.push('Maraqlanıram: '+prods.join(', '));
      if(msg)lines.push('','Mesaj:',msg);
      var text=lines.join('\r\n');
      if(WA&&(via==='wa'||!EMAIL)){via='wa';window.open(waUrl(text),'_blank','noopener')}
      else if(!EMAIL)return;
      else{via='mail';location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Sorğu'+(prods.length?': '+prods.join(', '):'')+' — '+name)+'&body='+encodeURIComponent(text)}
      count('sorgu');
      done.textContent='';done.innerHTML=svg('i-chk');
      var d=el('div');
      d.appendChild(el('b',null,via==='wa'?'WhatsApp açıldı':'E-poçt proqramınız açıldı'));
      d.appendChild(el('p',null,via==='wa'?'Mətn hazırdır — WhatsApp-da göndərin.':'Mətn hazırdır — «Göndər»i basın. Açılmadısa, bizə birbaşa yazın: '+EMAIL));
      done.appendChild(d);done.hidden=false;
    });
    return {node:f,
      select:function(id){[].forEach.call(f.querySelectorAll('input[name=mehsul]'),function(c){if(c.getAttribute('data-pid')===id&&!c.checked){c.checked=true;c.parentNode.classList.add('on')}})},
      fresh:function(){done.hidden=true}};
  }
  var form=null;

  /* ============================================================
     ƏTRAFLI PƏNCƏRƏ — kartın içindən böyüyüb açılır
     ============================================================ */
  var sheet=$('sheet'),shIn=$('shIn'),shMedia=$('shMedia'),shBody=$('shBody'),shCount=$('shCount'),shScroll=$('shScroll');
  var shIdx=-1,lastFocus=null,baseTitle=D.title;
  function h(cls,t){return el('p',cls,t)}
  function list(rows,cls){var ul=el('ul','sh-list'+(cls?' '+cls:''));rows.forEach(function(r){var li=el('li');if(r[2])li.appendChild(el('span','n',r[2]));li.appendChild(el('b',null,r[0]));if(r[1])li.appendChild(el('span',null,r[1]));ul.appendChild(li)});return ul}
  function btn(cls,html,href,ext){var a=el(href?'a':'button','btn '+(cls||''));if(href){a.href=href;if(ext){a.target='_blank';a.rel='noopener'}}else a.type='button';a.innerHTML=html;return a}
  function priceBox(note){
    var b=el('div','sh-price');b.innerHTML=svg('i-tag');var t=el('div');t.appendChild(el('small',null,'Qiymət'));t.appendChild(el('b',null,cap(PRICE)));t.appendChild(el('p',null,note||PRICE_NOTE));b.appendChild(t);return b;
  }
  function acts(){return el('div','sh-act')}
  function waAct(text,label){return btn('btn-wa',svg('i-wa')+(label||'WhatsApp-da soruşun'),waUrl(text),true)}
  function telAct(){return btn('btn-g',svg('i-tel')+'Zəng edin','tel:'+TEL)}
  var STEPS=[['Tanışlıq','Biznesinizi dinləyirik: nə lazımdır, necə işləyirsiniz.','01'],['Quraşdırma','Proqramı qurub işinizə uyğun sazlayırıq.','02'],
    ['Təlim','İşçilərinizə özümüz göstəririk, suallarını cavablandırırıq.','03'],['Dəstək','Telefonla və yerində, öz dilinizdə yanınızdayıq.','04']];
  var FAQ=[
    ['Almadan əvvəl sınaya bilərəm?','Bəli. Apex Mobil ERP, Apex Təndir ERP və AP Terminal-ın canlı demosu saytdadır — kartı açıb «Canlı demo»nu basın və nümunə məlumatlarla dərhal sınayın. Heç nə yükləmək lazım deyil. ApexSupply-ı görmək üçün WhatsApp-da yazın.'],
    ['Qiymət neçəyədir?','Bütün proqramlarımızın qiyməti razılaşma yolu ilə müəyyən olunur — biznesinizin ölçüsündən, filial və cihaz sayından asılıdır. WhatsApp-da yazın, sizə uyğun təklif hazırlayaq.'],
    ['Quraşdırma nə qədər vaxt aparır?','Adətən bir gün. Proqramı quraşdırıb işinizə uyğun sazlayırıq, işçilərinizə göstəririk.'],
    ['İnternet olmayanda işləyir?','Apex Mobil ERP və Apex Təndir ERP internetsiz işləyir. ApexSupply onlayn işləyir — qalıq, borc və kassa ofis və ekspeditorlar üçün eyni anda yenilənir. AP Terminal Wi-Fi olmayanda sənədi növbədə saxlayır.'],
    ['Hansı cihazlarda işləyir?','Apex Mobil ERP və AP Terminal Android telefonda işləyir. Apex Təndir ERP telefonda və planşetdə işləyir. ApexSupply-da ofis Windows proqramında, ekspeditor isə Android telefonda işləyir. Ayrıca bahalı barkod terminalı (TSD) almaq lazım deyil.'],
    ['Proqramlarınız onlayn kassanı (NKA) və ya e-qaiməni əvəz edirmi?','Xeyr. Proqramlarımız onlayn kassa (NKA) və ya e-qaimə sistemi deyil. Apex Təndir ERP onlayn kassa (NKA) deyil: fiskal çeki NKA-nız verir, proqram satış uçotunu aparır. Apex Mobil ERP və ApexSupply-da kəsilən fakturaya gəlincə: Faktura daxili sənəddir, e-qaimə isə e-taxes.gov.az-da yazılır. Vergi öhdəlikləri satıcının özünə aiddir, dəqiq qaydanı mühasibinizdən soruşun.'],
    ['1C ilə işləyir?','AP Terminal 1C 8.3 mağazaları üçündür: telefonu birbaşa 1C bazanıza qoşur. Mövcud 1C bazanızı sayta və başqa tətbiqlərə qoşmaq isə fərdi xidmətimizdir.'],
    ['İşçilərimiz öyrənə biləcəkmi?','Bəli. İnterfeys sadədir. Quraşdırmadan sonra işçilərinizə özümüz göstəririk.'],
    ['Bizə xüsusi proqram hazırlaya bilərsiniz?','Bəli. Hazır məhsullarımız uyğun gəlmirsə, ehtiyacınıza uyğun tətbiq, sayt və ya idarə paneli hazırlayırıq.']
  ];
  function fill(i){
    var it=ITEMS[i],p=it.p;shIdx=i;
    shCount.textContent=(i+1)+' / '+N;
    shMedia.textContent='';paint(shMedia,it);shMedia.appendChild(media(it));
    shBody.textContent='';
    var kick={prod:(p&&p.title&&p.title[0])||'Məhsul',custom:'Xidmət',about:'ApexSoft MMC',contact:'Əlaqə'}[it.kind];
    shBody.appendChild(h('sh-kick',kick));
    var t=el('h2',null,it.name);t.id='shTitle';shBody.appendChild(t);
    var a;
    if(it.kind==='prod'){
      shBody.appendChild(h('sh-lead',p.lead||it.short));
      if(p.flow&&p.flow.length){shBody.appendChild(h('sh-h','İş axını'));var fl=el('ol','sh-flow');
        p.flow.forEach(function(s){var li=el('li',null,s[0]);li.title=s[1]||'';fl.appendChild(li)});shBody.appendChild(fl)}
      if(p.parts&&p.parts.length){shBody.appendChild(h('sh-h','Nələr var'));shBody.appendChild(list(p.parts))}
      if(p.tags&&p.tags.length){var tg=el('div','sh-tags');p.tags.forEach(function(x){var s=el('span',null,x);if(EN.test(x))s.lang='en';tg.appendChild(s)});shBody.appendChild(tg)}
      shBody.appendChild(priceBox());
      a=acts();
      if(WA)a.appendChild(waAct(waText(it)));
      if(hasDemo(p)){var lv=btn('btn',svg('i-play')+'Canlı demo',p.demo.url,true);lv.setAttribute('data-live',p._id);a.appendChild(lv)}
      if(TEL)a.appendChild(telAct());
      if(PLAY[p._id])a.appendChild(btn('btn-g',svg('i-gp')+'Google Play',PLAY[p._id],true));
      var of=btn('btn-g','Sorğu göndərin'+svg('i-arr'));of.setAttribute('data-offer',p._id);a.appendChild(of);
      shBody.appendChild(a);
      if(PRIV[p._id]){var sm=el('p','sh-small');var pl=el('a',null,it.name+' — məxfilik siyasəti');pl.href=PRIV[p._id];sm.appendChild(pl);shBody.appendChild(sm)}
    }else if(it.kind==='custom'){
      shBody.appendChild(h('sh-lead','Hazır məhsul uyğun gəlmirsə — sizin üçün hazırlayırıq: mobil tətbiq, veb sayt, idarə paneli və ya 1C inteqrasiyası.'));
      shBody.appendChild(h('sh-h','Nə hazırlayırıq'));
      shBody.appendChild(list([['Mobil tətbiqlər','Müştəri və işçi üçün sürətli tətbiqlər — internet olmayanda da işləyir.'],
        ['Veb sayt və idarə panelləri','Şirkət saytı, onlayn kataloq, hesabat və kampaniya panelləri.'],
        ['1C inteqrasiyası','Mövcud 1C 8.3 bazanızı telefona, sayta və tətbiqə qoşuruq.'],
        ['Bonus və sadiqlik sistemləri','Kart, bonus və kampaniyalar — müştəriləriniz yenidən qayıtsın.']],'two'));
      shBody.appendChild(h('sh-h','Necə işləyirik'));shBody.appendChild(list(STEPS,'two'));
      shBody.appendChild(priceBox('Layihənin həcminə görə hesablanır. Ehtiyacınızı yazın, sizə uyğun təklif hazırlayaq.'));
      a=acts();if(WA)a.appendChild(waAct(waText(it),'Layihənizi danışaq'));
      var of2=btn('btn-g','Sorğu göndərin'+svg('i-arr'));of2.setAttribute('data-offer','ferdi');a.appendChild(of2);
      if(TEL)a.appendChild(telAct());shBody.appendChild(a);
    }else if(it.kind==='about'){
      shBody.appendChild(h('sh-lead','Azərbaycan biznesləri üçün proqram həlləri hazırlayırıq — distribusiya, topdan satış, çörək sexləri və 1C mağazaları üçün. Quraşdırmadan dəstəyə qədər yanınızdayıq.'));
      a=acts();if(WA)a.appendChild(waAct('Salam, ApexSoft!','Bizə yazın'));if(TEL)a.appendChild(telAct());shBody.appendChild(a);
      shBody.appendChild(h('sh-h','Niyə ApexSoft'));
      shBody.appendChild(list([['Sürətli quraşdırma','Adətən bir gündə qurub sazlayırıq — tezliklə işə başlayırsınız.'],['Yerli dəstək','Öz dilinizdə, telefonla və yerində.'],
        ['Sadə interfeys','Böyük düymələr, aydın ekranlar — işçiləriniz tez öyrənir.'],['İnternetsiz iş','Apex Mobil ERP və Apex Təndir ERP internet olmadan da işləyir.']],'two'));
      shBody.appendChild(h('sh-h','Necə işləyirik'));shBody.appendChild(list(STEPS,'two'));
      if(LAY.length){shBody.appendChild(h('sh-h','Hazırladığımız digər sistemlər'));
        shBody.appendChild(list(LAY.map(function(x){return [x.name,x.caseNote||((x.title||[]).join(' '))]})))}
      shBody.appendChild(h('sh-h','Sual-cavab'));
      var fq=el('div','faq');FAQ.forEach(function(q){var d=el('details','qa'),s=el('summary',null,q[0]);d.appendChild(s);d.appendChild(el('p',null,q[1]));fq.appendChild(d)});shBody.appendChild(fq);
      shBody.appendChild(h('sh-h','Məxfilik siyasəti'));
      var ln=el('div','sh-links');[['/mobil-erp/mexfilik/','Apex Mobil ERP'],['/tendir/mexfilik/','Apex Təndir ERP'],['/apexsupply/mexfilik/','ApexSupply']].forEach(function(x){var l=el('a',null,x[1]);l.href=x[0];ln.appendChild(l)});shBody.appendChild(ln);
      shBody.appendChild(h('sh-small','© '+new Date().getFullYear()+' ApexSoft MMC · Fon videosu: TREEDEO.ST / Pexels'));
    }else{
      shBody.appendChild(h('sh-lead','Ən tez yol — WhatsApp. Və ya aşağıdakı sorğunu doldurun: WhatsApp hazır mətnlə açılacaq, yalnız «Göndər»i basın.'));
      a=acts();
      if(WA)a.appendChild(waAct('Salam, ApexSoft!','WhatsApp-da yazın'));
      if(TEL)a.appendChild(btn('btn-g',svg('i-tel')+PHONE,'tel:'+TEL));
      if(IG)a.appendChild(btn('btn-g',svg('i-ig')+'Instagram','https://instagram.com/'+IG,true));
      if(TT)a.appendChild(btn('btn-g',svg('i-tt')+'TikTok','https://tiktok.com/@'+TT,true));
      shBody.appendChild(a);
      shBody.appendChild(h('sh-h','Sorğu göndərin'));
      if(!form)form=buildForm();form.fresh();shBody.appendChild(form.node);
    }
    shScroll.scrollTop=0;shBody.scrollTop=0;
    if(!calm){sheet.classList.remove('anim');void shBody.offsetWidth;sheet.classList.add('anim')}
    D.title=it.name+' — ApexSoft';
    try{history.replaceState(null,'','#'+it.id)}catch(e){}
  }
  function clipFrom(node){
    var r=node.getBoundingClientRect(),s=shIn.getBoundingClientRect();
    function c(v){return Math.max(0,v).toFixed(1)+'px'}
    var rad=getComputedStyle(shIn).borderTopLeftRadius;
    return ['inset('+c(r.top-s.top)+' '+c(s.right-r.right)+' '+c(s.bottom-r.bottom)+' '+c(r.left-s.left)+' round 30px)','inset(0px 0px 0px 0px round '+rad+')'];
  }
  function openSheet(i,from){
    closePop();setMenu(false);
    if(i!==cur)go(i,true);
    fill(i);
    if(sheet.open)return;
    lastFocus=D.activeElement;
    sheet.showModal();body.classList.add('modal-open');
    if(vOn&&innerWidth<860)bgV.pause();
    var src=(from&&from.querySelector&&from.querySelector('.cc-in'))||(cards[i]&&cards[i].querySelector('.cc-in'));
    if(!calm&&shIn.animate&&src){
      var k=clipFrom(src);
      try{shIn.animate([{clipPath:k[0],opacity:.55},{clipPath:k[1],opacity:1}],{duration:560,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(e){}
      try{sheet.animate([{opacity:0},{opacity:1}],{duration:400,pseudoElement:'::backdrop'})}catch(e){}
    }
    var x=sheet.querySelector('[data-sclose]');if(x)x.focus({preventScroll:true});
  }
  var closing=false;
  function closeSheet(){
    if(!sheet.open||closing)return;
    var src=cards[cur]&&cards[cur].querySelector('.cc-in');
    function done(){closing=false;sheet.close()}
    if(calm||!shIn.animate||!src){done();return}
    closing=true;var k=clipFrom(src);
    try{var an=shIn.animate([{clipPath:k[1],opacity:1},{clipPath:k[0],opacity:.2}],{duration:380,easing:'cubic-bezier(.4,0,.2,1)'});an.onfinish=done;an.oncancel=done}catch(e){done()}
  }
  function sheetStep(d){var j=mod(shIdx+d,N);go(j,true);fill(j);var x=sheet.querySelector('[data-sclose]');if(x&&!sheet.contains(D.activeElement))x.focus({preventScroll:true})}
  sheet.addEventListener('close',function(){
    closing=false;body.classList.remove('modal-open');D.title=baseTitle;vPlay();
    try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
    var f=lastFocus&&D.contains(lastFocus)&&!lastFocus.closest('[aria-hidden="true"]')?lastFocus:cards[cur].querySelector('.cc-exp');
    if(f&&f.focus)f.focus({preventScroll:true});
  });
  sheet.addEventListener('cancel',function(e){e.preventDefault();closeSheet()});
  sheet.addEventListener('click',function(e){
    if(e.target===sheet){closeSheet();return}
    var t=e.target.closest('[data-sstep],[data-sclose],[data-offer]');if(!t)return;
    if(t.hasAttribute('data-sclose'))closeSheet();
    else if(t.hasAttribute('data-sstep'))sheetStep(+t.getAttribute('data-sstep'));
    else{var ci=idxOf('elaqe');if(ci<0)return;go(ci,true);fill(ci);if(form)form.select(t.getAttribute('data-offer'));
      var fld=shBody.querySelector('.form input');if(fld)setTimeout(function(){fld.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})},80)}
  });

  /* ============================================================
     CANLI DEMO — böyük ekranda telefon çərçivəsində; telefonda link özü yeni vərəqdə açılır
     ============================================================ */
  function hasDemo(p){return !!(p&&p.demo&&p.demo.url&&p.kind!=='case')}
  var DEMOS=MAIN.filter(hasDemo);
  var dv=$('dv'),dvTabs=$('dvTabs'),dvScreen=$('dvScreen'),dvInfo=$('dvInfo');
  var dvBig=matchMedia('(min-width:880px) and (min-height:560px)');
  var dvCur=null,dvFrame=null;
  function dvTabsFor(p){
    dvTabs.textContent='';
    DEMOS.forEach(function(x){
      var b=el('button','dv-tab',x.name);b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',String(x===p));b.setAttribute('data-pid',x._id);
      b.addEventListener('click',function(){showLive(x)});dvTabs.appendChild(b);
    });
  }
  function showLive(p){
    if(dvCur===p)return;dvCur=p;
    if(!dvTabs.children.length)dvTabsFor(p);
    else [].forEach.call(dvTabs.children,function(b){b.setAttribute('aria-selected',String(b.getAttribute('data-pid')===p._id))});
    if(dvFrame)dvFrame.remove();
    dvScreen.classList.add('loading');
    var f=el('iframe');f.title=p.name+' — canlı demo';f.src=p.demo.url;f.setAttribute('allow','camera');
    f.addEventListener('load',function(){dvScreen.classList.remove('loading');escIn(f)});
    dvScreen.appendChild(f);dvFrame=f;count('demo-'+p._id);
    var tries=0,poll=setInterval(function(){if(++tries>40||dvFrame!==f){clearInterval(poll);return}if(escIn(f))clearInterval(poll)},250);
    dvInfo.textContent='';
    dvInfo.appendChild(el('p','sh-kick','Canlı demo'));
    var hh=el('h2',null,p.name);hh.id='dvTitle';dvInfo.appendChild(hh);
    if(p.lead)dvInfo.appendChild(el('p','dv-lead',p.lead));
    var d=p.demo;
    if(d.note){var n=el('div','sh-note');n.innerHTML=ICONS.info;n.appendChild(el('span',null,d.note));dvInfo.appendChild(n)}
    if(d.steps&&d.steps.length){dvInfo.appendChild(el('p','dv-h','Nəyi sınayın'));var ol=el('ol','dv-steps');
      d.steps.forEach(function(s){ol.appendChild(el('li',null,s))});dvInfo.appendChild(ol)}
    var act=el('div','dv-act');
    if(WA)act.appendChild(waAct('Salam! '+p.name+' ilə maraqlanıram.'));
    var nw=btn('btn-g','Yeni vərəqdə aç'+ICONS.ext,d.url,true);act.appendChild(nw);dvInfo.appendChild(act);
    dvInfo.appendChild(el('p','dv-small','Demoda nümunə məlumatlar var — real hesablara və serverlərə qoşulmur.'));
  }
  /* demo fokusu götürəndə də Esc pəncərəni bağlasın (demo eyni mənbədədir) */
  function escIn(f){
    try{var w=f.contentWindow,d=w&&w.document;
      if(!d||d.URL==='about:blank'||d.readyState==='loading'&&!d.body)return false;
      if(w.__apxEsc)return true;w.__apxEsc=1;
      w.addEventListener('keydown',function(e){if(e.key==='Escape')closeDv()},true);return true;
    }catch(e){return true}
  }
  function openLive(id){
    if(!dv||typeof dv.showModal!=='function'||!dvBig.matches||!DEMOS.length)return false;
    var p=DEMOS.filter(function(x){return x._id===id})[0]||DEMOS[0];
    showLive(p);
    if(!dv.open){dv.classList.remove('closing');dv.showModal()}
    return true;
  }
  function closeDv(){
    if(!dv.open||dv.classList.contains('closing'))return;
    if(calm){dv.close();return}
    dv.classList.add('closing');setTimeout(function(){dv.close()},220);
  }
  if(dv){
    dv.addEventListener('close',function(){dv.classList.remove('closing');if(dvFrame){dvFrame.remove();dvFrame=null}dvCur=null});
    dv.addEventListener('cancel',function(e){e.preventDefault();closeDv()});
    dv.addEventListener('click',function(e){if(e.target===dv||e.target.closest('[data-dv-close]'))closeDv()});
  }

  /* ============================================================
     ÜMUMİ KLİKLƏR: demo, sayğac, menyu/«⋯» bağlanması, «Haqqımızda» linki
     ============================================================ */
  D.addEventListener('click',function(e){
    var t=e.target;if(!t||!t.closest)return;
    if(!menu.hidden&&!t.closest('#menu,#menuBtn'))setMenu(false);
    if(!pop.hidden&&!t.closest('#pop,.cc-more'))closePop();
    var a=t.closest('a[href]'),hr=a?a.getAttribute('href')||'':'';
    if(hr.indexOf('https://wa.me/')===0)count('whatsapp');else if(hr.indexOf('tel:')===0)count('zeng');
    var lv=t.closest('[data-live]');
    if(lv){var lid=lv.getAttribute('data-live')||'';if(openLive(lid))e.preventDefault();else count('demo-'+lid);return}
    var op=t.closest('[data-open]');
    if(op){var oi=idxOf(op.getAttribute('data-open'));if(oi>=0){e.preventDefault();openSheet(oi,cards[oi])}}
  });

  /* ============================================================
     ÜNVAN (#): apexsoft.az/#elaqe, #topdan … — həmin kartı açır.
     Köhnə saytın linkləri də işləsin (#mehsullar, #qiymetler, #sual …)
     ============================================================ */
  var OLD={elaqe:'elaqe',sual:'haqqimizda',ustunluk:'haqqimizda',proses:'haqqimizda',xidmetler:'ferdi',layiheler:'haqqimizda',qiymetler:'',mehsullar:'',uygun:'',main:''};
  function route(openIt){
    var hs='';try{hs=decodeURIComponent(location.hash.slice(1))}catch(e){}
    if(!hs)return;
    var id=OLD.hasOwnProperty(hs)?OLD[hs]:hs,i=id?idxOf(id):-1;
    if(i<0){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}return}
    if(openIt)openSheet(i,cards[i]);else go(i,true);
  }
  setTimeout(function(){route(true)},calm?0:700);
  addEventListener('hashchange',function(){route(true)});
})();
