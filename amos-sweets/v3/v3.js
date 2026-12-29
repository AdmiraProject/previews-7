(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var R=document.body.dataset.root,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,inner=R.replace(/^\.\.\//,'');
var money=AmosCart.money;
/* a sold-out option can never enter the cart, whoever calls add */
var add0=AmosCart.add;AmosCart.add=function(h,id,q){var p=AMOS_P[h],v=p&&(id?p.v.filter(function(x){return String(x.id)===String(id)})[0]:p.v.filter(function(x){return !x.x})[0]);if(!v||v.x)return;q=Math.max(1,Math.floor(+q)||1);var l=AmosCart.items().filter(function(i){return String(i.id)===String(v.id)})[0];q=Math.min(q,99-(l?l.qty:0));if(q>0)add0(h,v.id,q)};
/* never more than 99 of one item */
var set0=AmosCart.set;AmosCart.set=function(id,q){set0(id,Math.max(0,Math.min(99,Math.floor(+q)||0)))};
/* a saved cart is checked once: sold-out or unknown items leave, repeats join, 99 at most */
(function(){var raw=[];try{raw=JSON.parse(localStorage.getItem('amos-cart-v1'))||[]}catch(e){}if(!raw.length)return;var ok={},ord=[],V={};
 Object.keys(AMOS_P).forEach(function(h){AMOS_P[h].v.forEach(function(v){V[v.id]={h:h,v:v}})});
 raw.forEach(function(l){var f=l&&V[l.id],q=Math.floor(+(l&&l.qty))||0;if(!f||f.v.x||q<1)return;if(!ok[l.id]){ok[l.id]=0;ord.push(l.id)}ok[l.id]=Math.min(99,ok[l.id]+q)});
 if(ord.length===raw.length&&raw.every(function(l){return ok[l.id]===l.qty}))return;
 AmosCart.clear();ord.forEach(function(id){add0(V[id].h,V[id].v.id,ok[id])})})();
/* shipping is free only OVER $30, so exactly $30.00 still pays */
AmosCart.freeShipLeft=function(){var c=Math.round(AmosCart.subtotal()*100);return c>3000?0:Math.max(.01,(3000-c)/100)};
/* header: hides going down, returns going up */
var head=$('[data-head]'),last=scrollY;
function hs(){var y=scrollY;if($('#menu').hidden){head.classList.toggle('up',y>last&&y>160);}if(document.body.classList.contains('home'))head.classList.toggle('solid-h',y>90||!$('#menu').hidden);last=y;}
addEventListener('scroll',hs,{passive:true});hs();
/* menu */
var menu=$('#menu'),scrim=$('[data-scrim]');
function setMenu(o){menu.hidden=scrim.hidden=!o;$$('[data-menu]').forEach(function(b){b.setAttribute('aria-expanded',o)});last=scrollY;hs();}
$$('[data-menu]').forEach(function(b){b.onclick=function(){setMenu(menu.hidden)}});scrim.onclick=function(){setMenu(false)};
/* tabs */
$$('[role=tablist]').forEach(function(l){var t=$$('[role=tab]',l);function go(b,f){t.forEach(function(x){var on=x===b,p=x.getAttribute('aria-controls');x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+p).hidden=!on;$$('[data-for="'+p+'"]').forEach(function(e){e.hidden=!on})});if(f)b.focus();}
 t.forEach(function(b,i){b.onclick=function(){go(b)};b.onkeydown=function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();go(t[(i+d+t.length)%t.length],1)}}})});
