window.EV=(function(){
  var reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  return{reduced:reduced,wait:function(ms){return new Promise(function(r){setTimeout(r,ms)})},
  inView:function(el,on,off,opt){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on&&on():off&&off()})},opt||{threshold:.15});io.observe(el);return io}}
})();

(function(){
  var d=document,R=d.documentElement,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
  var base=(d.currentScript&&d.currentScript.src||'').replace(/v5\.js.*$/,''),hdr=$('#ev-hdr'),ann=$('#ev-ann'),annOff=false;if(!hdr)return;
  var movil=matchMedia('(max-width:960px)');
  function lock(on){R.classList.toggle('ev-lock',on)}
  /* Alto del aviso y ancho de la barra de desplazamiento */
  function medir(){if(ann&&!annOff)R.style.setProperty('--ann',Math.round(ann.offsetHeight)+'px');if(!R.matches('.ev-lock,.bk-lock'))R.style.setProperty('--sbw',innerWidth-R.clientWidth+'px')}
  medir();addEventListener('resize',medir);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(medir);
  if($('.ev-ann__x'))$('.ev-ann__x').addEventListener('click',function(){annOff=true;R.classList.add('ev-ann-off');R.style.setProperty('--ann','0px');$('.ev-hdr__logo').focus({preventScroll:true})});
  /* Estados de la cabecera */
  function estado(){var y=scrollY,m=hdr.classList.contains('is-menu');hdr.classList.toggle('is-solid',y>8||m);hdr.classList.toggle('is-round',y>=48&&!m)}
  estado();addEventListener('scroll',estado,{passive:true});
  /* Menús de escritorio */
  var mega=$('#ev-mega'),btns=$$('[data-mega]'),abierto=null,fijo=false,tA,tC;
  function panel(b){return $('#ev-mega-'+b.dataset.mega)}
  function abrir(b){
    clearTimeout(tA);clearTimeout(tC);if(abierto===b)return;
    var cambio=!!abierto;if(abierto)abierto.setAttribute('aria-expanded','false');
    $$('.ev-mega__panel',mega).forEach(function(p){p.classList.toggle('is-on',p===panel(b))});
    mega.classList.remove('is-swap');if(cambio){void mega.offsetWidth;mega.classList.add('is-swap')}
    var w=mega.offsetWidth,x=b.getBoundingClientRect().left-14;
    mega.style.left=Math.max(16,Math.min(x,R.clientWidth-16-w))+'px';
    b.setAttribute('aria-expanded','true');mega.classList.add('is-open');abierto=b}
  function cerrar(){clearTimeout(tA);clearTimeout(tC);if(!abierto)return;abierto.setAttribute('aria-expanded','false');mega.classList.remove('is-open','is-swap');abierto=null;fijo=false}
  function salir(e){if(e.pointerType==='touch'||fijo)return;clearTimeout(tA);clearTimeout(tC);tC=setTimeout(cerrar,280)}
  btns.forEach(function(b){
    b.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;clearTimeout(tC);clearTimeout(tA);if(abierto&&abierto!==b){tA=setTimeout(function(){fijo=false;abrir(b)},140)}else abrir(b)});
    b.addEventListener('pointerleave',salir);
    b.addEventListener('click',function(e){if(abierto===b&&(fijo||e.detail===0))cerrar();else{abrir(b);fijo=true}});
    b.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'||(e.key==='Tab'&&!e.shiftKey&&abierto===b)){e.preventDefault();abrir(b);fijo=true;$('a',panel(b)).focus()}})});
  if(mega){
  mega.addEventListener('pointerenter',function(){clearTimeout(tC);clearTimeout(tA)});mega.addEventListener('pointerleave',salir);
  mega.addEventListener('click',function(e){if(e.target.closest('a'))cerrar()});
  mega.addEventListener('keydown',function(e){
    if(!abierto)return;var L=$$('a',panel(abierto)),i=L.indexOf(d.activeElement),b=abierto;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();L[(i+(e.key==='ArrowDown'?1:L.length-1))%L.length].focus()}
    if(e.key==='Tab'){if(e.shiftKey&&i===0){e.preventDefault();b.focus()}else if(!e.shiftKey&&i===L.length-1){e.preventDefault();var n=$$('.ev-hdr__l .ev-nav'),s=n[n.indexOf(b)+1];cerrar();s.focus()}}})}
  d.addEventListener('pointerdown',function(e){if(abierto&&!e.target.closest('.ev-mega,[data-mega]'))cerrar()});
  hdr.addEventListener('focusin',function(e){if(abierto&&!e.target.closest('.ev-mega')&&e.target!==abierto&&e.target.matches(':focus-visible'))cerrar()});
  addEventListener('resize',cerrar);
  /* Menú móvil: usa los mismos paneles que el escritorio */
  var sheet=$('#ev-sheet'),burger=$('.ev-burger'),primero=sheet.firstChild;
  btns.forEach(function(b,i){
    var r=d.createElement('button'),p=d.createElement('div'),c=d.createElement('div');r.type='button';r.className='ev-sheet__row';r.innerHTML=b.innerHTML;r.setAttribute('aria-expanded',i?'false':'true');
    p.className='ev-sheet__panel'+(i?'':' is-open');p.id='ev-hoja-'+b.dataset.mega;r.setAttribute('aria-controls',p.id);
    $$('.ev-mega__head,.ev-mega__item,.ev-mega__story',panel(b)).forEach(function(n){c.appendChild(n.cloneNode(true))});
    p.appendChild(c);sheet.insertBefore(r,primero);sheet.insertBefore(p,primero);
    r.addEventListener('click',function(){var on=r.getAttribute('aria-expanded')!=='true';$$('button.ev-sheet__row',sheet).forEach(function(q){var s=on&&q===r;q.setAttribute('aria-expanded',s);q.nextElementSibling.classList.toggle('is-open',s)})})});
  function menu(on){if(on===hdr.classList.contains('is-menu'))return;hdr.classList.toggle('is-menu',on);burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');lock(on);estado();if(on)sheet.scrollTop=0}
  burger.addEventListener('click',function(){menu(!hdr.classList.contains('is-menu'))});
  hdr.addEventListener('click',function(e){if(e.target.closest('.ev-sheet a,.ev-hdr__logo,.ev-hcta'))menu(false)});
  hdr.addEventListener('keydown',function(e){if(e.key!=='Tab'||!hdr.classList.contains('is-menu'))return;var f=$$('a,button',hdr).filter(function(n){return n.offsetParent&&getComputedStyle(n).visibility==='visible'}),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}});
  (movil.addEventListener||movil.addListener).call(movil,'change',function(){menu(false);cerrar()});
  /* Reproductor */
  var V={film:{t:'Así identifica talento Evaluar',d:'1:12',s:72,y:'YJ7NVfWfkRo'},requisicion:{t:'Requisiciones de vacantes',d:'0:45',s:45,y:'FLAnZcct00A'}};
  var vp=$('#ev-vp'),box=$('.ev-vp__box',vp),v=$('.ev-vp__v',vp),seek=$('.ev-vp__seek',vp),bAct=$('.ev-vp__time b',vp),bTot=$('.ev-vp__time i',vp),origen=null,act=null,raf=0,blob=null,tFin,arrastre=false;
  function mm(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function dur(){return isFinite(v.duration)&&v.duration?v.duration:act?act.s:0}
  function pinta(){var D=dur(),t=v.currentTime,b=0;for(var i=0;i<v.buffered.length;i++)if(v.buffered.start(i)<=t+.5)b=Math.max(b,v.buffered.end(i));
    if(!arrastre)seek.value=D?t/D*1000:0;seek.style.setProperty('--p',seek.value/10+'%');seek.style.setProperty('--b',(D?b/D*100:0)+'%');bAct.textContent=mm(arrastre?seek.value/1000*D:t);seek.setAttribute('aria-valuetext',mm(t)+' de '+mm(D))}
  function bucle(){pinta();raf=vp.hidden?0:requestAnimationFrame(bucle)}
  function icono(){vp.classList.toggle('is-paused',v.paused);vp.classList.toggle('is-mute',v.muted);$('[data-vp=play]',vp).setAttribute('aria-label',v.paused?'Reproducir':'Pausar');$('[data-vp=mute]',vp).setAttribute('aria-label',v.muted?'Activar sonido':'Silenciar')}
  function toca(){var p=v.play();if(p)p.catch(function(e){if(e.name==='NotAllowedError'&&!v.muted){v.muted=true;v.play().catch(icono)}else icono()})}
  function alterna(){v.paused?toca():v.pause()}
  /* Si el servidor no permite saltar en el archivo, se descarga completo y se salta en la copia local */
  function ir(t){var D=dur(),yo=act;t=Math.max(0,Math.min(t,D-.05));var fin=v.seekable.length?v.seekable.end(v.seekable.length-1):0;
    if(fin>=t||blob){v.currentTime=t;return}
    var sigue=!v.paused;vp.classList.add('is-wait');fetch(base+'assets/media/'+yo.k+'.mp4').then(function(r){return r.blob()}).then(function(b){if(act!==yo)return;blob=URL.createObjectURL(b);v.src=blob;v.addEventListener('loadedmetadata',function(){v.currentTime=t;if(sigue)toca()},{once:true})}).catch(function(){vp.classList.remove('is-wait')})}
  function desde(){if(!origen||!origen.getBoundingClientRect)return'scale(.92)';var a=origen.getBoundingClientRect(),b=box.getBoundingClientRect();if(!a.width||a.bottom<0||a.top>innerHeight)return'scale(.92)';
    return'translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+Math.min(1,a.width/b.width)+')'}
  function abreVideo(k,el){if(!V[k])return;clearTimeout(tFin);cerrar();menu(false);act=V[k];act.k=k;origen=el;
    $('#ev-vp-t').textContent=act.t;$('.ev-vp__title em',vp).textContent=act.d;bTot.textContent=act.d;$('.ev-vp__yt',vp).href='https://www.youtube.com/watch?v='+act.y;
    v.muted=false;v.src=base+'assets/media/'+k+'.mp4';vp.hidden=false;vp.classList.remove('is-in','is-out','is-paused');lock(true);
    box.style.transition='none';box.style.transform='none';var t0=EV.reduced?'none':desde();box.style.transform=t0;void box.offsetWidth;box.style.transition='';vp.classList.add('is-in');
    toca();if(!raf)bucle();$('.ev-vp__x',vp).focus({preventScroll:true})}
  function cierraVideo(){if(vp.hidden||vp.classList.contains('is-out'))return;v.pause();if(d.fullscreenElement)d.exitFullscreen();
    box.style.transform=EV.reduced?'none':desde();vp.classList.add('is-out');vp.classList.remove('is-in','is-paused','is-wait');lock(false);
    tFin=setTimeout(function(){vp.hidden=true;vp.classList.remove('is-out');v.removeAttribute('src');v.load();if(blob){URL.revokeObjectURL(blob);blob=null}act=null},EV.reduced?0:310);
    if(origen&&origen.focus)origen.focus({preventScroll:true})}
  function completa(){if(d.fullscreenElement)d.exitFullscreen();else if(box.requestFullscreen)box.requestFullscreen().catch(function(){});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()}
  d.addEventListener('click',function(e){var t=e.target.closest('[data-video]');if(t){e.preventDefault();abreVideo(t.dataset.video,t)}});
  vp.addEventListener('click',function(e){if(e.target.closest('[data-vp-close]'))return cierraVideo();if(e.target===v||e.target.closest('.ev-vp__big'))return alterna();var b=e.target.closest('[data-vp]');if(!b)return;if(b.dataset.vp==='play')alterna();if(b.dataset.vp==='mute')v.muted=!v.muted;if(b.dataset.vp==='fs')completa()});
  ['play','pause','volumechange','ended'].forEach(function(n){v.addEventListener(n,function(){if(act&&!vp.classList.contains('is-out'))icono()})});
  v.addEventListener('waiting',function(){if(act)vp.classList.add('is-wait')});['playing','canplay','seeked','error'].forEach(function(n){v.addEventListener(n,function(){vp.classList.remove('is-wait')})});
  seek.addEventListener('input',function(){arrastre=true;pinta()});seek.addEventListener('change',function(){arrastre=false;ir(seek.value/1000*dur())});
  d.addEventListener('fullscreenchange',function(){vp.classList.toggle('is-fs',!!d.fullscreenElement);$('[data-vp=fs]',vp).setAttribute('aria-label',d.fullscreenElement?'Salir de pantalla completa':'Pantalla completa')});
  d.addEventListener('keydown',function(e){
    if(!vp.hidden&&!vp.classList.contains('is-out')){var k=e.key;
      if(k==='Escape'){if(!d.fullscreenElement)cierraVideo()}
      else if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();ir(v.currentTime+(k==='ArrowRight'?5:-5))}
      else if(k===' '&&!d.activeElement.matches('.ev-vp button,.ev-vp a')||k==='k'){e.preventDefault();alterna()}
      else if(k==='m')v.muted=!v.muted;else if(k==='f')completa();
      else if(k==='Tab'){var f=$$('a,button,input',vp).filter(function(n){return n.offsetParent&&(!n.matches('.ev-vp__big')||v.paused)}),a=f[0],z=f[f.length-1];if(!vp.contains(d.activeElement)||(!e.shiftKey&&d.activeElement===z)){e.preventDefault();a.focus()}else if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}}
      return}
    if(e.key==='Escape'){if(abierto){var b=abierto,dentro=mega.contains(d.activeElement);cerrar();if(dentro)b.focus()}else if(hdr.classList.contains('is-menu')){menu(false);burger.focus()}}});
  /* Formulario de demo: foco dentro del diálogo y título de cada paso */
  function dialogo(){
    var bk=$('#book');if(!bk)return;var paso=bk.dataset.step,S=$$('.bk__step',bk);
    S.forEach(function(n,i){var t=$('.bk__title',n);t.id='ev-bk-t'+(i+1);t.tabIndex=-1;n.setAttribute('aria-labelledby',t.id)});
    function nombra(){bk.setAttribute('aria-labelledby','ev-bk-t'+bk.dataset.step)}nombra();
    function lista(){return $$('a[href],button,input,iframe',bk).filter(function(n){return n.offsetParent})}
    new MutationObserver(function(){var s=bk.dataset.step;if(s===paso)return;paso=s;nombra();if(!bk.classList.contains('is-open'))return;$('.bk__panel',bk).scrollTop=0;(s==='1'?$('input',bk):$('.bk__title',S[s-1])).focus({preventScroll:true})}).observe(bk,{attributes:true,attributeFilter:['data-step']});
    d.addEventListener('keydown',function(e){if(e.key!=='Tab'||!bk.classList.contains('is-open'))return;var f=lista(),a=f[0],z=f[f.length-1],x=d.activeElement;
      if(!bk.contains(x)||(!e.shiftKey&&x===z)){e.preventDefault();a.focus()}else if(e.shiftKey&&x===a){e.preventDefault();z.focus()}});
    d.addEventListener('focusin',function(e){if(bk.classList.contains('is-open')&&!bk.contains(e.target))lista()[0].focus()})}
  if($('#book'))dialogo();else d.addEventListener('DOMContentLoaded',function(){setTimeout(dialogo,0)});
  /* En teléfono el botón de WhatsApp se retira mientras taparía buscador, preguntas, cierre, pie o la página de error */
  var wa=$('.ev-wa'),tapa=new Set(),mq=matchMedia('(max-width:767px)');
  function cubre(){wa.classList.toggle('is-cubre',mq.matches&&tapa.size>0)}
  if(wa&&'IntersectionObserver'in window){var io=new IntersectionObserver(function(l){l.forEach(function(x){x.isIntersecting?tapa.add(x.target):tapa.delete(x.target)});cubre()});
    $$('.ev-fa,.ev-ct,.ev-ft,.ev-s-404,.ev-d2-q').forEach(function(n){io.observe(n)});mq.addEventListener('change',cubre)}
})();

