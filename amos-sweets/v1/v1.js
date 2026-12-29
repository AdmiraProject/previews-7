(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var hov=matchMedia('(hover:hover)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=AmosCart.root,M=AmosCart.money,ov=$('.ov'),cur=null,last=null;
/* drawers */
function open(id){if(cur)close(true);var d=$('#'+id);if(!d)return;last=document.activeElement;cur=d;d.inert=false;d.classList.add('on');ov.classList.add('on');document.body.classList.add('lock');if(id==='menu')$('.burger').setAttribute('aria-expanded','true');setTimeout(function(){var f=$('input',d)||$('.x',d);f&&f.focus({preventScroll:true})},60);if(id==='search')find('')}
function close(keep){if(!cur)return;cur.classList.remove('on');cur.inert=true;ov.classList.remove('on');document.body.classList.remove('lock');$('.burger').setAttribute('aria-expanded','false');cur=null;if(!keep&&last&&last.focus)last.focus({preventScroll:true})}
document.addEventListener('click',function(e){var o=e.target.closest('[data-open]');if(o)return open(o.dataset.open);if(e.target.closest('[data-close]'))close();var s=$('.shop');if(e.target.closest('.shop>button'))drop(e.detail&&hov?true:!s.classList.contains('on'));else if(!e.target.closest('.shop'))drop(false)});
$('.burger').addEventListener('click',function(){open('menu')});
function drop(v){var s=$('.shop');s.classList.toggle('on',v);$('button',s).setAttribute('aria-expanded',v)}
if(hov){$('.shop').addEventListener('mouseenter',function(){drop(true)});$('.shop').addEventListener('mouseleave',function(){drop(false)})}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('.shop').classList.contains('on')){drop(false);$('.shop button').focus()}close()}
 if(e.key==='Tab'&&cur){var f=$$('a[href],button,input',cur).filter(function(x){return x.offsetParent&&!x.disabled}),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
function vt(i){return V1.vn[i.id]||''}
/* guard: no sold-out options, 99 at most */
var add0=AmosCart.add,set0=AmosCart.set;function has(id){var q=0;AmosCart.items().forEach(function(i){if(String(i.id)===String(id))q=i.qty});return q}
function fv(h){return AMOS_P[h].v.filter(function(v){return !V1.no[v.id]})[0]}
AmosCart.add=function(h,id,n){var f=AMOS_P[h]&&fv(h);if(!f)return;id=id||f.id;if(V1.no[id])return;n=Math.min(Math.max(1,parseInt(n,10)||1),99-has(id));if(n>0)add0(h,id,n)};AmosCart.set=function(id,n){set0(id,Math.min(99,n))};
/* saved carts: drop what can't be sold, keep whole quantities from 1 to 99 */
try{var ok={};Object.keys(AMOS_P).forEach(function(h){AMOS_P[h].v.forEach(function(v){if(!V1.no[v.id])ok[v.id]=1})});(JSON.parse(localStorage.getItem('amos-cart-v1'))||[]).forEach(function(l){var n=Math.floor(+l.qty);if(!ok[l.id]||!(n>0))set0(l.id,0);else if(n>99||n!==l.qty)set0(l.id,Math.min(99,n))})}catch(e){}
function im(h){return R+(V1.im[h]||AMOS_P[h].img)}
/* cart */
window.addEventListener('amos:cart',function(e){var d=e.detail,sub=Math.round(d.subtotal*100)/100,left=sub>AmosCart.FREE_SHIP?0:AmosCart.FREE_SHIP+.01-sub,b=$('.dr-b'),f=$('.dr-f');
 $('.ship').textContent=!d.count?'Free US shipping over $30':left>0?M(left)+' more for free US shipping':'Free US shipping unlocked';
 $('.pg i').style.transform='scaleX('+(left>0?Math.min(.98,sub/AmosCart.FREE_SHIP):1)+')';
 if(d.added){var c=$('.cartb');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
 if(!d.count){b.innerHTML='<div class="empty"><h3>No candy<br>in here yet</h3><div>'+['peeled-r','block3-r','jewel2-r'].map(function(g){return '<img src="'+R+'v1/img/g/'+g+'.webp" alt="">'}).join('')+'</div></div>';f.innerHTML='<a class="btn" href="'+V1.all+'">Shop all candy</a>';return}
 var inC={};b.innerHTML=d.items.map(function(i){inC[i.handle]=1;return '<div class="li"><a class="li-i" href="'+V1.base+i.handle+'.html"><img src="'+im(i.handle)+'" alt=""></a><div><h3>'+V1.nm[i.handle]+'</h3><p>'+i.line+(vt(i)?', '+vt(i):'')+'</p><div class="li-c"><div class="st2"><button data-s="'+i.id+'" data-n="'+(i.qty-1)+'" aria-label="One less">−</button><b>'+i.qty+'</b><button data-s="'+i.id+'" data-n="'+(i.qty+1)+'" aria-label="One more">+</button></div><button class="rm" data-s="'+i.id+'" data-n="0">Remove</button></div></div><div class="li-p">'+(i.compare>i.price?'<s>'+M(i.compare*i.qty)+'</s>':'')+(i.qty>1?'<small>'+i.qty+' × '+M(i.price)+'</small>':'')+M(i.price*i.qty)+'</div></div>'}).join('');
 var u=V1.up.filter(function(h){return !inC[h]}).slice(0,2);
 b.innerHTML+='<div class="more"><p>'+(left>0?'Get to free shipping':'One more for the road')+'</p><div>'+u.map(function(h){var p=AMOS_P[h];return '<button data-u="'+h+'"><img src="'+im(h)+'" alt="">Add '+V1.nm[h]+'<br>'+M(fv(h).p)+'</button>'}).join('')+'</div></div>';
 f.innerHTML='<p><span>Subtotal</span><span>'+M(d.subtotal)+'</span></p><button class="btn" data-checkout>Checkout</button>'});
$('#cart').addEventListener('click',function(e){var s=e.target.closest('[data-s]'),u=e.target.closest('[data-u]');if(s){var k=s.dataset.s,l=s.getAttribute('aria-label');AmosCart.set(k,+s.dataset.n);var n=l&&$('[data-s="'+k+'"][aria-label="'+l+'"]');(n||$('#cart .x')).focus({preventScroll:true})}if(u){AmosCart.add(u.dataset.u);$('#cart .x').focus({preventScroll:true})}});
window.addEventListener('amos:open-cart',function(){open('cart')});
if(AmosCart.items)window.dispatchEvent(new CustomEvent('amos:cart',{detail:{items:AmosCart.items(),count:AmosCart.count(),subtotal:AmosCart.subtotal()}}));
/* search */
function find(q){q=q.toLowerCase().trim();var hs=Object.keys(AMOS_P),r=q?hs.filter(function(h){var p=AMOS_P[h],t=' '+(V1.nm[h]+' '+p.n+' '+p.l+(p.l==='TastySounds'?' music lollipops':'')+(V1.gift[h]?' gift box gifts':'')).toLowerCase();return q.split(/\s+/).every(function(w){return t.indexOf(' '+w)>-1})}):V1.up.concat(['4d-vegan-gummy-blocks-candy-240g']);
 if(q){var rk=function(h){var n=' '+V1.nm[h].toLowerCase();return n.indexOf(' '+q)===0?0:n.indexOf(' '+q)>0?1:q.split(/\s+/).every(function(w){return n.indexOf(' '+w)>-1})?2:3};r=r.map(function(h,i){return [rk(h),i,h]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(x){return x[2]})}
 $('.srch-r').innerHTML=r.length?r.slice(0,24).map(function(h){var p=AMOS_P[h];return '<a href="'+V1.base+h+'.html"><img src="'+im(h)+'" alt="">'+V1.nm[h]+(V1.bag[h]||'')+'<br>'+(V1.out[h]?'Sold out':M(fv(h).p))+'</a>'}).join(''):'<p>Nothing by that name. Try mango, blocks or lollipop.</p>'}
$('#q').addEventListener('input',function(){find(this.value)});
/* rails */
$$('.best').forEach(function(b){var r=$('.rail',b),p=$('.ar-p',b),n=$('.ar-n',b);function st(){p.disabled=r.scrollLeft<8;n.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-8}function go(d){var c=$('.card',r);r.scrollBy({left:d*(c.offsetWidth+parseFloat(getComputedStyle(r).columnGap)),behavior:calm?'auto':'smooth'})}p.onclick=function(){go(-1)};n.onclick=function(){go(1)};r.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st()});
/* loops */
var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;/* each clip plays once and holds its last frame; it plays again when it comes back into view */if(!e.isIntersecting){v.pause();if(v.ended)v.currentTime=0}else if(e.intersectionRatio>=.3&&!calm&&!v.ended){v.muted=true;var p=v.play();p&&p.catch(function(){})}})},{threshold:[0,.3]});$$('.loop').forEach(function(v){vo.observe(v)});
/* shake on view */
var bg=$('.bags');if(bg&&!calm)new IntersectionObserver(function(e){bg.classList.toggle('go',e[0].isIntersecting)},{threshold:.45}).observe(bg);
/* press */
$$('[data-slides]').forEach(function(s){var a=$$('.sl',s),i=0,b=$$('.sl-n button',s);function go(d){a[i].classList.remove('on');i=(i+d+a.length)%a.length;a[i].classList.add('on')}b[0].onclick=function(){go(-1)};b[1].onclick=function(){go(1)}});
/* collection: filter + sort */
var cl=$('[data-col]');if(cl){var gr=$('.grid',cl),cs=$$('.card',gr),ss=$$('select',cl);cs.forEach(function(c,i){c._i=i});
 var qs=new URLSearchParams(location.search);ss.forEach(function(s){var v=qs.get(s.name);if(v&&$$('option',s).some(function(o){return o.value===v}))s.value=v});
 function run(){var f={};ss.forEach(function(s){f[s.name]=s.value;s.value?qs.set(s.name,s.value):qs.delete(s.name)});var n=0,pr=f.price?f.price.split('-').map(Number):0;
  cs.forEach(function(c){var p=+c.dataset.price,ok=(!f.line||c.dataset.line===f.line)&&(!f.pack||c.dataset.pack===f.pack)&&(!pr||(p>=pr[0]&&p<pr[1]));c.hidden=!ok;n+=ok});
  cs.slice().sort(function(a,b){return f.sort==='lo'?a.dataset.price-b.dataset.price||a._i-b._i:f.sort==='hi'?b.dataset.price-a.dataset.price||a._i-b._i:f.sort==='az'?a.dataset.name.localeCompare(b.dataset.name):a._i-b._i}).forEach(function(c){gr.appendChild(c)});
  $('.c-n',cl).innerHTML='<b>'+n+'</b> '+(n===1?'candy':'candies');$('.none',cl).hidden=!!n;var q=qs.toString();try{history.replaceState(null,'',location.pathname+(q?'?'+q:''))}catch(e){}}
 ss.forEach(function(s){s.onchange=run});$('.none button',cl).onclick=function(){ss.forEach(function(s){s.value=''});run();ss[0].focus()};$('.c-f',cl).onsubmit=function(e){e.preventDefault()};if(ss.some(function(s){return s.value}))run()}