/* drawers */
var dim=$('[data-dim]'),cart=$('[data-cart-drawer]'),srch=$('[data-search-panel]'),open=null,back=null;
function show(p){if(open)hide();setMenu(false);back=document.activeElement;open=p;p.hidden=dim.hidden=false;document.body.classList.add('lock');(p===srch?$('#q'):$('[data-close]',p)).focus();}
function hide(){if(!open)return;open.hidden=dim.hidden=true;open=null;document.body.classList.remove('lock');if(back&&back.isConnected)back.focus({preventScroll:true});}
$$('[data-cart]').forEach(function(b){b.onclick=function(){show(cart)}});$$('[data-search]').forEach(function(b){b.onclick=function(){all=false;show(srch);find()}});
$$('[data-close]').forEach(function(b){b.onclick=hide});dim.onclick=hide;addEventListener('amos:open-cart',function(){show(cart)});
addEventListener('keydown',function(e){if(e.key==='Escape'){if(open)hide();else if(!menu.hidden){setMenu(false);var m=$$('[data-menu]').filter(function(x){return x.offsetParent})[0];m&&m.focus()}}
 if(e.key==='Tab'&&open){var f=$$('a[href],button:not([disabled]),input',open).filter(function(x){return x.offsetParent});if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});
/* cart */
var SUG=['peelerz-peelable-chili-mango-gummy-8-47oz','4d-vegan-gummy-blocks-candy-240g','tastysounds-music-lollipop-watermelon-flavor','shakitz-gummy-with-sour-powder-peelerz-watermelon-gummy'];
function url(h){return inner+'products/'+h+'.html'}
function draw(d){var L=$('[data-lines]'),left=AmosCart.freeShipLeft(),n=d.count,fid=document.activeElement&&document.activeElement.dataset.k;
 $('[data-ct]').textContent=n?(n+(n===1?' item in your cart':' items in your cart')):'Your cart is empty';
 $('[data-fs]').textContent=!n?'Free US shipping on orders over $30':left>.011||d.subtotal<29.995&&left>0?'Add more than '+money(left)+' for free US shipping':left>0?'One more item and US shipping is free':'You have free US shipping';
 var pc=left>0?Math.min(97,d.subtotal/AmosCart.FREE_SHIP*100):100;$('[data-pg]').setAttribute('aria-valuenow',Math.min(30,d.subtotal).toFixed(2));$('[data-pg] i').style.width=pc+'%';
 L.innerHTML=d.items.length?d.items.map(function(i){return '<li><a href="'+url(i.handle)+'" tabindex="-1"><img src="'+R+i.img+'" alt=""></a><div class="ln"><a href="'+url(i.handle)+'"><b>'+i.line+'</b>'+i.name+'</a>'+(i.variant?'<br>'+i.variant:'')+'<div><span class="qty"><button type="button" data-k="m'+i.id+'" data-set="'+i.id+'" data-n="'+(i.qty-1)+'" aria-label="One less '+i.name+'">−</button><output>'+i.qty+'</output><button type="button" data-k="p'+i.id+'" data-set="'+i.id+'" data-n="'+(i.qty+1)+'" aria-label="One more '+i.name+'">+</button></span></div></div><div class="rt"><b>'+money(i.price*i.qty)+'</b><button class="rm" type="button" data-set="'+i.id+'" data-n="0" aria-label="Remove '+i.name+'">Remove</button></div></li>'}).join(''):'<li class="empty" style="background:none;display:flex"><a class="pill" href="'+inner+'collections/best-sellers.html">Shop best sellers</a></li>';
 var have=d.items.map(function(i){return i.handle}),s=SUG.filter(function(h){return have.indexOf(h)<0&&AMOS_P[h]})[0],p=s&&AMOS_P[s];
 $('[data-sug]').innerHTML=p?'<p class="sugh">Goes well with it</p><div class="sug"><img src="'+R+p.img+'" alt=""><span><b>'+p.l+'</b>'+p.n+'</span><button class="pill" type="button" data-sadd="'+s+'" aria-label="Add '+p.n+'">Add '+money(p.v[0].p)+'</button></div>':'';
 $('[data-checkout]').disabled=!n;if(fid){var f=$('[data-k="'+fid+'"]');f?f.focus():open===cart&&$('[data-close]',cart).focus()}}
addEventListener('amos:cart',function(e){draw(e.detail)});
cart.addEventListener('click',function(e){var b=e.target.closest('[data-set]');if(b){AmosCart.set(b.dataset.set,+b.dataset.n);if(!document.activeElement||document.activeElement===document.body)$('[data-close]',cart).focus()}var a=e.target.closest('[data-sadd]');if(a){AmosCart.add(a.dataset.sadd,null,1);$('[data-close]',cart).focus()}});
draw({items:AmosCart.items(),count:AmosCart.count(),subtotal:AmosCart.subtotal()});
/* search */
function esc(s){return s.replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
/* accents, hyphens, plurals and small typos all find the candy */
function nm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
var IDX=Object.keys(AMOS_P).map(function(h){var p=AMOS_P[h],t=nm(p.l+' '+p.n+' '+(p.w||'')+' '+h);var n=nm(p.l+' '+p.n);return{h:h,t:t,j:t.replace(/ /g,''),a:t.split(' '),n:n,k:nm(p.n).split(' ').length}}),VOC={};IDX.forEach(function(e){e.a.forEach(function(w){if(w.length>3)VOC[w]=1})});
function dist(a,b){var p=[],c,q,i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){c=[i];for(j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],q[j-2]+1)}q=p;p=c}return p[b.length]}
function near(x){if(x.length<4)return x;var m=x.length>7?2:1,o=x;Object.keys(VOC).forEach(function(w){if(Math.abs(w.length-x.length)<=m){var k=dist(x,w);if(k<=m&&(o===x||k<m)){o=w;m=k}}});return o}
function hit(w){return IDX.filter(function(e){return w.every(function(x){return x.length<3?e.a.some(function(y){return y.indexOf(x)===0}):e.t.indexOf(x)>-1||(x.length>3&&e.j.indexOf(x)>-1)})}).map(function(e,i){return{h:e.h,i:i,s:w.every(function(x){return x.length<3?(' '+e.n).indexOf(' '+x)>-1:e.n.indexOf(x)>-1})?e.k:99}}).sort(function(a,b){return a.s-b.s||a.i-b.i}).map(function(e){return e.h})}
/* candy with the word in its name comes first, plain names before long ones */
function look(q){var w=nm(q).split(' ').filter(function(x){return x&&!/^(the|a|and|with|for|of|flavou?rs?|flavou?red)$/.test(x)}).map(function(x){return x.length>4?x.replace(/ies$/,'y').replace(/([^s])s$/,'$1'):x});if(!w.some(function(x){return x.length>1}))return[];var r=hit(w);if(!r.length)r=hit(w.map(function(x){return hit([x]).length?x:near(x)}));return r}
var all=false;
function find(){var q=$('#q').value.trim(),r=q.length>1||/[^a-z0-9]/i.test(q)?look(q):SUG,n=all?r.length:18;
 $('[data-sn]').textContent=q.length>1||/[^a-z0-9]/i.test(q)?(r.length?r.length+(r.length===1?' result':' results'):'Nothing for “'+q+'”. Try mango, blocks or lollipop.'):'A good place to start';
 $('[data-sr]').innerHTML=r.slice(0,n).map(function(h){var p=AMOS_P[h];return'<li><a href="'+url(h)+'"><img src="'+R+p.img+'" alt="" loading="lazy"><b>'+esc(p.l)+'</b><span>'+esc(p.n)+'</span><span>'+(p.v[0].x?'Sold out':money(p.v[0].p))+'</span></a></li>'}).join('');
 var b=$('[data-sall]');b.hidden=r.length<=n;b.textContent='See all '+r.length+' results'}
