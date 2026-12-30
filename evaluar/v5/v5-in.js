/* planes, directorio y notas: movimiento solo a la vista, buscador y filtros */
(function(){
  var L=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var llano=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()};
  L('.ev-d2-ph,.ev-d2-pg,.ev-d2-dh').forEach(function(s){
    if(EV.reduced)return;
    EV.inView(s,function(){s.classList.add('is-vivo')},function(){s.classList.remove('is-vivo')},{threshold:.01});
  });
  var dice=function(r,n,uno,varios){r.textContent=n+' '+(n===1?uno:varios)};
  L('[data-d2-dir]').forEach(function(d){
    var its=L('.ev-d2-it',d).map(function(e){return{e:e,q:llano(e.dataset.q),f:e.dataset.f?e.dataset.f.split(' '):[]}}),
      q=d.querySelector('input[type=search]'),cs=L('.ev-d2-op input',d),ult=d.querySelector('.ev-d2-ul'),vac=d.querySelector('.ev-d2-va'),gr=d.querySelector('.ev-d2-gr'),mas=d.querySelector('.ev-d2-vm'),di=d.querySelector('[role=status]'),todo=false;
    if(matchMedia('(max-width:991px)').matches)L('.ev-d2-ac[open]',d).forEach(function(a){a.open=false});
    function pasa(it,pal,sin){
      if(!pal.every(function(p){return it.q.indexOf(p)>-1}))return false;
      var g={};
      cs.forEach(function(c){if(c.checked&&c.dataset.g!==sin)(g[c.dataset.g]=g[c.dataset.g]||[]).push(c.value)});
      return Object.keys(g).every(function(k){return g[k].some(function(v){return it.f.indexOf(v)>-1})});
    }
    function pinta(){
      var pal=llano(q.value).split(/\s+/).filter(Boolean),n=0;
      its.forEach(function(it){var v=pasa(it,pal);it.e.hidden=!v;if(v)n++;it.e.classList.toggle('is-mas',v&&!todo&&n>12)});
      cs.forEach(function(c){
        var k=its.filter(function(it){return it.f.indexOf(c.value)>-1&&pasa(it,pal,c.dataset.g)}).length,o=c.parentNode;
        o.querySelector('.ev-d2-on').textContent=k;o.classList.toggle('is-cero',!k&&!c.checked);
      });
      L('.ev-d2-ac',d).forEach(function(a){var m=L('input:checked',a).length,s=a.querySelector('.ev-d2-ns');s.hidden=!m;s.textContent=m});
      if(ult){ult.setAttribute('data-3',n%3);ult.setAttribute('data-2',n%2)}
      vac.hidden=n>0;gr.hidden=!n;mas.hidden=todo||n<13;dice(di,n,d.dataset.uno,d.dataset.varios);
    }
    function limpia(){q.value='';cs.forEach(function(c){c.checked=false});todo=false;pinta()}
    q.addEventListener('input',pinta);cs.forEach(function(c){c.addEventListener('change',pinta)});
    L('.ev-d2-lp,.ev-d2-lp2',d).forEach(function(b){b.addEventListener('click',function(){limpia();if(b.classList.contains('ev-d2-lp2'))q.focus()})});
    mas.addEventListener('click',function(){var s=its.filter(function(i){return i.e.classList.contains('is-mas')})[0];todo=true;pinta();var a=s&&s.e.querySelector('a');if(a)a.focus({preventScroll:true})});
    if(q.value||cs.some(function(c){return c.checked}))pinta();
  });
  L('[data-d2-posts] .ev-d2-ps').forEach(function(d){
    var its=L('.ev-d2-pq',d).map(function(e){return{e:e,q:llano(e.dataset.q),t:e.classList.contains('is-top')}}),q=d.querySelector('input'),vac=d.querySelector('.ev-d2-va'),gr=d.querySelector('.ev-d2-ga'),mas=d.querySelector('.ev-d2-vm'),di=d.querySelector('[role=status]'),todo=false;
    function pinta(){
      var pal=llano(q.value).split(/\s+/).filter(Boolean),n=0;
      its.forEach(function(it){var v=pal.length?pal.every(function(p){return it.q.indexOf(p)>-1}):!it.t;it.e.hidden=!v;if(v)n++;it.e.classList.toggle('is-mas',v&&!todo&&n>6)});
      vac.hidden=n>0;gr.hidden=!n;mas.hidden=todo||n<7;if(pal.length)dice(di,n,'nota','notas');else di.textContent='';
    }
    q.addEventListener('input',pinta);
    d.querySelector('.ev-d2-lp2').addEventListener('click',function(){q.value='';pinta();q.focus()});
    mas.addEventListener('click',function(){todo=true;pinta()});
    if(q.value)pinta();
  });
})();