var rl=$('[data-rev]');if(rl)$('select',rl).onchange=function(){var v=this.value;$$('article',rl).forEach(function(a){a.hidden=!!v&&a.dataset.line!==v})};
/* newsletter */
$('.ft-n').addEventListener('submit',function(e){e.preventDefault();var i=$('input',this),p=$('p',this);if(!i.checkValidity()||!i.value){p.textContent='Check that email and try again.';i.focus();return}p.textContent='You\u2019re in. Thank you.';i.value=''});
/* product */
var gal=$('[data-gal]');if(gal){var sl=$$('.p-m>div',gal),th=$('.p-th',gal);sl.forEach(function(d,i){var v=$('video',d),im=$('img',d),b=document.createElement('button');b.innerHTML='<img alt="" src="'+(v?v.poster:im.getAttribute('src'))+'">';if(!d.classList.contains('full'))b.className='c'+(d.classList.contains('wh')?' w':'');b.setAttribute('aria-label','View '+(i+1)+' of '+sl.length);b.setAttribute('aria-pressed',i===0);b.onclick=function(){sl.forEach(function(x,j){x.classList.toggle('on',j===i);th.children[j].setAttribute('aria-pressed',j===i);var w=$('video',x);if(w){j===i&&!calm?w.play():w.pause()}})};th.appendChild(b)});if(sl.length<2)th.hidden=true;
 var q=$('#qty');if(q){$$('[data-q]').forEach(function(b){b.onclick=function(){q.value=Math.min(99,Math.max(1,(parseInt(q.value,10)||1)+ +b.dataset.q))}});q.onchange=function(){q.value=Math.min(99,Math.max(1,parseInt(q.value,10)||1))};
 $$('.vr input').forEach(function(r){r.onchange=function(){var p=+r.dataset.p,c=+r.dataset.c;$('[data-sub]').textContent=r.dataset.t;$$('[data-price]').forEach(function(x){x.tagName!=='ARTICLE'&&(x.textContent=M(p))});$('[data-compare]').hidden=$('[data-off]').hidden=!(c>p);$('[data-compare]').textContent=M(c);$('[data-off]').textContent=Math.round(100*(1-p/c))+'% off';$$('.add,.stick button').forEach(function(b){b.dataset.variant=r.value})}});
 var s=$('.stick'),sb=$('button',s);new IntersectionObserver(function(e){var on=!e[0].isIntersecting&&e[0].boundingClientRect.top<0||(!e[0].isIntersecting&&innerWidth<=800);s.classList.toggle('on',on&&!ftIn);s.dataset.on=on?1:'';sb.tabIndex=on?0:-1;s.setAttribute('aria-hidden',!on)}).observe($('.buy'));
 var ftIn=false,hid=new Set(),ho=new IntersectionObserver(function(es){es.forEach(function(e){hid[e.isIntersecting?'add':'delete'](e.target)});ftIn=hid.size>0;s.classList.toggle('on',!!s.dataset.on&&!ftIn)});ho.observe($('.ft'));ho.observe($('.rel'))}}