(function(){
  /* Línea de tiempo en ms: [clave, clase, entra, sale]. El estado depende solo del reloj. */
  var FIN=20787;
  function pasos(mov,n){
    var L=[],a=function(k,on,off,c){L.push([k,c||'on',on,off])},t=function(x){return x+160},i;
    /* 1. búsqueda */
    /* la primera vuelta empieza más adelante: el primer filtro se escribe enseguida */
    ['c1','s1','n1'].forEach(function(k){a(k,0,5420)});
    (mov?[[1050,1116,1232],[1849,1916,2032],[2483,2549,2683]]:[[1216,1282,1398],[2015,2082,2198],[2649,2715,2849]]).forEach(function(f,j){j++;
      a(mov?'f'+j:'in'+j,f[0],f[2],'press');a('ph'+j,0,f[1]);a('f'+j,f[1],5420)});
    a('cnt0',0,3198);a('cnt',3198,5420);
    for(i=0;i<n;i++)a('r'+i,3198+i*176,5420);
    a('imp',4786,4970,'press');
    /* 2. vacante y evaluaciones */
    ['c2','s2','n2'].forEach(function(k){a(k,5420,FIN)});
    a('add1',5420,t(10460));a('enr',t(6226),t(6410),'press');
    var pv=mov?210:207;
    for(i=0;i<n;i++){var v=t((mov?7164:7193)+i*pv);
      a('se'+i,t(6543+i*160),v);a('e'+i,v,FIN);
      a('sp'+i,t(6643+i*160),v+133);a('p'+i,v+133,FIN)}
    a('t1',t(8793),t(10126));
    /* 3. informe */
    a('add1',t(10326),t(10509),'press');a('lgh',t(10460),mov?t(14931):FIN);
    a('pop',t(10460),t(12060));a('car',t(10460),t(11509));
    [10576,10826,11060,11293].forEach(function(x,j){a('w'+j,t(x),t(12410))});
    a('run',t(11826),t(12009),'press');
    a('add2',mov?t(14931):t(12060),t(17743));
    for(i=0;i<n;i++){v=t(12626+i*176);a('sa'+i,t(12142+i*177),v);a('a'+i,v,mov?t(14931):FIN)}
    a('t3',t(13993),t(14942));
    /* 4. invitación */
    a('add2',t(15343),t(15526),'press');a('pnl',t(15509),t(17592));
    a('sel',t(16226),t(16409),'press');a('sph',0,t(16309));a('sv',t(16309),FIN);
    a('go',t(17109),t(17292),'press');a('hrh',t(17743),FIN);
    for(i=0;i<n;i++)a('b'+i,t(17909+i*176),FIN);
    a('t2',t(18859),t(20460));
    if(mov){a('demo',0,t(8793));a('demo',t(10126),t(13993));a('demo',t(14942),t(18859));a('demo',t(20460),FIN)}
    return L}
  document.querySelectorAll('.ev-h-app[data-app]').forEach(function(app){
    var mov=app.dataset.app==='m',q={};
    app.querySelectorAll('[data-k]').forEach(function(e){(q[e.dataset.k]=q[e.dataset.k]||[]).push(e)});
    var L=pasos(mov,mov?6:8).filter(function(p){return q[p[0]]}),uso={},est={};
    L.forEach(function(p){(uso[p[0]+' '+p[1]]=uso[p[0]+' '+p[1]]||[]).push(p)});
    var K=Object.keys(uso);
    function pinta(t){K.forEach(function(k){var on=uso[k].some(function(p){return t>=p[2]&&t<p[3]});
      if(est[k]===on)return;est[k]=on;var p=uso[k][0];q[p[0]].forEach(function(e){e.classList.toggle(p[1],on)})})}
    app.addEventListener('ev:ir',function(e){reloj=e.detail;pinta(reloj)});
    var reloj=740,ant=0,raf=0,vis=false;
    if(EV.reduced){pinta(FIN-1);return}
    function paso(n){reloj=(reloj+Math.min(n-ant,250))%FIN;ant=n;pinta(reloj);raf=requestAnimationFrame(paso)}
    function sigue(){var v=vis&&!document.hidden;app.classList.toggle('ev-h-pausa',!v);
      if(v&&!raf){ant=performance.now();raf=requestAnimationFrame(paso)}else if(!v&&raf){cancelAnimationFrame(raf);raf=0}}
    app.addEventListener('ev:pausa',function(){vis=false;sigue()});
    document.addEventListener('visibilitychange',sigue);
    pinta(reloj);EV.inView(app,function(){vis=true;sigue()},function(){vis=false;sigue()},{threshold:.05});
  });
})();