/* integraciones, por qué Evaluar, países y ventana del catálogo */
(function(){
  var D=document,q=function(s,c){return[].slice.call((c||D).querySelectorAll(s))},R=window.EV&&EV.reduced;
  function llano(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  q('[data-d3-vivo]').forEach(function(s){EV.inView(s,function(){s.classList.add('is-vivo')},function(){s.classList.remove('is-vivo')},{threshold:.01})});
  /* los adornos de las bandas se corren para no tapar el título */
  function adorna(){q('.ev-d3-banda .ev-q-deco').forEach(function(o){var b=o.parentNode,h=b.querySelector('.ev-d3-cab h2'),w=b.querySelector('.ev-w');if(!h)return;var r=D.createRange();r.selectNodeContents(h);var m=b.offsetWidth/2,d=Math.max(0,r.getBoundingClientRect().right-m+46-317);o.style.setProperty('--dx',d.toFixed(0)+'px');o.classList.toggle('sin-px',396+d+64>w.offsetWidth/2)})}
  adorna();addEventListener('resize',adorna);addEventListener('load',adorna);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(adorna);
  /* flechas, inicio y fin en cualquier grupo de pestañas */
  function flechas(T,ir){T.forEach(function(b,i){b.addEventListener('click',function(){ir(i,true)});b.addEventListener('keydown',function(e){
    var n={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:T.length-1}[e.key];if(n===undefined)return;e.preventDefault();n=(n+T.length)%T.length;ir(n,true);T[n].focus()})})}
  /* ventana de sistemas: cada pestaña cuenta su recorrido; al tocar una deja de turnarse sola */
  q('[data-d3-win]').forEach(function(w){
    var T=q('[role=tab]',w),P=q('[role=tabpanel]',w),F=q('.ev-d3-wt tbody tr',w),id=[],k=0,manual=false,viva=false;
    function luego(f,t){id.push(setTimeout(f,t))}
    function corta(){id.forEach(clearTimeout);id=[]}
    function todo(){q('.ev-d3-gl,li,.ev-d3-fin',P[k]).forEach(function(n){n.classList.add('se-ve')});F.forEach(function(f){f.classList.remove('es-t');f.classList.add('ya')});w.classList.remove('va')}
    function ir(i,mano){
      corta();k=i;if(mano)manual=true;
      T.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});P.forEach(function(p,j){p.classList.toggle('is-on',j===i)});
      if(R){todo();return}
      var L=q('.ev-d3-gl,li,.ev-d3-fin',P[i]);L.forEach(function(n){n.classList.remove('se-ve')});F.forEach(function(f){f.classList.remove('ya','es-t')});w.classList.add('va');
      L.forEach(function(n,j){if(j<L.length-1)luego(function(){n.classList.add('se-ve')},250+j*520)});
      var t=250+(L.length-2)*520;F.forEach(function(f,j){luego(function(){f.classList.add('es-t')},t+j*330);luego(function(){f.classList.remove('es-t');f.classList.add('ya')},t+520+j*330)});
      t+=520+F.length*330;luego(function(){L[L.length-1].classList.add('se-ve');w.classList.remove('va')},t);
      if(!manual)luego(function(){ir((i+1)%T.length)},t+4200);
    }
    if(!R)w.classList.add('anima');else todo();
    flechas(T,ir);w.addEventListener('focusin',function(){manual=true});
    EV.inView(w,function(){if(!viva){viva=true;ir(k)}},function(){viva=false;corta();todo()},{threshold:.15});
  });
  /* preguntas de la página: el panel solo abre respuestas que ya están escritas abajo */
  var L=q('#preguntas .ev-fa-q li');
  function abre(li){
    var b=li.querySelector('button');if(!li.classList.contains('is-open'))b.click();
    setTimeout(function(){var y=b.getBoundingClientRect().top+scrollY-innerHeight*.32;scrollTo({top:y,behavior:R?'auto':'smooth'});b.focus({preventScroll:true});li.classList.remove('es-hallada');void li.offsetWidth;li.classList.add('es-hallada')},R?0:60)}
  q('[data-d3-faq]').forEach(function(a){a.addEventListener('click',function(e){var li=L[a.dataset.d3Faq-1];if(!li)return;e.preventDefault();e.stopPropagation();abre(li)})});
  q('[data-d3-preg]').forEach(function(f){
    var i=f.querySelector('input'),b=f.querySelector('button'),r=f.querySelector('[role=status]');
    var VACIAS=' que como para por con los las una uno unos del sus tus mis mas hay esta este esto eso ese son ser fue pero sin sobre cual cuales quien cuando donde evaluar puedo puede pueden tengo tiene quiero ',SIN={precio:'cuest',costo:'cuest',cuanto:'cuest',pyme:'250',pymes:'250',sap:'sistema',buk:'sistema',workday:'sistema',reutilizar:'reutiliz',repetir:'volver',error:'equivoc',falla:'equivoc',barato:'cuest',separado:'separad'};
    var T=L.map(function(li){return{q:llano(li.querySelector('h3,button').textContent),a:llano(li.querySelector('.ev-fa-a').textContent),li:li}});
    i.addEventListener('input',function(){b.disabled=!i.value.trim();r.textContent=''});
    f.addEventListener('submit',function(e){e.preventDefault();var v=i.value.trim();if(!v)return;
      var P=llano(v).split(/[^a-z0-9ñ]+/).filter(function(p){return p.length>2&&VACIAS.indexOf(' '+p+' ')<0}).map(function(p){return SIN[p]||(p.length>5?p.slice(0,-2):p)}),m=null,n=0;
      T.forEach(function(t){var s=0;P.forEach(function(p){if(t.q.indexOf(p)>=0)s+=3;else if(t.a.indexOf(p)>=0)s+=1});if(s>n){n=s;m=t}});
      if(m&&n>1){r.textContent='Abrimos la respuesta más parecida, más abajo.';abre(m.li)}
      else{r.textContent='No tenemos esa respuesta escrita aquí. ';var a=D.createElement('a');a.href='#agendar';a.setAttribute('data-book','');a.setAttribute('data-book-src','buscador');a.textContent='Pregúntala en una demo';r.appendChild(a)}});
  });
  q('[data-d3-busca]').forEach(function(a){a.addEventListener('click',function(e){var i=D.querySelector('#buscar input');if(!i)return;e.preventDefault();e.stopPropagation();var r=i.getBoundingClientRect();if(r.top<140||r.bottom>innerHeight-40)scrollTo({top:r.top+scrollY-innerHeight*.45,behavior:R?'auto':'smooth'});i.focus({preventScroll:true})})});
  q('[data-d3-mas]').forEach(function(b){var c=D.getElementById(b.getAttribute('aria-controls'));b.addEventListener('click',function(){
    var o=c.hidden;c.hidden=!o;b.setAttribute('aria-expanded',o);b.firstChild.textContent=o?'Ocultar la comparación completa':'Ver la comparación completa';if(o)scrollTo({top:c.getBoundingClientRect().top+scrollY-90,behavior:R?'auto':'smooth'});dispatchEvent(new Event('resize'))})});
  /* países: pestañas, buscador y mapa cambian la misma ficha */
  q('[data-d3-paises]').forEach(function(s){
    var T=q('[role=tab]',s),O=q('[role=option]',s),F=q('.ev-d3-pf>div',s),i=s.querySelector('input'),l=s.querySelector('[role=listbox]'),m=s.querySelector('.ev-d3-mp'),a=-1;
    function pon(k){
      var hay=T.some(function(b){return b.dataset.k===k});
      T.forEach(function(b,j){var o=b.dataset.k===k;b.setAttribute('aria-selected',o);b.tabIndex=o||(!hay&&!j)?0:-1});F.forEach(function(f){f.hidden=f.dataset.k!==k});
      m.classList.toggle('con-uno',!!k);q('[data-k]',m).forEach(function(p){p.classList.toggle('es-act',p.dataset.k===k)})}
    function vis(){return O.filter(function(o){return!o.hidden})}
    function lista(o){l.hidden=!o;i.setAttribute('aria-expanded',o);if(!o){a=-1;marca()}}
    function marca(){O.forEach(function(o){o.setAttribute('aria-selected',false)});var v=vis()[a];if(v){v.setAttribute('aria-selected',true);i.setAttribute('aria-activedescendant',v.id);v.scrollIntoView({block:'nearest'})}else i.removeAttribute('aria-activedescendant')}
    function filtra(){var t=llano(i.value.trim());O.forEach(function(o){o.hidden=t&&llano(o.textContent).indexOf(t)<0});a=vis().length&&t?0:-1;marca();lista2()}
    function lista2(){var o=vis().length>0;l.hidden=!o;i.setAttribute('aria-expanded',o)}
    function elige(o){i.value=o.textContent;pon(o.dataset.k);lista(false)}
    flechas(T,function(j){i.value='';pon(T[j].dataset.k)});
    i.addEventListener('focus',filtra);i.addEventListener('input',function(){filtra();if(!i.value.trim())pon('')});
    i.addEventListener('keydown',function(e){var n=vis().length;
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(l.hidden)filtra();else if(n){a=(a+(e.key==='ArrowDown'?1:n-1)+(a<0&&e.key==='ArrowUp'?1:0))%n;marca()}}
      else if(e.key==='Enter'){e.preventDefault();if(vis()[a])elige(vis()[a])}
      else if(e.key==='Escape'&&!l.hidden){e.stopPropagation();lista(false)}});
    i.addEventListener('blur',function(){setTimeout(function(){lista(false)},120)});
    O.forEach(function(o){o.addEventListener('mousedown',function(e){e.preventDefault();elige(o)})});
    m.addEventListener('click',function(e){var p=e.target.closest('path[data-k]');if(p){i.value='';pon(p.dataset.k)}});
  });
  /* ventana del catálogo */
  var w=D.querySelector('[data-d3-pruebas]');if(!w||!w.showModal)return;
  var en=w.querySelector('input'),se=q('select',w),filas=q('tr[data-q]',w),av=w.querySelector('[role=status]'),va=w.querySelector('.ev-d3-vc'),tw=w.querySelector('.ev-d3-tw'),origen=null,tt=0;
  function filtra(){var t=llano(en.value.trim()).split(/\s+/),n=0;
    filas.forEach(function(f){var x=llano(f.dataset.q),o=t.every(function(p){return x.indexOf(p)>=0})&&(!se[0].value||f.dataset.f===se[0].value)&&(!se[1].value||f.dataset.m===se[1].value);f.hidden=!o;n+=o});
    q('tbody[data-g]',w).forEach(function(g){g.hidden=!g.querySelector('tr[data-q]:not([hidden])')});va.hidden=n>0;tw.scrollTop=0;av.textContent=n===1?'1 prueba':n+' pruebas'}
  function abrirV(o){clearTimeout(tt);origen=o;en.value='';se.forEach(function(s){s.selectedIndex=0});filtra();w.showModal();D.documentElement.style.overflow='hidden';void w.offsetWidth;w.classList.add('is-in');if(matchMedia('(hover:hover)').matches)en.focus({preventScroll:true})}
  function cierraV(sinFoco){if(!w.open)return;w.classList.remove('is-in');tt=setTimeout(function(){w.close();D.documentElement.style.overflow='';if(!sinFoco&&origen)origen.focus({preventScroll:true})},R?0:260)}
  q('[data-d3-abre]').forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();abrirV(a)})});
  en.addEventListener('input',filtra);se.forEach(function(s){s.addEventListener('change',filtra)});
  w.addEventListener('cancel',function(e){e.preventDefault();cierraV()});
  w.addEventListener('mousedown',function(e){if(e.target===w)cierraV()});
  /* el formulario de demo vive fuera de la ventana: primero se cierra y luego abre */
  w.addEventListener('click',function(e){if(e.target.closest('[data-d3-cierra]'))return cierraV();
    if(e.target.closest('[data-book]')){clearTimeout(tt);w.classList.remove('is-in');w.close();D.documentElement.style.overflow=''}},true);
})();