$('[data-sall]').onclick=function(){all=true;find();var x=$$('[data-sr] a')[18];x&&x.focus()};
$('#q').addEventListener('input',function(){all=false;find()});
/* sliders */
$$('[data-slider]').forEach(function(s){var t=$('[data-track]',s),a=$('[data-prev]',s),b=$('[data-next]',s),r=$('[data-rail] b',s);
 function up(){var m=t.scrollWidth-t.clientWidth;a.disabled=t.scrollLeft<8;b.disabled=t.scrollLeft>m-8;if(r){var v=Math.min(1,t.clientWidth/t.scrollWidth);r.style.width=v*100+'%';r.style.left=(m>0?t.scrollLeft/m:0)*(1-v)*100+'%'}}
 function mv(d){var c=t.children,st=c.length>1?c[1].offsetLeft-c[0].offsetLeft:300;t.scrollBy({left:d*Math.max(st,Math.floor(t.clientWidth/st-.6)*st),behavior:calm?'auto':'smooth'})}
 a.onclick=function(){mv(-1)};b.onclick=function(){mv(1)};t.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()});
/* clips: poster when close, video file only on screen, and the small file where the box is small */
function pick(v){if(!v._s){var n=v.dataset.src,w=Math.max(v.clientWidth,v.clientHeight*(/c02b$/.test(n)?1.37:.5625))*(window.devicePixelRatio||1);v._s=n+(w<=620?'-s':'')}return v._s}
function post(v){if(!v.poster)v.poster=pick(v)+'.webp'}
var pio=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){post(e.target);pio.unobserve(e.target)}})},{rootMargin:'350px 200px'});
$$('[data-film]').forEach(function(v){if(!v.classList.contains('hf'))pio.observe(v)});
/* films play only on screen */
function play(v){post(v);if(!calm&&!v.getAttribute('src'))v.src=pick(v)+'.mp4';if(!calm){var p=v.play();p&&p.catch(function(){})}}
var io=new IntersectionObserver(function(x){x.forEach(function(e){var v=e.target;v._in=e.isIntersecting;if(v._in&&(!v.closest('.films')||v.closest('.fr').classList.contains('on')))play(v);else v.pause()})},{threshold:.2});
$$('[data-film]').forEach(function(v){if(!v.classList.contains('hf'))io.observe(v)});
/* people clips play once and stay on the last frame; hover or a tap plays them again */
$$('[data-film]:not([loop])').forEach(function(v){if(v.classList.contains('hf'))return;(v.closest('li,.fr,.fv')||v).addEventListener('pointerenter',function(){if(v.ended)play(v)})});
$$('[data-hover-film]').forEach(function(a){var v=$('video',a);['mouseenter','focus'].forEach(function(n){a.addEventListener(n,function(){play(v)})});['mouseleave','blur'].forEach(function(n){a.addEventListener(n,function(){v.pause()})})});
/* steps */
$$('[data-steps]').forEach(function(s){var l=$$('li',s),v=$$('.fr',s),i=0;$('[data-step]',s).onclick=function(){i=(i+1)%l.length;l.forEach(function(x,k){x.classList.toggle('on',k===i)});var c=Math.min(i,v.length-1);v.forEach(function(x,k){x.classList.toggle('on',k===c);var y=$('video',x);if(y)k===c?play(y):y.pause()})}});
/* photos settle from 1.2 to 1 while they cross the screen; never past the photo's own pixels */
var zs=$$('[data-zoom]'),tick=0;
function zm(){tick=0;var H=innerHeight;zs.forEach(function(z){var r=z.getBoundingClientRect();if(!r.height||r.bottom<-50||r.top>H+50)return;var p=Math.max(0,Math.min(1,r.bottom/(H+r.height)));$$('img',z).forEach(function(i){if(!i.offsetWidth)return;var w=+i.getAttribute('width'),h=+i.getAttribute('height'),top=Math.max(1,Math.min(1.2,1/Math.max(i.offsetWidth/w,i.offsetHeight/h)));i.style.setProperty('--z',(1+(top-1)*p*p).toFixed(4))})})}
if(!calm){addEventListener('scroll',function(){tick||(tick=requestAnimationFrame(zm))},{passive:true});addEventListener('resize',zm);zm()}
/* swatches say their name */
$$('.sw a').forEach(function(a){var b=$('[data-fl]');['mouseenter','focus'].forEach(function(n){a.addEventListener(n,function(){b.textContent=a.dataset.n})});['mouseleave','blur'].forEach(function(n){a.addEventListener(n,function(){b.textContent=b.dataset.fl})})});
/* collection: sort and filter */
var cf=$('[data-cf]');if(cf){var gr=$('[data-grid]'),cd=$$('.card',gr),tl=$('[data-tile]',gr),qs=new URLSearchParams(location.search);
 cf.onsubmit=function(e){e.preventDefault()};
 ['sort','line','price','stock'].forEach(function(k){var e=cf.elements[k],v=qs.get(k);if(!e||!v)return;if(e.type==='checkbox')e.checked=v==='1';else if([].some.call(e.options,function(o){return o.value===v}))e.value=v});
 function ap(first){var s=cf.elements.sort.value,l=cf.elements.line?cf.elements.line.value:'',p=cf.elements.price.value.split('-'),k=cf.elements.stock.checked,n=0,on=l||p[0]||k||s;
  var by={lo:function(a,b){return a.dataset.price-b.dataset.price},hi:function(a,b){return b.dataset.price-a.dataset.price},off:function(a,b){return b.dataset.off-a.dataset.off},az:function(a,b){return a.dataset.n.localeCompare(b.dataset.n)}}[s]||function(a,b){return a.dataset.i-b.dataset.i};
  cd.slice().sort(function(a,b){return by(a,b)||a.dataset.i-b.dataset.i}).forEach(function(c){var d=c.dataset,ok=(!l||d.line===l)&&(!p[0]||(+d.price>=+p[0]&&+d.price<+p[1]))&&(!k||d.stock==='1');c.hidden=!ok;n+=ok;gr.appendChild(c)});
  if(tl){tl.hidden=!!on;gr.insertBefore(tl,gr.children[4])}
  $('[data-count]').textContent=n+(n===1?' product':' products');$('[data-none]').hidden=n>0;
  if(!first){var u=new URLSearchParams();['sort','line','price'].forEach(function(x){var e=cf.elements[x];if(e&&e.value)u.set(x,e.value)});if(k)u.set('stock','1');if(qs.get('test'))u.set('test',qs.get('test'));history.replaceState(null,'',location.pathname+(u+''?'?'+u:''))}}
 cf.onchange=function(){ap()};$('[data-clear]').onclick=function(){cf.reset();$$('select',cf).forEach(function(x){x.value=''});cf.elements.stock.checked=false;ap();cf.elements.sort.focus()};
 if(location.search)ap(1);var cur=$('.cn [aria-current]');if(cur)cur.parentNode.scrollLeft=cur.offsetLeft-20}