(function(){
  var g=document.querySelector('.ev-tg');if(!g)return;
  var tabs=[].slice.call(g.querySelectorAll('.ev-tr')),pans=[].slice.call(g.querySelectorAll('.ev-tp')),n=0,fuera=true,encima=false,foco=false;
  function pausa(){g.classList.toggle('is-pausa',fuera||encima||foco)}
  function ir(i,f){
    i=(i+tabs.length)%tabs.length;
    if(i!==n){
      tabs.forEach(function(t,k){var o=k===i;t.classList.toggle('is-on',o);t.setAttribute('aria-selected',o);t.tabIndex=o?0:-1});
      pans.forEach(function(p,k){p.classList.toggle('is-on',k===i);p.classList.toggle('is-cambio',k===i&&!EV.reduced)});
      n=i;
    }
    var r=tabs[0].parentNode;if(r.scrollWidth>r.clientWidth+1)r.scrollTo({left:tabs[i].offsetLeft-(r.clientWidth-tabs[i].offsetWidth)/2,behavior:EV.reduced?'auto':'smooth'});
    if(f)tabs[i].focus({preventScroll:r.scrollWidth>r.clientWidth+1});
  }
  tabs.forEach(function(t,i){t.addEventListener('click',function(){ir(i)})});
  g.querySelector('.ev-tr-l').addEventListener('keydown',function(e){
    var k={ArrowDown:n+1,ArrowRight:n+1,ArrowUp:n-1,ArrowLeft:n-1,Home:0,End:tabs.length-1}[e.key];
    if(k!==undefined){e.preventDefault();ir(k,true)}
  });
  g.addEventListener('animationend',function(e){
    if(e.animationName==='ev-avance'&&!EV.reduced)ir(n+1);
    if(e.animationName==='ev-nieve-fin')e.target.closest('.ev-tp').classList.remove('is-cambio');
  });
  pans.forEach(function(p){var q=p.querySelector('.ev-tq');q.addEventListener('mouseenter',function(){encima=true;pausa()});q.addEventListener('mouseleave',function(){encima=false;pausa()})});
  g.addEventListener('focusin',function(e){foco=e.target.matches(':focus-visible');pausa()});
  g.addEventListener('focusout',function(){foco=false;pausa()});
  pausa();EV.inView(g,function(){fuera=false;pausa()},function(){fuera=true;pausa()},{threshold:.25});
  var s=document.querySelector('.ev-ts'),d=[].slice.call(document.querySelectorAll('.ev-td i')),li=s?s.children:[];if(!s)return;
  s.addEventListener('scroll',function(){
    var fin=s.scrollLeft>=s.scrollWidth-s.clientWidth-2,k=fin?d.length-1:Math.round(s.scrollLeft/(li[1].offsetLeft-li[0].offsetLeft));
    d.forEach(function(x,i){x.classList.toggle('is-on',i===k)});
  },{passive:true});
})();
(function(){
  [].slice.call(document.querySelectorAll('.ev-tm,.ev-vd,.ev-ct')).forEach(function(s){
    var io=EV.inView(s,function(){s.classList.add('is-cerca');io.disconnect();[].slice.call(s.querySelectorAll('.ev-ts img')).forEach(function(i){if(i.offsetWidth||i.offsetParent)i.loading='eager'})},null,{rootMargin:'1000px 0px'});
  });
})();