/* Movimiento de las pantallas KIT-A: arranca lleno, solo a la vista, y con movimiento reducido queda terminado. */
(function(){
  if(!window.EV||!EV.clock)return;
  var A=function(r,s){return [].slice.call(r.querySelectorAll(s))},vis=function(l){return l.filter(function(e){return e.offsetHeight>0})};
  var cls=function(e,c,y){if(e)e.classList.toggle(c,y)};
  function numero(b,p){if('f' in b.dataset)return;var n=+b.dataset.n*p;b.textContent=(b.dataset.d?n.toFixed(+b.dataset.d):Math.round(n)+'%')}
  function escribe(c,el,txt,ms){return c.tween(ms||Math.min(1500,300+txt.length*45),function(p){el.textContent=p<1?txt.slice(0,Math.round(txt.length*p)):txt})}
  async function filas(c,r,ms){
    for(;;){
      await c.wait(2200);var l=vis(A(r,'.ev-ka-r'));
      for(var i=0;i<l.length;i++){
        l[i].classList.add('is-hl','is-ld');await c.wait(ms);l[i].classList.remove('is-ld');await c.wait(260);l[i].classList.remove('is-hl');
      }
      await c.wait(2600);
    }
  }
  var S={
    tabla:function(c,r){return filas(c,r,620)},
    app:function(c,r){return filas(c,r,760)},
    ranking:async function(c,r){
      for(;;){
        await c.wait(3200);
        var l=vis(A(r,'.ev-ka-r')),n=l.length;if(n<3){await c.wait(4000);continue}
        var h=l[1].offsetTop-l[0].offsetTop,o=l.map(function(_,i){return (i*2+1)%(n%2?n:n+1)});
        if(o.some(function(v){return v>=n}))o=l.map(function(_,i){return n-1-i});
        r.classList.add('is-mix');l.forEach(function(e,i){e.style.transform='translateY('+(o[i]-i)*h+'px)'});
        await c.tween(700,function(p){l.forEach(function(e){barra(e,1-EV.ease(p))})});
        await c.wait(200);
        var q=l.map(function(e,i){return [o[i],e]}).sort(function(a,b){return a[0]-b[0]});
        await c.tween(1500,function(p){q.forEach(function(x,i){barra(x[1],EV.ease(Math.max(0,Math.min(1,p*1.7-i*.7/n))))})});
        await c.wait(350);
        l.forEach(function(e){e.style.transform=''});await c.wait(720);r.classList.remove('is-mix');await c.wait(2600);
      }
    },
    chat:async function(c,r){
      var m=A(r,'.ev-ka-ms'),tr=r.querySelector('.ev-ka-cm'),bo=r.querySelector('.ev-ka-cb');
      function baja(i){var H=tr.offsetHeight,f=i<0?0:m[i].offsetTop-m[0].offsetTop+m[i].offsetHeight+24;tr.style.transform='translateY('+Math.min(H-f,Math.max(0,H-bo.clientHeight))+'px)'}
      for(;;){
        await c.wait(3600);
        m.forEach(function(e,i){if(i)e.classList.add('is-of')});await c.wait(320);baja(0);await c.wait(600);
        for(var i=1;i<m.length;i++){
          var b=m[i].classList.contains('is-bot');baja(i);
          if(b)m[i].classList.add('is-ty');m[i].classList.remove('is-of');
          if(b){await c.wait(850);m[i].classList.remove('is-ty')}
          await c.wait(b?900:650);
        }
        tr.style.transform='';await c.wait(2400);
      }
    },
    lista:async function(c,r){
      for(;;){
        await c.wait(2600);var l=vis(A(r,'.ev-ka-r')).filter(function(e){return e.dataset.e=='ok'});
        for(var i=0;i<l.length;i++){l[i].classList.add('is-ru');await c.wait(850);l[i].classList.remove('is-ru');await c.wait(350)}
        await c.wait(2600);
      }
    },
    informe:async function(c,r){
      var b=r.querySelector('.ev-ka-ring b'),a=r.querySelector('.ev-ka-arc'),l=A(r,'.ev-ka-br');
      for(;;){
        await c.wait(3600);r.classList.add('is-re');
        await c.tween(450,function(p){pinta(1-EV.ease(p))});
        await c.tween(1700,function(p){pinta(p)});
        r.classList.remove('is-re');await c.wait(3000);
      }
      function pinta(p){
        l.forEach(function(e,i){barra(e,p>=1?1:EV.ease(Math.max(0,Math.min(1,p*1.5-i*.5/l.length))))});
        if(a){var e=EV.ease(Math.min(1,p*1.2));a.style.setProperty('--ka-q',p>=1?'var(--ka-p)':parseFloat(a.style.getPropertyValue('--ka-p'))*e);if(p>=1)b.textContent=b.dataset.n;else numero(b,e)}
      }
    },
    flujo:async function(c,r){
      var tu=r.querySelector('.ev-ka-pi');
      for(;;){
        await c.wait(3200);var l=vis(A(r,'.ev-ka-fs:not(.is-no)')),n=l.length,h=parseFloat(tu.parentNode.style.getPropertyValue('--ka-h'))||0;if(!n)continue;
        r.classList.add('is-in');l.forEach(function(e){e.classList.add('is-es')});tu.style.setProperty('--ka-q',0);await c.wait(450);
        for(var i=0;i<n;i++){
          l[i].classList.remove('is-es');l[i].classList.add('is-ac');await c.wait(800);l[i].classList.remove('is-ac');
          await c.tween(300,function(p){tu.style.setProperty('--ka-q',h*(i+EV.ease(p))/n)});
        }
        tu.style.removeProperty('--ka-q');r.classList.remove('is-in');await c.wait(2800);
      }
    },
    formulario:async function(c,r){
      var b=r.querySelector('.ev-ka-btn');
      for(;;){
        await c.wait(3000);var l=vis(A(r,'.ev-ka-in'));
        l.forEach(function(e){var v=e.querySelector('[data-v]');if(v.dataset.v==='')v.dataset.v=v.textContent;v.textContent=''});await c.wait(300);
        for(var i=0;i<l.length;i++){var v=l[i].querySelector('[data-v]');l[i].classList.add('is-fo');await escribe(c,v,v.dataset.v);await c.wait(160);l[i].classList.remove('is-fo')}
        cls(b,'is-pr',true);await c.wait(180);cls(b,'is-pr',false);cls(b,'is-ok',true);await c.wait(1900);cls(b,'is-ok',false);await c.wait(1200);
      }
    },
    buscador:async function(c,r){
      var q=r.querySelector('.ev-ka-q'),v=q.querySelector('[data-v]'),x=v.textContent,ch=A(r,'.ev-ka-cs>*'),g=r.querySelector('.ev-ka-go');
      for(;;){
        await c.wait(3200);var l=vis(A(r,'.ev-ka-r'));
        l.concat(ch).forEach(function(e){e.classList.add('is-of')});v.textContent='';q.classList.add('is-fo');await c.wait(450);
        await escribe(c,v,x);await c.wait(250);q.classList.remove('is-fo');
        for(var i=0;i<ch.length;i++){ch[i].classList.remove('is-of');await c.wait(130)}
        for(i=0;i<l.length;i++){l[i].classList.remove('is-of');await c.wait(190)}
        await c.wait(2800);
      }
    },
    bateria:async function(c,r){
      var d=A(r,'.ev-ka-dc'),n=d.length,k=0;if(!n)return;
      gira(0);
      for(;;){
        await c.wait(1700);d[k%n].classList.add('is-in');await c.wait(1100);
        await c.tween(700,function(p){gira(k+EV.ease(p))});d[k%n].classList.remove('is-in');k=(k+1)%n;gira(k);
      }
      function gira(z){tambor(d,z)}
    },
    integraciones:async function(c,r){
      var ma=r.querySelector('.ev-ka-ma'),ps=A(r,'path'),lo=A(r,'.ev-ka-lo'),ce=r.querySelector('.ev-ka-ce');
      var dt=ps.map(function(){var e=document.createElement('i');e.className='ev-ka-do';ma.insertBefore(e,lo[0]);return e});
      await c.wait(700);
      for(var i=0;;i=(i+1)%ps.length){
        var L=ps[i].getTotalLength(),e=dt[i];lo[i].classList.add('is-ac');
        await c.tween(1300,function(p){var q=ps[i].getPointAtLength(L*EV.ease(p));e.style.left=q.x+'%';e.style.top=q.y+'%';e.style.opacity=Math.min(1,p*6,(1-p)*6)});
        lo[i].classList.remove('is-ac');await c.wait(260);
      }
    }
  };
  function barra(e,p){var i=e.querySelector('.ev-ka-m i'),b=e.querySelector('.ev-ka-p');if(i)i.style.setProperty('--ka-q',p>=1?'var(--ka-p)':parseFloat(i.style.getPropertyValue('--ka-p'))*p);if(b)numero(b,p)}
  function tambor(d,z){
    var n=d.length;
    d.forEach(function(e,i){
      var o=((i-z)%n+n)%n;if(o>n/2)o-=n;var a=Math.abs(o);
      e.style.transform='translateY('+(o*48+(o>0?1:-1)*Math.min(1,a)*4)+'px) scale('+(1-Math.min(2.5,a)*.035)+')';
      e.style.opacity=Math.max(0,a<=1?1-a*.18:.82-(a-1)*.42);e.style.visibility=a>2.9?'hidden':'';
    });
  }
  document.querySelectorAll('.ev-ka').forEach(function(r){
    var t=r.dataset.ka;if(t=='bateria')tambor(A(r,'.ev-ka-dc'),0);
    if(EV.reduced||!S[t])return;
    EV.clock(r,function(c){S[t](c,r)});
  });
})();