/* the pile: real gummies you can push around */
var pl=$('.pile');if(pl){var cv=$('canvas',pl),cx=cv.getContext('2d'),GS={'mango-r':720,'block3-r':272,'jewel1-r':209,'jewel5-r':191,'pair-r':252,'jewel2-r':221,'block5-r':178,'mango2-r':640,'jewel6-r':188,'block1-r':152,'jewel3-r':201,'peeled-r':640,'block2-r':168},GN=Object.keys(GS),G=GN.map(function(n){var i=new Image();i.src=pl.dataset.pile+n+'.webp';return i}),B=[],W,H,D,raf=0,vis=false,ptr=null,still=0;
 function size(){var r=pl.getBoundingClientRect();if(!r.width||(W===r.width&&H===r.height))return;W=r.width;H=r.height;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;var u=Math.max(31,Math.min(82,parseFloat(getComputedStyle(document.documentElement).fontSize)*(W<800?2.1:3.05)));var n=Math.min(190,Math.round(W*H*.44/(u*u*3.9))),s=7;function rnd(){s=(s*16807)%2147483647;return s/2147483647}B=[];var ar=0,am=n*u*u*1.03;for(var i=0;i<260&&ar<am;i++){var g=i%G.length,rr=Math.min(u*(.86+rnd()*.3),GS[GN[g]]/D/2.5);ar+=rr*rr;B.push({x:rr+rnd()*(W-2*rr),y:H-rnd()*H*1.2-rr,px:0,py:0,r:rr,a:rnd()*6.28,w:0,g:g})}B.forEach(function(b){b.px=b.x;b.py=b.y});for(var k=0;k<420;k++)step();draw()}
 function step(){var i,j,k,b,c,n=B.length;for(i=0;i<n;i++){b=B[i];var vx=(b.x-b.px)*.985,vy=(b.y-b.py)*.985;vx=Math.max(-26,Math.min(26,vx));vy=Math.max(-34,Math.min(34,vy));b.px=b.x;b.py=b.y;b.x+=vx;b.y+=vy+.55;if(ptr){var dx=b.x-ptr.x,dy=b.y-ptr.y,d=Math.hypot(dx,dy)||1,m=b.r+ptr.r;if(d<m){b.x+=dx/d*(m-d)*.35;b.y+=dy/d*(m-d)*.35}}}
  for(k=0;k<5;k++){for(i=0;i<n;i++){b=B[i];for(j=i+1;j<n;j++){c=B[j];var x=c.x-b.x,y=c.y-b.y,m2=(b.r+c.r)*.95,q=x*x+y*y;if(q<m2*m2&&q>0){var e=Math.sqrt(q),o=(m2-e)/e*.5;b.x-=x*o;b.y-=y*o;c.x+=x*o;c.y+=y*o}}if(b.x<b.r)b.x=b.r;if(b.x>W-b.r)b.x=W-b.r;if(b.y>H-b.r*.92){b.y=H-b.r*.92;b.px+=(b.x-b.px)*.12}}}
  var mv=0;for(i=0;i<n;i++){b=B[i];var h=b.x-b.px;if(Math.abs(h)<.05&&Math.abs(b.y-b.py)<.12){b.px=b.x;h=0}b.a+=h/b.r;mv=Math.max(mv,Math.abs(h),Math.abs(b.y-b.py)-.3)}still=mv<.25?still+1:0}
 function draw(){cx.setTransform(D,0,0,D,0,0);cx.clearRect(0,0,W,H);B.forEach(function(b){var im=G[b.g];if(!im.complete||!im.naturalWidth)return;var z=2.5*b.r/Math.max(im.naturalWidth,im.naturalHeight);cx.save();cx.translate(b.x,b.y);cx.rotate(b.a);cx.drawImage(im,-im.naturalWidth*z/2,-im.naturalHeight*z/2,im.naturalWidth*z,im.naturalHeight*z);cx.restore()})}
 function loop(){step();draw();raf=vis&&(still<40||ptr)?requestAnimationFrame(loop):0}function go(){still=0;if(!raf&&vis)raf=requestAnimationFrame(loop)}
 function toss(){B.forEach(function(b,i){b.py=b.y+12+(i*7%13);b.px=b.x+((i*5)%15-7)});go()}
 function pt(e){var r=cv.getBoundingClientRect();ptr={x:e.clientX-r.left,y:e.clientY-r.top,r:W<800?46:80};go()}
 cv.addEventListener('pointermove',pt);cv.addEventListener('pointerleave',function(){ptr=null});cv.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')ptr=null});cv.addEventListener('pointerdown',function(e){pt(e);toss()});$('.toss').onclick=toss;
 G.forEach(function(i){i.onload=draw});size();new ResizeObserver(size).observe(pl);var first=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&first&&!calm){first=false;toss()}else if(!vis&&raf){cancelAnimationFrame(raf);raf=0}},{threshold:.25}).observe(pl)}
window.V1ready=1;
})();