(function(){
  var S=[].slice.call(document.querySelectorAll('[data-rejilla]'));
  function mide(){S.forEach(function(s){var c=s.querySelector('.ev-w');if(!c)return;var w=c.offsetWidth-1;s.style.setProperty('--g',(w/Math.round(w/39)).toFixed(3)+'px')})}
  mide();addEventListener('resize',mide);
  [].slice.call(document.querySelectorAll('.ev-ci,.ev-fa,.ev-ct')).forEach(function(s){
    EV.inView(s,function(){s.classList.add('is-vivo')},function(){s.classList.remove('is-vivo')},{threshold:.02});
  });
})();

(function(){
  var sec=document.querySelector('.ev-feat');if(!sec)return;
  var nav=sec.querySelector('.ev-fnav'),grid=sec.querySelector('.ev-fgrid'),torch=sec.querySelector('.ev-torch'),
      tabs=[].slice.call(sec.querySelectorAll('.ev-fn')),rows=[].slice.call(sec.querySelectorAll('.ev-frow')),on=0,tick=0;
  function fit(){
    [].forEach.call(sec.querySelectorAll('.ev-art'),function(a){
      var s=a.querySelector('.ev-st');if(!s)return;
      var w=a.clientWidth,h=a.clientHeight,nar=w<420,b=nar?400:520,k=nar?Math.min(w/b,h/320):w/b;
      s.classList.toggle('is-nar',nar);s.style.width=b+'px';s.style.height=h/k+'px';s.style.left=(w-b*k)/2+'px';s.style.setProperty('--k',k);
    });
  }
  function clamp(v){return Math.max(0,Math.min(32,Math.round(v)))}
  function spy(){
    tick=0;
    if(!nav.offsetParent)return;
    var n=nav.getBoundingClientRect(),i=0,t=tabs.map(function(e){return e.getBoundingClientRect()}),r=rows.map(function(e){return e.getBoundingClientRect()});
    rows.forEach(function(e,j){if(r[j].top<=t[j].top+1)i=j});
    if(i!==on){
      tabs[on].classList.remove('is-on');tabs[on].firstChild.removeAttribute('aria-current');rows[on].classList.remove('is-on');
      on=i;tabs[i].classList.add('is-on');tabs[i].firstChild.setAttribute('aria-current','true');rows[i].classList.add('is-on');
    }
    var y=t[i].top-n.top,d=t[i].top-r[i].top;
    torch.style.transform='translateY('+(Math.round(y)-44)+'px)';
    nav.style.setProperty('--gt',Math.round(y)+'px');nav.style.setProperty('--gb',Math.round(y+t[i].height)+'px');
    var g=grid.getBoundingClientRect();nav.style.setProperty('--lt',Math.round(g.top-n.top)+'px');nav.style.setProperty('--le',Math.round(g.bottom-n.top)+'px');
    rows[i].style.setProperty('--ty',Math.max(0,Math.round(d))+'px');
    rows[i].style.setProperty('--rtl',clamp(d)+'px');rows[i].style.setProperty('--rbl',clamp(r[i].bottom-t[i].bottom)+'px');
  }
  function ask(){if(!tick)tick=requestAnimationFrame(spy)}
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',function(){fit();ask()});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||a.hasAttribute('data-video')||a.hasAttribute('data-book'))return;
    var j=rows.findIndex(function(r){return'#'+r.id===a.getAttribute('href')});if(j<0)return;
    e.preventDefault();
    var css=getComputedStyle(document.documentElement),head=parseFloat(css.getPropertyValue('--ann'))+parseFloat(css.getPropertyValue('--hdr')),
        off=nav.offsetParent?parseFloat(getComputedStyle(nav).top)+tabs[j].offsetTop:head+12;
    scrollTo({top:rows[j].getBoundingClientRect().top+scrollY-off,behavior:EV.reduced?'auto':'smooth'});
    history.replaceState(null,'',a.getAttribute('href'));
  });
  fit();spy();if(window.ResizeObserver)new ResizeObserver(function(){fit();ask()}).observe(grid);
})();

/* EV.onRow(el,on,off): como EV.inView, pero en escritorio exige ademas que la fila del panel este activa (.is-on).
   EV.clock(root,escena,{row:true,reset:fn}): reloj que solo avanza cuando toca. Con row, al dejar de tocar corta la
   escena, llama a reset() (primer estado, lleno) y la proxima vez empieza de cero. Sin row, solo pausa. */
EV.onRow=function(el,on,off){
  var row=el.closest('.ev-frow'),nav=document.querySelector('.ev-fnav'),seen=false,go=false;
  function check(){var y=seen&&(!nav||!row||!nav.offsetParent||row.classList.contains('is-on'));if(y===go)return;go=y;y?on():off()}
  EV.inView(el,function(){seen=true;check()},function(){seen=false;check()});
  if(row)new MutationObserver(check).observe(row,{attributes:true,attributeFilter:['class']});
  addEventListener('resize',check);
};
EV.clock=function(root,scene,opt){
  var o=opt||{},tasks=[],raf=0,last=0,run=null;
  function step(t){
    var d=Math.min(100,t-last);last=t;
    var now=tasks;tasks=[];
    now.forEach(function(k){k.t+=d;var p=Math.min(1,k.t/k.ms);if(k.fn)k.fn(p);if(p<1)tasks.push(k);else k.ok()});
    raf=requestAnimationFrame(step);
  }
  function start(){
    root.classList.remove('is-off');if(raf)return;
    last=performance.now();raf=requestAnimationFrame(step);if(run)return;
    var c=run={tween:function(ms,fn){return new Promise(function(ok){if(c===run)tasks.push({t:0,ms:ms,fn:fn,ok:ok})})},wait:function(ms){return c.tween(ms)}};
    scene(c);
  }
  function stop(){
    root.classList.add('is-off');cancelAnimationFrame(raf);raf=0;
    if(o.row){run=null;tasks=[];fill()}
  }
  function fill(){
    if(!o.reset)return;
    root.classList.add('is-set');o.reset();root.offsetWidth;
    requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.remove('is-set')})});
  }
  root.classList.add('is-off');if(o.row)fill();
  (o.row?EV.onRow:EV.inView)(root,start,stop);
};
EV.ease=function(p){return p<.5?4*p*p*p:1-Math.pow(2-2*p,3)/2};