/* Ciclos de las pantallas ev-kb-: arrancan llenas, descansan, recorren sus renglones, se vacían y se vuelven a llenar.
   Solo avanzan a la vista (EV.clock). Con movimiento reducido se quedan llenas y quietas. */
(function(){
  var all=document.querySelectorAll('.ev-kb');if(!all.length||!window.EV||!EV.clock)return;
  function seen(n){return n.offsetParent!==null||n.getClientRects().length>0}
  function nums(r){
    return [].map.call(r.querySelectorAll('[data-n]'),function(n,i){
      var t=n.textContent,m=t.match(/^(\D*)([\d.,]+)(.*)$/);if(!m)return null;
      var mil=/^\d{1,3}(,\d{3})+$/.test(m[2]),dec=mil?0:(m[2].split('.')[1]||'').length,v=parseFloat(m[2].replace(/,/g,''));
      return{d:Math.min(i,8)*.045,set:function(p){
        if(p>=1){n.textContent=t;return}
        if(r.dataset.kb==='cifras')p=.6+.4*p;
        var x=(v*p).toFixed(dec);n.textContent=m[1]+(mil?x.replace(/\B(?=(\d{3})+$)/g,','):x)+m[3];
      }};
    }).filter(Boolean);
  }
  function count(c,ns){return c.tween(1250,function(p){ns.forEach(function(n){var q=Math.max(0,Math.min(1,(p-n.d)/(1-.4)));n.set(1-Math.pow(1-q,3))})})}
  async function luz(c,r,ms){
    var hs=[].filter.call(r.querySelectorAll('[data-h]'),seen);
    r.classList.add('is-wk');
    for(var i=0;i<hs.length;i++){
      var ks=r.querySelectorAll('[data-k="'+i+'"]');hs[i].classList.add('is-h');ks.forEach(function(k){k.classList.add('is-h')});
      await c.wait(ms);hs[i].classList.remove('is-h');ks.forEach(function(k){k.classList.remove('is-h')});
    }
    r.classList.remove('is-wk');
  }
  async function vacia(c,r,ns,ms){
    r.classList.remove('is-in');r.classList.add('is-0');
    if(ns.length)await c.tween(420,function(p){ns.forEach(function(n){n.set(p>=1?0:1-p)})});
    await c.wait(ms||350);r.classList.add('is-in');r.classList.remove('is-0');
  }
  var S={
    general:async function(c,r,k){
      var ns=nums(r),step={linea:620,mapa:1100,ninebox:800,cifras:0,video:0,aviso:0,anuncio:0,documentos:0}[r.dataset.kb],s=r.querySelector('[data-s]');
      await c.wait(2400+k);
      for(;;){
        if(step!==0){await luz(c,r,step||780);await c.wait(900)}
        if(r.dataset.kb==='mapa'){await c.wait(1200);continue}
        await vacia(c,r,ns,r.dataset.kb==='aviso'||r.dataset.kb==='anuncio'||r.dataset.kb==='documentos'?700:300);
        if(ns.length)await count(c,ns);
        if(s)await c.tween(6000,function(p){s.textContent='0:'+('0'+Math.round(36+6*p)).slice(-2)});
        await c.wait(step===0?4600:2600);
      }
    },
    calendario:async function(c,r,k){
      var li=[].slice.call(r.querySelectorAll('.ev-kb-sl li')),on=+r.querySelector('[data-on]').dataset.on;
      await c.wait(3000+k);if(!li.length||on<0)return;
      for(;;){
        r.classList.add('is-0','is-pend');li[on].classList.remove('is-on');await c.wait(1100);
        r.classList.remove('is-0');await c.wait(700);
        var a=on===0?Math.min(1,li.length-1):0;li[a].classList.add('is-on');await c.wait(800);
        li[a].classList.remove('is-on');li[on].classList.add('is-on');await c.wait(900);
        r.classList.add('is-tap');await c.wait(180);r.classList.remove('is-tap','is-pend');await c.wait(4600);
      }
    },
    kanban:async function(c,r,k){
      var u=[].slice.call(r.querySelectorAll('.ev-kb-kc ul')),b=[].slice.call(r.querySelectorAll('.ev-kb-kc>div b'));
      await c.wait(2400+k);if(u.length<2)return;
      function n(){u.forEach(function(x,i){b[i].textContent=x.children.length})}
      async function pasa(li,to){
        var move=[].slice.call(r.querySelectorAll('.ev-kb-kc li')),z=function(){return(r.getBoundingClientRect().width/r.offsetWidth)||1};
        var ini=move.map(function(x){return x.getBoundingClientRect()});
        li.classList.add('is-up');await c.wait(380);
        to.insertBefore(li,to.firstElementChild);n();
        var q=z(),d=move.map(function(x,i){var f=x.getBoundingClientRect(),o=ini[i];return f.width&&o.width?[(o.left-f.left)/q,(o.top-f.top)/q]:[0,0]});
        await c.tween(820,function(p){var e=1-EV.ease(p);move.forEach(function(x,i){var v=d[i];x.style.transform=p<1&&(v[0]||v[1])?'translate('+v[0]*e+'px,'+v[1]*e+'px)'+(x===li?' rotate('+Math.sin(p*Math.PI)*2+'deg)':''):''})});
        li.classList.remove('is-up');
      }
      var orig=u.map(function(x){return[].slice.call(x.children)});
      for(;;){
        for(var i=u.length-2;i>=0;i--){
          var vis=[].filter.call(u[i].children,seen);if(!vis.length)continue;
          await pasa(vis[vis.length>1?1:0],u[i+1]);await c.wait(1500);
        }
        await c.wait(1600);
        var all=r.querySelectorAll('.ev-kb-kc li');all.forEach(function(x){x.style.opacity=0});await c.wait(360);
        orig.forEach(function(l,i){l.forEach(function(x){u[i].appendChild(x)})});n();await c.wait(60);all.forEach(function(x){x.style.opacity=''});
        await c.wait(3000);
      }
    }
  };
  all.forEach(function(r,i){
    if(EV.reduced){r.classList.add('is-off');return}
    EV.clock(r,function(c){return(S[r.dataset.kb]||S.general)(c,r,(i%4)*650)});
  });
})();