/* newsletter: local only */
$$('[data-news]').forEach(function(f){f.onsubmit=function(e){e.preventDefault();var i=$('input',f),ok=i.checkValidity()&&i.value;$('[data-news-msg]').textContent=ok?'Thank you. You are on the list.':'Please check your email address.';i.setAttribute('aria-invalid',!ok);if(ok)i.value='';else i.focus()}});
/* product */
var g=$('[data-gal]');if(g){var gs=$('[data-gs]',g),th=$('[data-th]',g),sl=[].slice.call(gs.children);
 th.innerHTML=sl.map(function(s,i){var v=$('video',s),m=$('.im',s)||$('img',s),src=v?v.poster:(m.getAttribute('src'));return'<button type="button" aria-label="Photo '+(i+1)+'"'+(i?'':' aria-current="true"')+'><img src="'+src+'" alt=""></button>'}).join('');
 $$('button',th).forEach(function(b,i){b.onclick=function(){gs.scrollTo({left:sl[i].offsetLeft-sl[0].offsetLeft,behavior:calm?'auto':'smooth'})}});
 gs.addEventListener('scroll',function(){var n=Math.round(gs.scrollLeft/sl[0].offsetWidth);$$('button',th).forEach(function(b,i){i===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})},{passive:true});
 if(sl.length<2)th.hidden=true;var add=$('[data-main-add]'),q=$('#qty'),st=$('[data-stick]');if(!add)return;
 function pr(){var r=$('.vs input:checked');if(r){add.dataset.variant=r.value;$('[data-price]').textContent=$('[data-price2]').textContent=money(r.dataset.p);var w=$('[data-was]');if(w){var c=+r.dataset.c,p=+r.dataset.p,o=c>p;w.hidden=$('[data-off]').hidden=!o;if(o){w.textContent=money(c);$('[data-off]').textContent=Math.round(100*(1-p/c))+'% off'}}$('[data-sv]').textContent=r.nextElementSibling.textContent}}
 $$('.vs input').forEach(function(r){r.onchange=pr});pr();
 $$('[data-q]').forEach(function(b){b.onclick=function(){q.value=Math.max(1,Math.min(99,(+q.value||1)+ +b.dataset.q))}});q.onchange=function(){q.value=Math.max(1,Math.min(99,parseInt(q.value,10)||1))};
 $('[data-stick-add]').onclick=function(){add.click()};
 function stk(){st.hidden=add.getBoundingClientRect().bottom>0}addEventListener('scroll',stk,{passive:true});stk()}
})();