(function(){
  var r=document.querySelector('.ev-p1');if(!r)return;
  var $=function(s){return[].slice.call(r.querySelectorAll(s))},NS='http://www.w3.org/2000/svg',
      paths=$('.ev-p1-l path'),dots=r.querySelector('.ev-p1-d'),pul=r.querySelector('.ev-p1-pl'),trk=r.querySelector('.ev-p1-tk'),
      rows=$('.ev-p1-tk .ev-p1-r').slice(1),fly=$('.ev-p1-f'),steps=$('.ev-p1-s'),cnt=r.querySelector('.ev-p1-n'),an=r.querySelector('.ev-p1-an'),btn=$('.ev-p1-b'),nar=null;
  function circ(g,n,rad){var c=[];for(var i=0;i<n;i++){var e=document.createElementNS(NS,'circle');e.setAttribute('r',rad);g.appendChild(e);c.push(e)}return c}
  var ends=circ(dots,5,3.2),lit=circ(pul,3,3.4);
  function at(e,x,y){e.setAttribute('cx',x);e.setAttribute('cy',y)}
  function draw(){
    var m=r.classList.contains('is-nar');if(m===nar)return;nar=m;
    var x=m?264:292,y=m?161:196,X=m?346:454,Y=m?[86,136,186,236]:[106,166,226,286],c=x+(X-x)*.55;
    at(ends[4],x,y);
    paths.forEach(function(p,i){p.setAttribute('d','M'+x+' '+y+'C'+c+' '+y+' '+c+' '+Y[i]+' '+X+' '+Y[i]);at(ends[i],X,Y[i])});
  }
  draw();
  if(EV.reduced)return;
  r.classList.add('is-mv');
  function fill(){
    r.classList.remove('is-sel','is-go','is-ag','is-inf');btn.forEach(function(b){b.classList.remove('is-dn')});
    fly.concat(lit).forEach(function(e){e.style.opacity=0});
    cnt.textContent='0 candidatos';an.textContent='0 de 6 candidatos';trk.style.transform='none';
    rows.forEach(function(e){e.classList.remove('is-in');[].forEach.call(e.children,function(s){s.classList.remove('a','b')});e.querySelector('.ev-p1-z em').textContent=''});
    steps.forEach(function(s){s.classList.remove('a','b')});
  }
  EV.clock(r,async function(c){
    var first=true;
    lit.forEach(function(e,i){(async function(){
      e.style.opacity=0;await c.wait(i*620);var k=i;
      for(;;){draw();var p=paths[(k*3+i)%4],L=p.getTotalLength();k++;
        await c.tween(1500,function(t){var q=p.getPointAtLength(L*EV.ease(t));at(e,q.x,q.y);e.style.opacity=Math.min(1,t*8,(1-t)*8)});await c.wait(360)}
    })()});
    async function press(b){b.classList.add('is-dn');await c.wait(170);b.classList.remove('is-dn')}
    function send(i){
      var y0=(nar?116:151)+i*32,x0=nar?46:52,x1=nar?18:24,y1=(nar?14:46)+97+i*30,w=i*70;
      return c.tween(1250+w,function(t){
        var q=Math.max(0,(t*(1250+w)-w)/1250),m=EV.ease(Math.min(1,q/.72));
        fly[i].style.transform='translate('+(x0+(x1-x0)*m)+'px,'+(y0+(y1-y0)*m)+'px)';
        fly[i].style.opacity=q<=0?0:Math.min(1,q*7,(1-q)*6);
      });
    }
    for(;;){
      if(!first)fill();
      await c.wait(first?700:1700);first=false;
      r.classList.add('is-sel');await c.wait(1000);
      await press(btn[0]);
      r.classList.add('is-go');fly.forEach(function(_,i){send(i)});
      await c.wait(850);
      for(var i=0;i<6;i++){rows[i].classList.add('is-in');cnt.textContent=(i+1)+(i?' candidatos':' candidato');await c.wait(90)}
      await c.wait(500);await press(btn[1]);
      var cell=[2,3].map(function(k){return rows.map(function(e){return e.children[k]})});
      await Promise.all([].concat.apply([],cell.map(function(col,k){return col.map(async function(s,j){await c.wait(80+k*240+j*90);s.classList.add('a');await c.wait(320);s.classList.add('b')})})));
      await c.wait(450);
      var dx=nar?348:224;
      await c.tween(850,function(t){trk.style.transform='translateX('+(-dx*EV.ease(t))+'px)'});
      r.classList.add('is-ag');await c.wait(430);
      r.classList.add('is-inf');rows.forEach(function(e){e.children[4].classList.add('a')});
      steps[0].classList.add('a');await c.wait(560);steps[0].classList.add('b');
      steps[1].classList.add('a');await c.wait(720);steps[1].classList.add('b');steps[2].classList.add('a');
      var done=0;
      await Promise.all(rows.map(async function(e,j){
        await c.wait(j*230);var z=e.children[4],em=z.lastChild,t=em.dataset.t;z.classList.remove('a');
        await c.tween(520,function(p){em.textContent=t.slice(0,Math.round(t.length*p))});
        an.textContent=(++done)+' de 6 candidatos';
      }));
      steps[2].classList.add('b');await c.wait(620);
      r.classList.remove('is-ag','is-inf');await c.wait(1700);
      r.classList.remove('is-sel','is-go');await c.wait(1000);
    }
  },{row:true,reset:fill});
  addEventListener('resize',function(){setTimeout(draw,60)});
})();

(function(){
  var r=document.querySelector('.ev-p2');if(!r)return;
  var NS='http://www.w3.org/2000/svg',q=function(s){return r.querySelector(s)},trk=q('.ev-p2-tk'),bar=q('.ev-p2-ft>i i'),msg=q('.ev-p2-ft em'),ink=['#c04685','#5b3fd0','#b4622a','#3f5fc2','#2f7d52','#0e7c86','#b03a7a'],nar=null;
  function add(g,t,o){var e=document.createElementNS(NS,t);for(var k in o)e.setAttribute(k,o[k]);q(g).appendChild(e);return e}
  function draw(){
    var m=r.classList.contains('is-nar');if(m===nar)return;nar=m;
    ['.ev-p2-l1','.ev-p2-l2','.ev-p2-l3'].forEach(function(s){q(s).textContent=''});
    var cx=m?200:260,y0=m?125:133,y1=m?131:141,hy=m?147:175,ty=m?161:191;
    for(var i=0;i<6;i++){
      var x=(m?[43.5,98.5,153.5,220,294,356.5]:[60,134,208,292,381,460])[i],d='M'+x+' '+y0+'V'+y1+'C'+x+' '+(y1+(hy-y1)*.62)+' '+cx+' '+(y1+.7)+' '+cx+' '+hy;
      add('.ev-p2-l1','path',{d:d});add('.ev-p2-l2','path',{d:d,stroke:ink[i],style:'animation-delay:'+(-i*.83%2.1)+'s'});
      add('.ev-p2-l3','circle',{cx:x,cy:y0,r:3.2});
    }
    add('.ev-p2-l1','path',{d:'M'+cx+' '+hy+'V'+ty});add('.ev-p2-l3','circle',{cx:cx,cy:ty,r:3.2});
    if(EV.reduced)q('.ev-p2-l2').style.display='none';
  }
  draw();addEventListener('resize',function(){setTimeout(draw,60)});
  if(EV.reduced){r.classList.add('is-end','is-off');bar.style.transform='none';msg.textContent='240 de 240 atendidas';return}
  var P=['Ana Solís','Luis Mora','Rosa Pinto','Iván Cruz','Marta León','Pedro Luna','Nora Vidal','Hugo Reyes','Eva Campos','Óscar Gil','Lucía Mena','Raúl Ortiz','Clara Soto','Diego Paz','Irene Rubio','Mario Lara','Julia Vera','Pablo Nieto','Sara Montes','Joel Ramos','Inés Duarte','Félix Aguilar','Alma Ríos','Bruno Salas','Tania Ibarra','Gael Fuentes'],
      C=['#5b3fc4','#b03a7a','#2f7d52','#3f5fc2','#b4531a','#2c7e92'],H=['9:00','9:30','10:00','10:30','11:00','11:30','12:00'],D=['Mañana','Jueves','Viernes'],base=trk.children[0],rows=[];
  trk.textContent='';
  P.forEach(function(n,i){
    var e=base.cloneNode(true),a=e.querySelector('.ev-av'),w=n.split(' ');
    a.textContent=w[0][0]+w[1][0];a.style.setProperty('--c',C[i%6]);e.querySelector('b').textContent=n;
    e.children[3].querySelector('em').textContent=D[(i/9)|0]+', '+H[i%7];trk.appendChild(e);rows.push(e);
  });
  r.classList.add('is-mv');
  function fill(){
    r.classList.remove('is-end','is-fd');rows.forEach(function(e){[1,2,3].forEach(function(k){e.children[k].classList.remove('is-ok')})});
    trk.style.transform='none';bar.style.transform='scaleX(0)';msg.textContent='Atendiendo 0 de 240';
  }
  EV.clock(r,async function(c){
    var N=P.length,vis=function(){return nar?1.4:2.4};
    for(;;){
      r.classList.remove('is-end');rows.forEach(function(e){[1,2,3].forEach(function(k){e.children[k].classList.remove('is-ok')})});
      trk.style.transform='none';bar.style.transform='scaleX(0)';msg.textContent='Atendiendo 0 de 240';
      await c.wait(320);r.classList.remove('is-fd');await c.wait(600);
      var max=N*30-(nar?62:93);
      await c.tween(10200,function(t){
        var f=t*(N+.6)-.2,off=Math.min(max,30*Math.max(0,f-1.15));
        trk.style.transform='translateY('+(-off)+'px)';
        for(var i=Math.max(0,(f|0)-3);i<=Math.min(N-1,f+1);i++)for(var k=0;k<3;k++)if(f>i+k*.42)rows[i].children[k+1].classList.add('is-ok');
        var p=EV.ease(t);bar.style.transform='scaleX('+p+')';msg.textContent='Atendiendo '+Math.round(240*p)+' de 240';
      });
      r.classList.add('is-end');msg.textContent='240 de 240 atendidas';
      await c.wait(2500);r.classList.add('is-fd');await c.wait(420);
    }
  },{row:true,reset:fill});
})();