(function(){
  /* Pasos: los tubos llevan el color de una fila a la siguiente y cada fila se enciende cuando llega */
  var NS='http://www.w3.org/2000/svg',id=0;
  function brida(x,y,s){ /* s: 1 hacia la derecha, -1 hacia la izquierda */
    return '<g transform="translate('+x+' '+y+') scale('+s+' 1)"><ellipse cx="14" cy="29" rx="20" ry="4" fill="rgba(40,30,20,.13)"/>'
      +'<rect x="17" y="-16.5" width="8" height="33" rx="2" fill="url(#ev-p-am)"/><rect x="16" y="-20.7" width="8" height="41.4" rx="2.8" fill="url(#ev-p-am)" stroke="rgba(140,98,8,.25)" stroke-width=".8"/>'
      +'<rect x="0" y="-26.25" width="17" height="52.5" rx="5.2" fill="url(#ev-p-me)" stroke="rgba(47,110,92,.3)" stroke-width=".8"/>'
      +[-19,19].map(function(b){return '<circle cx="8.500" cy="'+b+'" r="3.300" fill="#d9776f"/><circle cx="7.700" cy="'+(b-.9)+'" r="1.300" fill="#fbd3cd"/>'}).join('')+'</g>';
  }
  function collar(x,y){return '<rect x="'+(x-21.1)+'" y="'+(y-3)+'" width="42.2" height="12" rx="4" fill="rgba(40,30,20,.12)"/><rect x="'+(x-21.1)+'" y="'+(y-5.15)+'" width="42.2" height="10.3" rx="3.6" fill="url(#ev-p-co)" stroke="rgba(47,110,92,.3)" stroke-width=".8"/>'}
  var DEF='<linearGradient id="ev-p-me" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d5f0e6"/><stop offset=".45" stop-color="#a5dccb"/><stop offset="1" stop-color="#78bca7"/></linearGradient>'
    +'<linearGradient id="ev-p-am" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fbe3a0"/><stop offset=".5" stop-color="#f1cc6a"/><stop offset="1" stop-color="#dcae45"/></linearGradient>'
    +'<linearGradient id="ev-p-co" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7fc4af"/><stop offset=".3" stop-color="#c3e9dc"/><stop offset="1" stop-color="#7dbfab"/></linearGradient>';
  function flujo(d,c){
    /* [desvío, grosor, trazo, hueco, segundos, opacidad, color] */
    return [[4,7.2,34,146,4.2,.2],[-6,4.8,18,222,7,.26],[-4,6.8,0,120,3.4,.85],[-4,4.6,0,120,3.4,1,c],[7,3.5,0,84,2,.75],[1,2.1,0,54,1.5,.7]].map(function(f){
      return '<path d="'+d(f[0])+'" style="--o:-'+(f[2]+f[3])+'px;animation-duration:'+f[4]+'s;'+(f[6]?'stroke:'+f[6]:'')+'" stroke-width="'+f[1]+'" stroke-dasharray="'+(f[2]?f[2]+' '+f[3]:'.01 '+(f[3]-.01))+'" stroke-opacity="'+f[5]+'"/>'}).join('');
  }
  function arma(L){
    var filas=[].slice.call(L.firstElementChild.children),svg=null,tubos=[],C=[],viva=0,q=0,a=0,reduc=EV.reduced;
    L.classList.add('is-js');
    function mide(){
      var r=L.getBoundingClientRect(),W=r.width,vw=document.documentElement.clientWidth;
      tubos=[];if(svg)svg.remove();svg=null;
      C=filas.map(function(f){return f.offsetTop+f.offsetHeight/2});
      var d=Math.min(109.8,.696*r.left-6.7),R=Math.min(44,d-8),h='<defs>'+DEF+'</defs>';
      if(vw<1024||d<34)return;
      filas.forEach(function(f,i){
        var col=getComputedStyle(f).getPropertyValue('--b').trim(),der=i%2===0,x=der?W:0,s=der?1:-1,y1=C[i],p,ex;
        if(!i){var fin=vw-r.left+20;p=function(o){return 'M'+fin+' '+(y1-o)+'H'+W};ex=brida(W,y1,1)}
        else{var y0=C[i-1],sw=s>0?1:0;p=function(o){var X=x+s*(d+o),k=R+o;return 'M'+x+' '+(y0-o)+'H'+(x+s*(d-R))+'A'+k+' '+k+' 0 0 '+sw+' '+X+' '+(y0+R)+'V'+(y1-R)+'A'+k+' '+k+' 0 0 '+sw+' '+(x+s*(d-R))+' '+(y1+o)+'H'+x};
          ex=brida(x,y0,s)+brida(x,y1,s)+collar(x+s*d,y0+R+1)+collar(x+s*d,y1-R-1)}
        var m='ev-p-m'+(++id),t=p(0);
        h+='<mask id="'+m+'" maskUnits="userSpaceOnUse" x="'+(-vw)+'" y="-200" width="'+(vw*3)+'" height="'+(L.offsetHeight+400)+'"><path d="'+t+'" pathLength="1000" stroke="#fff" stroke-width="29.4" stroke-linecap="round" data-m/></mask>'
          +'<path d="'+t+'" transform="translate(3 7)" stroke="rgba(40,30,20,.07)" stroke-width="35"/><path d="'+t+'" stroke="#8b9da5" stroke-width="35.2"/><path d="'+t+'" stroke="#fdfdfc" stroke-width="32.8"/><path d="'+t+'" stroke="#e6e7e5" stroke-width="29.4"/><path d="'+p(-3)+'" stroke="#eeefed" stroke-width="16"/>'
          +'<g mask="url(#'+m+')"><path d="'+t+'" stroke="'+col+'" stroke-width="29.4"/><path d="'+p(-1)+'" stroke="rgba(255,255,255,.2)" stroke-width="20"/><path d="'+p(-9)+'" stroke="rgba(60,40,10,.07)" stroke-width="7"/><path d="'+p(1)+'" stroke="rgba(255,255,255,.16)" stroke-width="9"/><g class="fl">'+flujo(p,col)+'</g></g>'
          +'<path d="'+p(7.5)+'" stroke="rgba(255,255,255,.72)" stroke-width="2.4"/><path d="'+p(-12)+'" stroke="rgba(255,255,255,.4)" stroke-width="1.4"/>'+ex;
      });
      svg=document.createElementNS(NS,'svg');svg.setAttribute('class','ev-p-tubos'+(viva?' is-viva':''));svg.setAttribute('aria-hidden','true');svg.innerHTML=h;L.appendChild(svg);
      tubos=[].slice.call(svg.querySelectorAll('[data-m]'));
    }
    function lim(v){return v<0?0:v>1?1:v}
    function pinta(){
      var y=L.getBoundingClientRect().top,f=.6*innerHeight;
      filas.forEach(function(el,i){
        var ta=reduc?1:lim((f+30-y-C[i])/260);el.style.setProperty('--ta',ta.toFixed(3));el.classList.toggle('is-on',ta>0);
        if(!tubos[i])return;
        var p=reduc?1:i?lim((f-y-C[i-1])/(C[i]-C[i-1])):lim((f+480-y-C[0])/480);
        tubos[i].setAttribute('stroke-dasharray',(p*1000).toFixed(1)+' 2000');tubos[i].style.display=p?'':'none';
      });
    }
    function pide(){if(!q)q=requestAnimationFrame(function(){q=0;pinta()})}
    function todo(){cancelAnimationFrame(a);a=requestAnimationFrame(function(){mide();pinta()})}
    mide();pinta();
    addEventListener('scroll',function(){if(viva&&!reduc)pide()},{passive:true});addEventListener('resize',todo);
    new ResizeObserver(todo).observe(L);
    EV.inView(L,function(){viva=1;if(svg)svg.classList.add('is-viva');pide()},function(){viva=0;if(svg)svg.classList.remove('is-viva');pide()},{rootMargin:'200px 0px'});
  }
  document.querySelectorAll('[data-tubos]').forEach(arma);
})();