(function(){
  var r=document.querySelector('.ev-p3');if(!r)return;
  var $=function(s){return[].slice.call(r.querySelectorAll(s))},it=$('.ev-p3-dr .ev-p3-c'),rows=$('.ev-p3-r'),fly=$('.ev-p3-f'),seg=r.querySelector('.ev-p3-sg'),cnt=r.querySelector('.ev-p3-ft span'),n=it.length,pos=0,gone=-1;
  function size(){seg.style.setProperty('--w0',seg.children[1].offsetWidth+'px');seg.style.setProperty('--w1',seg.children[2].offsetWidth+'px')}
  function put(){
    it.forEach(function(e,i){
      var d=((i-pos)%n+n)%n;if(d>n/2)d-=n;var a=Math.min(Math.abs(d),3.4);
      e.style.transform='translateY('+d*48+'px) scale('+(1-.05*a)+')';e.style.opacity=i===gone||Math.abs(d)>3.3?0:Math.max(0,1-.26*a);e.style.zIndex=9-Math.round(a);
    });
  }
  put();size();if(document.fonts)document.fonts.ready.then(size);addEventListener('resize',function(){setTimeout(size,60)});
  if(EV.reduced)return;
  var Y=function(k){return'translate(0px,'+k*40+'px)'};
  function fill(){
    pos=0;gone=-1;put();r.classList.remove('is-cus','is-lk');cnt.textContent='4 de 35+ pruebas';
    rows.forEach(function(e,k){e.classList.remove('is-dg');e.style.transition='';e.style.opacity=1;e.style.transform=Y(k)});
    fly.concat(it).forEach(function(e){e.classList.remove('is-pk')});fly.forEach(function(e){e.style.opacity=0});
  }
  EV.clock(r,async function(c){
    function turn(to,ms){var a=pos;return c.tween(ms,function(t){var p=t-1,s=1.1;pos=a+(to-a)*(p*p*((s+1)*p+s)+1);put()})}
    for(;;){
      await c.wait(1300);
      /* a tu medida: la tercera prueba sube al segundo lugar */
      r.classList.add('is-cus');await c.wait(260);
      rows[2].classList.add('is-dg');await c.wait(140);
      rows[2].style.transform=Y(1);rows[1].style.transform=Y(2);
      await c.wait(850);rows[2].classList.remove('is-dg');await c.wait(260);
      await turn(pos+n,1700);pos=0;await c.wait(100);
      /* se vacia la lista */
      await Promise.all([0,2,1,3].map(async function(k,j){await c.wait(j*70);var y=[0,80,40,120][k];
        await c.tween(430,function(t){rows[k].style.transition='none';rows[k].style.transform='translate('+290*t*t*t+'px,'+y+'px)'})}));
      rows.forEach(function(e){e.style.opacity=0});cnt.textContent='0 de 35+ pruebas';
      r.classList.remove('is-cus');await c.wait(260);
      for(var k=0;k<4;k++){
        var i=k*2,f=fly[k],nar=r.classList.contains('is-nar'),W=nar?440:540,x0=W+14-(nar?186:244)+14,y0=140,x1=54,y1=38+k*40+4;
        await c.wait(220);it[i].classList.add('is-pk');r.classList.add('is-lk');await c.wait(520);
        f.classList.add('is-pk');gone=i;put();r.classList.remove('is-lk');
        await c.tween(560,function(t){var q=EV.ease(t);f.style.opacity=1;f.style.transform='translate('+(x0+(x1-x0)*q)+'px,'+(y0+(y1+48-y0)*q)+'px) scale('+(1-.03*q)+')'});
        rows[k].style.opacity=1;cnt.textContent=(k+1)+' de 35+ pruebas';rows[k].style.transform=Y(k);
        await c.tween(240,function(t){f.style.opacity=1-t});
        f.classList.remove('is-pk');it[i].classList.remove('is-pk');gone=-1;
        var a=it[i];a.style.opacity=0;
        await turn(k<3?i+2:n,k<3?760:1000);if(k===3)pos=0;
      }
      rows.forEach(function(e){e.style.transition=''});
    }
  },{row:true,reset:fill});
})();

(function(){
  var st=document.querySelector('.ev-rd');if(!st)return;
  var $=function(s){return[].slice.call(st.querySelectorAll(s))},
      hits=$('.ev-rd-e'),quiet=$('.ev-rd-q'),chips=$('.ev-rd-c'),rows=$('.ev-rd-r'),sw=st.querySelector('.ev-rd-sw'),
      list=st.querySelector('.ev-rd-list'),cnt=st.querySelector('.ev-rd-cnt'),TURN=3500,A0=27,LOOP=10500,order=[],gone=0,
      Q=[[[31,272.4,'38%'],[279.2,388.9,'52%'],[146,268,'44%'],[293.9,267.8,'61%'],[244.3,322.2,'47%']],
         [[410,264,'55%'],[189.9,390.8,'41%'],[173.1,309.6,'58%'],[353.3,285.4,'36%'],[101.6,390.8,'49%']],
         [[92,300,'46%'],[262,372,'39%'],[392,318,'57%'],[196,282,'43%'],[318,344,'51%']]],
      ev=[];
  function when(x,y){var b=Math.atan2(x-234,234-y)*180/Math.PI;return((b-A0+720)%360)/360*TURN}
  function at(t,f){ev.push([t,f])}
  function off(){hits.concat(quiet).forEach(function(d){d.classList.add('is-off');d.classList.remove('is-hit','is-z')})}
  function place(w){
    Q[w].forEach(function(q,i){var d=quiet[i];d.style.left=q[0]/4.68+'%';d.style.top=q[1]/4.68+'%';d.lastChild.textContent=q[2]});
  }
  function show(w){quiet.concat(hits.slice(w*2,w*2+2)).forEach(function(d){d.classList.remove('is-off')})}
  function lay(){var s=st.classList.contains('is-nar')?37:36;order.forEach(function(r,i){r.style.transform='translateY('+i*s+'px)';r.classList.toggle('is-in',s===36||i<3)})}
  function land(i){
    order.unshift(rows[i]);list.classList.add('is-has');rows[i].getBoundingClientRect();rows[i].classList.add('is-in');lay();
    cnt.textContent=order.length;cnt.animate([{transform:'none'},{transform:'scale(1.25)'},{transform:'none'}],{duration:350,easing:'ease-out'});
  }
  function hit(i){
    var d=hits[i],c=chips[i],nar=st.classList.contains('is-nar'),R=nar?[8,-176,384]:[26,-214,468],
        x=R[0]+R[2]*parseFloat(d.style.left)/100,y=R[1]+R[2]*parseFloat(d.style.top)/100,w=c.offsetWidth/2,
        x0=x<150?x+24+w:x-24-w,tx=nar?62:74,ty=nar?214:253;
    function p(a,b,s){return'translate('+(a-w)+'px,'+(b-15)+'px) scale('+s+')'}
    d.classList.add('is-hit');
    d.firstChild.animate([{opacity:.9,transform:'scale(1)'},{opacity:0,transform:'scale(3.4)'}],{duration:800,easing:'cubic-bezier(.2,.7,.3,1)'});
    c.animate([{opacity:0,transform:p(x0,y,.45)},{opacity:1,transform:p(x0,y,1.07),offset:.2},{opacity:1,transform:p(x0,y,1),offset:.32},{opacity:1,transform:p(x0,y,1),offset:.39,easing:'cubic-bezier(.4,0,.7,1)'},
      {opacity:1,transform:p((x0+tx)/2,Math.min(y,ty)+(ty-y)*.32,.94),offset:.7,easing:'cubic-bezier(.3,0,.6,1)'},{opacity:1,transform:p(tx+(x0-tx)*.04,ty-6,.86),offset:.9},{opacity:0,transform:p(tx,ty,.85)}],{delay:50,duration:700});
  }
  addEventListener('resize',function(){requestAnimationFrame(function(){if(!gone)lay()})});
  function zero(){gone=0;off();place(0);show(0);order=[];rows.forEach(function(r){r.style.transform='';r.classList.remove('is-in')});cnt.textContent=0;list.classList.remove('is-has')}
  function fill(){
    zero();off();place(1);show(1);hits.slice(2).forEach(function(d){d.classList.add('is-hit')});quiet.forEach(function(d){d.classList.add('is-z')});
    chips.forEach(function(c){c.getAnimations().forEach(function(a){a.cancel()})});
    sw.style.transform='rotate(222deg)';order=[rows[3],rows[2],rows[1],rows[0]];order.forEach(function(r){r.classList.add('is-in')});
    list.classList.add('is-has');cnt.textContent=4;lay();
  }
  if(EV.reduced){fill();requestAnimationFrame(lay);return}
  at(0,zero);
  [0,1,2].forEach(function(w){
    if(w)at(w*TURN-262,function(){place(w)}),at(w*TURN-95,function(){show(w)});
    Q[w].forEach(function(q,i){at(w*TURN+when(q[0],q[1]),function(){quiet[i].classList.add('is-z')})});
    if(w<2)[0,1].forEach(function(k){
      var i=w*2+k,d=hits[i],t=w*TURN+when(parseFloat(d.style.left)*4.68,parseFloat(d.style.top)*4.68);
      at(t,function(){hit(i)});at(t+800,function(){land(i)});
    });
    at(w*TURN+2988,off);
  });
  at(9700,function(){gone=1;rows.forEach(function(r){r.classList.remove('is-in')})});
  at(10180,function(){list.classList.remove('is-has');cnt.textContent=0});
  ev.sort(function(a,b){return a[0]-b[0]});
  EV.clock(st,async function(c){
    for(var a=8900;;a=0){
      var i=0;while(i<ev.length&&ev[i][0]<a)i++;
      await c.tween(LOOP-a,function(p){
        var t=a+(LOOP-a)*p;while(i<ev.length&&ev[i][0]<=t)ev[i++][1]();
        sw.style.transform='rotate('+(A0+t/TURN*360)%360+'deg)';
      });
    }
  },{row:true,reset:fill});
})();

(function(){
  var st=document.querySelector('.ev-pu');if(!st)return;
  var $=function(s){return[].slice.call(st.querySelectorAll(s))},q=function(s){return st.querySelector(s)},art=st.parentNode,
      rows=$('.ev-pu-r'),tiles=$('.ev-pu-p'),segs=$('.ev-pu-ev i'),next=$('.ev-pu-nx>span'),upd=$('.ev-pu-pt>span'),
      total=q('.ev-pu-sz b'),back=q('.ev-pu-j'),num=back.querySelector('b'),sum=q('.ev-pu-ms'),avg=sum.querySelector('b'),bar=sum.querySelector('i'),lines=$('.ev-pu-l'),LOOP=10954,order,ev=[],lit=-1;
  function fit(){
    var w=art.clientWidth,h=art.clientHeight,nar=w<420;
    st.classList.toggle('is-nar',nar);
    st.style.setProperty('--k',nar?Math.min(w/400,h/320):Math.min((w-36)/580,(h-36)/309.5));
  }
  function pct(u){u=1-Math.pow(1-u,3);var v=Math.round(55+36*u);avg.textContent=v+'%';bar.style.transform='scaleX('+(.55+.36*u)+')'}
  function only(a,i){a.forEach(function(e,j){e.classList.toggle('is-on',i===j)})}
  function lay(){order.forEach(function(r,i){rows[r].style.setProperty('--y',i*(st.classList.contains('is-nar')?40:44)+'px')})}
  function state(r,s){only([].slice.call(rows[r].querySelectorAll('.ev-pu-s i')),s)}
  function reset(){
    order=[0,1,2,3];
    rows.forEach(function(r,i){r.classList.toggle('is-out',i>3);r.classList.remove('is-new','is-dim');if(i>3)r.style.setProperty('--y','-44px');state(i,0)});
    lay();tiles.forEach(function(t){t.classList.remove('is-act','is-ok')});sum.classList.remove('is-ok');
    segs.forEach(function(s){s.classList.remove('is-on')});only(next,0);only(upd,0);total.textContent=124;pct(0);num.textContent=0;back.classList.add('is-z');
  }
  function add(r){return function(){
    order.unshift(r);rows[r].classList.remove('is-out');rows[r].classList.add('is-new');lay();
    setTimeout(function(){state(r,1)},200);
  }}
  function at(t,f){ev.push([t,f])}
  function light(k){if(k===lit)return;lit=k;lines.forEach(function(s){only([].slice.call(s.querySelectorAll('.ev-pu-h')),k)})}
  function tick(t){
    if(t>=555&&t<4300)num.textContent=Math.round(18*Math.min(1,(t-555)/3595));
    if(t>=4587&&t<6300)total.textContent=124+Math.round(18*Math.min(1,(t-4587)/1551));
    if(t>=6205&&t<7400)pct(Math.min(1,(t-6205)/900));
    var k=t>=4154&&t<5905?Math.floor((t-4154)/350.2):-1;light(k);
    lines.forEach(function(s){
      var c=s.querySelector('.ev-pu-c');if(k<0||k>4){c.style.opacity=0;return}
      var p=s.querySelectorAll('.ev-pu-w')[k],u=(t-4154)/350.2-k,o=p.getPointAtLength(p.getTotalLength()*u*u*(3-2*u));
      c.style.opacity=1;c.setAttribute('transform','translate('+o.x+' '+o.y+')');
    });
  }
  function refit(){fit();lay()}
  fit();reset();addEventListener('resize',refit);if(window.ResizeObserver)new ResizeObserver(refit).observe(art);
  function fill(){
    reset();light(-1);lines.forEach(function(s){s.querySelector('.ev-pu-c').style.opacity=0});
    order=[5,4,0,2];[1,3].forEach(function(r){rows[r].classList.add('is-out')});[4,5].forEach(function(r){rows[r].classList.remove('is-out');state(r,1)});lay();
    tiles.forEach(function(t){t.classList.add('is-ok')});sum.classList.add('is-ok');segs.forEach(function(s){s.classList.add('is-on')});
    only(upd,2);total.textContent=142;pct(1);num.textContent=18;back.classList.remove('is-z');
  }
  if(EV.reduced){fill();return}
  at(0,reset);
  at(555,function(){segs[0].classList.add('is-on');back.classList.remove('is-z')});
  at(1055,add(4));
  at(1755,function(){segs[1].classList.add('is-on');only(next,1)});
  at(1955,function(){rows[1].classList.add('is-dim');state(1,2)});
  at(2655,function(){rows[1].classList.add('is-out');order.splice(order.indexOf(1),1);lay()});
  at(2954,function(){segs[2].classList.add('is-on');only(next,2)});
  at(3455,add(5));
  at(4154,function(){only(next,3);only(upd,1)});
  tiles.forEach(function(t,i){
    at(4504+i*350,function(){t.classList.add('is-act')});
    at(4804+i*350,function(){t.classList.remove('is-act');t.classList.add('is-ok')});
  });
  at(4505,function(){[4,5].forEach(function(r){rows[r].classList.remove('is-new');state(r,0)})});
  at(6205,function(){sum.classList.add('is-ok')});
  at(6254,function(){only(upd,2);only(next,0)});
  at(6354,function(){segs.forEach(function(s){s.classList.remove('is-on')});back.classList.add('is-z')});
  ev.sort(function(a,b){return a[0]-b[0]});
  EV.clock(st,async function(c){
    for(var a=10100;;a=0){
      var i=0;while(i<ev.length&&ev[i][0]<a)i++;
      await c.tween(LOOP-a,function(p){
        var t=a+(LOOP-a)*p;while(i<ev.length&&ev[i][0]<=t)ev[i++][1]();tick(t);
      });
    }
  },{row:true,reset:fill});
})();