(function(){
  /* Botón fijo del teléfono: aparece cuando el primer botón de la página ya no se ve */
  var f=document.querySelector('.ev-s-fijo'),a=document.querySelector('main [data-book]');if(!f||!a)return;
  EV.inView(a,function(){f.classList.add('is-off')},function(){f.classList.remove('is-off')},{threshold:.6});
})();

/* solución: rejilla de las bandas, cinta, linterna de las filas y pasos que se turnan */
(function(){
  var D=document,q=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
  var bandas=q('.ev-q-banda'),filas=q('[data-filas]'),cintas=q('.ev-q-mt');
  if(!bandas.length&&!D.querySelector('.ev-q-hoja'))return;
  var V={'rc-b':65.1,'rc-c':60.9};
  /* la banda mide un número entero de cuadros, para que la rejilla cierre pareja */
  function mide(){
    bandas.forEach(function(b){
      if(/es-(cards4|duo|jugadas|galeria|pasos3)/.test(b.className)){ /* espacio fijo: se estira el cuadro menos de 1 px */
        var c=39.03,a=b.offsetHeight-2,k=a/Math.max(1,Math.round(a/c));b.style.setProperty('--gy',k.toFixed(3)+'px');b.style.setProperty('--ky',(k/c).toFixed(4));return}
      var g=parseFloat(getComputedStyle(b).getPropertyValue('--g'))||39;b.style.setProperty('--aj','0px');
      var h=b.offsetHeight-2;var n=Math.round(h/g),d=n*g-h;if(d/2<-9.8)d+=g;b.style.setProperty('--aj',(d/2).toFixed(2)+'px')});
    cintas.forEach(function(c){c.style.setProperty('--t',(c.scrollWidth/2/(innerWidth<768?47.8:V[(c.closest('.ev-q-cin')||c).className.slice(-4)]||57.9)).toFixed(1)+'s')});
  }
  /* los adornos se corren a la derecha del título; si no caben, se quitan */
  function adorna(){
    q('.ev-q-deco').forEach(function(o){
      var b=o.parentNode,h=b.querySelector('.ev-q-cab h2'),w=b.querySelector('.ev-w');if(!h)return;
      var r=D.createRange();r.selectNodeContents(h);var m=b.offsetWidth/2,d=Math.max(0,r.getBoundingClientRect().right-m+46-317);
      o.style.setProperty('--dx',d.toFixed(0)+'px');o.classList.toggle('sin-px',396+d+64>w.offsetWidth/2);
    });
  }
  mide();adorna();addEventListener('resize',function(){mide();adorna()});addEventListener('load',function(){mide();adorna();pinta()});
  if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){mide();adorna();pinta()});
  q('.ev-q-banda,.ev-q-cin').forEach(function(s){EV.inView(s,function(){s.classList.add('is-vivo')},function(){s.classList.remove('is-vivo')},{threshold:.01})});
  /* linterna: queda fija al 30% de la ventana y salta a la fila que sigue cuando la anterior ya pasó */
  var ALTO=121.8,ASOMA=39,CUERPO=80,pend=0,ancho=matchMedia('(min-width:992px)');
  var F=filas.map(function(s){return{s:s,l:s.querySelector('.ev-q-lt'),r:q('.ev-q-fi',s)}});
  function pinta(){
    pend=0;if(!ancho.matches)return;var vh=innerHeight,fijo=vh*.3;
    F.forEach(function(f){
      var b=f.s.getBoundingClientRect();if(!f.r.length)return;
      var R=f.r.map(function(e){return e.getBoundingClientRect()}),n=R.length-1,a=n;
      for(var i=0;i<=n;i++)if(R[i].bottom>fijo+ALTO){a=i;break}
      var base=Math.min(Math.max(fijo,b.top-ASOMA),b.bottom-ALTO),y=Math.min(Math.max(base,R[a].top-ASOMA),R[a].bottom-ALTO);
      f.l.style.setProperty('--ly',(y-base).toFixed(1)+'px');
      f.r.forEach(function(e,i){
        e.classList.toggle('is-on',i===a);if(i!==a)return;
        var t=Math.max(0,y+ASOMA-R[i].top),z=function(v){return Math.max(0,Math.min(24,v)).toFixed(1)+'px'};
        e.style.setProperty('--ty',t.toFixed(1)+'px');e.style.setProperty('--rt',z(t));e.style.setProperty('--rb',z(R[i].height-t-CUERPO));
      });
    });
  }
  function pide(){if(!pend)pend=requestAnimationFrame(pinta)}
  if(F.length){pinta();addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide)}
  /* pasos: una pantalla sube mientras las otras esperan abajo */
  if(!EV.reduced)q('[data-pasos]').forEach(function(o){
    var L=[].slice.call(o.children),k=0,t=0;o.classList.add('es-rota');
    function va(){L.forEach(function(e,i){e.classList.toggle('is-cur',i===k)})}
    EV.inView(o,function(){clearInterval(t);t=setInterval(function(){k=(k+1)%L.length;va()},3200)},function(){clearInterval(t)},{threshold:.05});
  });
})();