(function(){
  var st=document.querySelector('.ev-nb');if(!st)return;
  var $=function(s){return[].slice.call(st.querySelectorAll(s))},q=function(s){return st.querySelector(s)},
      rows=$('.ev-nb-body .ev-nb-r'),ents=$('.ev-nb-le'),base=ents.pop(),big=q('.ev-nb-bal b'),num=big.firstChild,stat=q('.ev-nb-bar em'),
      foot=$('.ev-nb-ft b'),coin=q('.ev-nb-coin'),V=[92,84,78,95,81],LOOP=13000,ev=[],led,done;
  function at(t,f){ev.push([t,f])}
  function lay(){led.forEach(function(e,i){e.classList.add('is-in');e.classList.toggle('is-old',led.length>2&&i===2);e.style.transform='translateY('+i*24+'px)'})}
  function count(){foot[0].textContent=done;foot[0].nextSibling.data=done===1?' completa · ':' completas · ';foot[1].textContent=5-done;foot[2].textContent=done*20+'%';num.textContent=12+done}
  function bar(r,v){r.querySelector('.ev-nb-tk i').style.transform=v?'translateX('+(v-100)+'%)':''}
  function reset(){
    done=0;led=[base];ents.forEach(function(e){e.classList.remove('is-in','is-old');e.style.transform=''});base.classList.remove('is-old');lay();count();
    rows.forEach(function(r){r.classList.remove('is-run','is-two','is-fin','is-pop');bar(r,0)});stat.textContent='En curso';st.classList.remove('is-done','is-fade');big.classList.remove('is-hot');
  }
  function fin(i){
    var r=rows[i];r.classList.remove('is-run','is-two');r.classList.add('is-fin');bar(r,V[i]);r.querySelector('em').textContent=V[i]+'%';
    done++;count();led.unshift(ents[i]);lay();
  }
  function end(){stat.textContent='Listo';st.classList.add('is-done')}
  function run(i){return function(){rows[i].classList.add('is-run');bar(rows[i],V[i]*.55)}}
  function pos(e){var a=st.getBoundingClientRect(),b=e.getBoundingClientRect(),k=a.width/st.offsetWidth;return[(b.left+b.width/2-a.left)/k-9,(b.top+b.height/2-a.top)/k-9]}
  function side(){var a=st.getBoundingClientRect(),k=a.width/st.offsetWidth,g=document.createRange();g.selectNodeContents(big);var b=g.getBoundingClientRect();return[(b.right-a.left)/k+7,(b.top+b.height/2-a.top)/k-9]}
  function fly(i){return function(){
    var a=side(),b=pos(rows[i].querySelector('.ev-nb-q')),K=[];
    for(var n=0;n<=12;n++){var u=n/12,e=u*u*(3-2*u),s=u<.15?.5+u/.15*.6:u>.85?1.1-(u-.85)/.15*.5:1.1;
      K.push({transform:'translate('+(a[0]+(b[0]-a[0])*e)+'px,'+(a[1]+(b[1]-a[1])*e-Math.sin(u*Math.PI)*34)+'px) scale('+s+') rotate('+u*180+'deg)',opacity:n===0||n===12?0:1})}
    coin.animate(K,{duration:600});big.classList.add('is-hot');
  }}
  reset();
  function fill(){reset();coin.getAnimations().forEach(function(a){a.cancel()});rows.forEach(function(r,i){fin(i)});end()}
  if(EV.reduced){fill();return}
  at(0,reset);
  [[0,345,1045],[1,1545,2245],[3,4945,5645]].forEach(function(p){at(p[1],run(p[0]));at(p[2],function(){fin(p[0])})});
  [[2,2745,3445,4046,4645,5095],[4,6145,6845,7445,8045,8495]].forEach(function(p){
    var r=rows[p[0]];
    at(p[1],run(p[0]));at(p[2],function(){r.classList.add('is-two');bar(r,V[p[0]]*.85)});at(p[3],fly(p[0]));
    at(p[4],function(){fin(p[0]);r.classList.add('is-pop')});at(p[5],function(){r.classList.remove('is-pop');big.classList.remove('is-hot')});
  });
  at(8245,end);at(11745,function(){st.classList.add('is-fade')});at(12145,reset);
  ev.sort(function(a,b){return a[0]-b[0]});
  EV.clock(st,async function(c){
    for(var a=11000;;a=0){
      var i=0;while(i<ev.length&&ev[i][0]<a)i++;
      await c.tween(LOOP-a,function(p){
        var t=a+(LOOP-a)*p;while(i<ev.length&&ev[i][0]<=t)ev[i++][1]();
      });
    }
  },{row:true,reset:fill});
})();

(function(){
  var s=document.getElementById('videos');if(!s)return;
  var tv=s.querySelector('.ev-vt'),f=[].slice.call(s.querySelectorAll('.ev-vi')),p=[].slice.call(tv.querySelectorAll('.ev-tv-s>img,.ev-vt-c')),t;
  function ver(i){
    p.forEach(function(x,k){x.classList.toggle('is-on',k===i)});
    if(!tv.classList.contains('is-video')){
      tv.classList.add('is-video');
      if(!EV.reduced){tv.classList.add('is-nieve');clearTimeout(t);t=setTimeout(function(){tv.classList.remove('is-nieve')},420)}
    }
  }
  function apagar(){tv.classList.remove('is-video','is-nieve');f[0].classList.remove('is-on')}
  f.forEach(function(a,i){
    a.addEventListener('mouseenter',function(){ver(i)});a.addEventListener('focus',function(){ver(i)});
    a.addEventListener('mouseleave',apagar);a.addEventListener('blur',apagar);
  });
  function uno(){ver(0);f[0].classList.add('is-on')}
  tv.addEventListener('mouseenter',uno);tv.addEventListener('focus',uno);tv.addEventListener('mouseleave',apagar);tv.addEventListener('blur',apagar);
  EV.inView(s,function(){s.classList.add('is-vivo')},function(){s.classList.remove('is-vivo')},{threshold:.02});
})();

(function(){
  var l=[].slice.call(document.querySelectorAll('.ev-fa-q li'));if(!l.length)return;
  var m=matchMedia('(max-width:767px)');
  function pon(li,o){li.classList.toggle('is-open',o);li.querySelector('button').setAttribute('aria-expanded',o)}
  if(m.matches)pon(l[0],false);
  l.forEach(function(li){li.querySelector('button').addEventListener('click',function(){
    var o=!li.classList.contains('is-open');
    if(o&&!m.matches)l.forEach(function(x){if(x!==li)pon(x,false)});
    pon(li,o);
  })});
})();

(function(){
  var m=matchMedia('(max-width:767px)'),b=[].slice.call(document.querySelectorAll('.ev-ft__col h2 button'));
  function pon(){b.forEach(function(x){if(m.matches){x.removeAttribute('tabindex');x.setAttribute('aria-expanded',x.closest('.ev-ft__col').classList.contains('is-open'))}else{x.tabIndex=-1;x.removeAttribute('aria-expanded')}})}
  b.forEach(function(x){x.addEventListener('click',function(){if(!m.matches)return;var o=x.closest('.ev-ft__col').classList.toggle('is-open');x.setAttribute('aria-expanded',o)})});
  pon();(m.addEventListener||m.addListener).call(m,'change',pon);
})();