/* cinta de dos líneas, tarjetas que se turnan y héroe con tres tarjetas unidas */
(function(){
  var D=document,q=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
  function mide(){[['.ev-z-m1',54.6],['.ev-z-m2',40.3]].forEach(function(x){q(x[0]).forEach(function(c){c.style.setProperty('--tz',(c.scrollWidth/2/x[1]).toFixed(1)+'s')})})}
  if(D.querySelector('.ev-z-ci')){mide();addEventListener('load',mide);addEventListener('resize',mide);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(mide)}
  if(EV.reduced)return;
  q('[data-turnos]').forEach(function(o){
    var L=[].slice.call(o.children),k=0,t=0;o.classList.add('es-rota');
    function va(){k=(k+1)%L.length;L.forEach(function(e,i){e.classList.toggle('is-cur',i===k)});t=setTimeout(va,3400)}
    EV.inView(o,function(){clearTimeout(t);t=setTimeout(va,2000)},function(){clearTimeout(t)},{threshold:.05});
  });
  /* el dato viaja de la lista al trabajo, del trabajo a la respuesta y vuelve a su fila */
  q('[data-red]').forEach(function(o){
    var A=q('.es-a li',o),N=q('.ev-z-n',o),P=q('.es-b li',o),R=q('.ev-z-re',o),G=q('.ev-z-g',o),C=q('.ev-z-ca>path',o),b=o.querySelector('.ev-z-bo'),T=[],raf=0,k=0;
    function en(ms,f){T.push(setTimeout(f,ms))}
    function solo(L,i,c){L.forEach(function(e,j){e.classList.toggle(c,j===i)})}
    function viaja(p){var l=p.getTotalLength(),t0=0;b.classList.add('es-ve');(function pinta(t){if(!t){raf=requestAnimationFrame(pinta);return}t0=t0||t;var u=Math.min(1,(t-t0)/400),z=p.getPointAtLength(l*(u<.5?2*u*u:1-2*(1-u)*(1-u)));b.setAttribute('transform','translate('+z.x+' '+z.y+')');if(u<1)raf=requestAnimationFrame(pinta);else b.classList.remove('es-ve')})()}
    function turno(){
      T=[];if(!k)A.forEach(function(e){e.classList.remove('es-ya')});
      var y=64+30*k;C[2].setAttribute('d','M14 414H8q-6 0-6-6V'+(y+6)+'q0-6 6-6h6');
      solo(A,k,'es-hoy');solo(G,0,'es-hoy');o.classList.add('es-espera');P.forEach(function(e){e.classList.remove('es-ya')});
      viaja(C[0]);
      en(400,function(){solo(N,k,'es-ve');solo(G,1,'es-hoy');P[0].classList.add('es-hoy')});
      P.forEach(function(e,i){en(850+430*i,function(){e.classList.remove('es-hoy');e.classList.add('es-ya');if(P[i+1])P[i+1].classList.add('es-hoy')})});
      en(1800,function(){viaja(C[1])});
      en(2200,function(){o.classList.remove('es-espera');solo(R,k,'es-ve');solo(R,k,'es-salta');solo(G,2,'es-hoy');C[2].classList.add('es-ve')});
      en(3100,function(){viaja(C[2])});
      en(3500,function(){A[k].classList.remove('es-hoy');A[k].classList.add('es-ya');C[2].classList.remove('es-ve')});
      en(k===A.length-1?3800:3600,function(){k=(k+1)%A.length;turno()});
    }
    function para(){T.forEach(clearTimeout);T=[];cancelAnimationFrame(raf);b.classList.remove('es-ve');o.classList.remove('es-vivo')}
    EV.inView(o,function(){para();o.classList.add('es-vivo');T.push(setTimeout(turno,600))},para,{threshold:.1});
  });
})();
