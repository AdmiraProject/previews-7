(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,R=AmosCart.root,jobs=[];
var clamp=function(x){return x<0?0:x>1?1:x},ease=function(x){return x*x*(3-2*x)},mix=function(a,b,t){return a+(b-a)*t};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var FR={mango:1,lychee:1,peach:1,grape:1,kiwi:1,pineapple:1,watermelon:1,'passion-fruit':1};
function fruit(h){var m=/^peelerz-peelable-gummy-(.+)-flavor-3oz$/.exec(h);return m&&FR[m[1]]?m[1]:''}
function nice(h,n){return(window.V2N&&V2N[h]&&V2N[h][0])||n}
function shot(h,src){var c=window.V2N&&V2N[h]&&V2N[h][1];return c?R+'v2/img/cut/'+c+'-s.webp':h==='4d-gummy-blocks-2-53oz'?R+'v2/img/photo/cupcakes-560.webp':R+src}
function url(h){return V2.p.replace('__h__',h)}

/* header */
var top=$('[data-top]'),shop=$('#shop'),sb=$('[data-shop]');
var clear=$$('[data-clear]');
jobs.push(function(y){top.classList.toggle('down',y>60);var z=innerWidth>=3600?1.8:innerWidth>=2200?1.3:1,m=70*z;top.classList.toggle('solid',!clear.some(function(c){var b=c.getBoundingClientRect();return b.left<2&&b.right>innerWidth-2&&b.top<m*.6&&b.bottom>m}))});
function shopSet(o){shop.hidden=!o;sb.setAttribute('aria-expanded',o)}
sb.onclick=function(){shopSet(shop.hidden)};
document.addEventListener('click',function(e){if(!shop.hidden&&!e.target.closest('#shop,[data-shop]'))shopSet(false)});

/* panels */
var veil=$('[data-veil]'),cur=null,back=null;
function open(n){if(cur)close(true);shopSet(false);cur=$('#p-'+n);if(!cur)return;if(!back)back=document.activeElement;cur.hidden=veil.hidden=false;document.body.classList.add('lock');var f=n==='search'?$('[data-find]'):$('.x',cur);f.focus({preventScroll:true});if(n==='search')find('')}
function close(keep){if(!cur)return;cur.hidden=veil.hidden=true;cur=null;document.body.classList.remove('lock');if(!keep&&back){back.focus({preventScroll:true});back=null}}
document.addEventListener('click',function(e){var o=e.target.closest('[data-open]');if(o){back=o;open(o.dataset.open)}if(e.target.closest('[data-close]'))close()});
veil.onclick=function(){close()};
document.addEventListener('keydown',function(e){
if(e.key==='Escape'){if(cur)close();else if(!shop.hidden){shopSet(false);sb.focus()}}
if(e.key==='Tab'&&cur){var f=$$('a[href],button:not([disabled]),input',cur).filter(function(x){return x.offsetParent});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}}});
addEventListener('amos:open-cart',function(){open('cart')});

/* cart: sold-out options and more than 99 of one candy never go in */
var add0=AmosCart.add;AmosCart.add=function(h,id,n){var p=AMOS_P[h];if(!p)return;var v=p.v.filter(function(x){return id?String(x.id)===String(id):!V2S[x.id]})[0];if(!v||V2S[v.id])return;var has=AmosCart.items().filter(function(i){return String(i.id)===String(v.id)})[0];n=Math.min(Math.floor(+n)||1,99-(has?has.qty:0));if(n>0)add0(h,v.id,n)};
var gone=$('[data-gone]');if(window.V2Cut){gone.textContent=V2Cut===1?'We took out 1 candy that is sold out or no longer in the shop.':'We took out '+V2Cut+' candies that are sold out or no longer in the shop.';gone.hidden=false}
var L=$('[data-lines]');
addEventListener('amos:cart',function(e){var d=e.detail,sub=Math.round(d.subtotal*100)/100,over=d.items.filter(function(i){return i.qty>99})[0];
if(over)return AmosCart.set(over.id,99);
$('[data-empty]').hidden=d.count>0;$('[data-sum]').hidden=!d.count;
$('[data-ship]').textContent=sub>AmosCart.FREE_SHIP?'Your US shipping is free':sub===AmosCart.FREE_SHIP?'Add one more candy for free US shipping':'Add over '+AmosCart.money(AmosCart.FREE_SHIP-sub)+' for free US shipping';
$('[data-track]').style.scale=clamp(d.subtotal/AmosCart.FREE_SHIP)+' 1';
var act=document.activeElement,key=act&&act.dataset?act.dataset.k:null;
L.innerHTML=d.items.map(function(i){var f=fruit(i.handle);
return '<div class="li"><a href="'+url(i.handle)+'" tabindex="-1" aria-hidden="true">'+(f?'<img class="fr" src="'+R+'v2/img/thumb/'+f+'.webp" alt="">':'')+'<img'+(/cupcakes/.test(shot(i.handle,i.img))?' class="fr"':'')+' src="'+shot(i.handle,i.img)+'" alt=""></a><h3><a href="'+url(i.handle)+'">'+esc(nice(i.handle,i.name))+'</a></h3><b>'+AmosCart.money(i.price*i.qty)+'</b><small>'+esc(V2O[i.id]||'')+'</small><div class="row"><div class="qty"><button type="button" data-k="m'+i.id+'" data-set="'+i.id+'" data-n="'+(i.qty-1)+'" aria-label="One less">−</button><span>'+i.qty+'</span><button type="button" data-k="p'+i.id+'" data-set="'+i.id+'" data-n="'+(i.qty+1)+'"'+(i.qty>98?' disabled':'')+' aria-label="One more">+</button></div><button class="rm" type="button" data-set="'+i.id+'" data-n="0">Remove</button></div></div>'}).join('');
if(cur&&cur.id==='p-cart'&&act&&!document.contains(act)){var n=key&&$('[data-k="'+key+'"]');(n||$('.x',cur)).focus({preventScroll:true})}});
L.addEventListener('click',function(e){var b=e.target.closest('[data-set]');if(b)AmosCart.set(b.dataset.set,+b.dataset.n)});

/* search */
var q=$('[data-find]'),out=$('[data-found]');
function plain(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function near(a,b){var m=a.length>6?2:1,p=[],i,j,q,o;if(a.length<4||Math.abs(a.length-b.length)>m)return false;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){q=p[0];p[0]=i;for(j=1;j<=b.length;j++){o=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,q+(a[i-1]!==b[j-1]));q=o}}return p[b.length]<=m}
function words(s){return s.split(/[^a-z0-9]+/).filter(Boolean)}
/* names first (exact, then single candies, then sets), then everything that matches in the details */
function find(t,every){t=words(plain(t)).join(' ');var w=t?t.split(' '):[],all=Object.keys(AMOS_P),one=t.replace(/ /g,''),name=function(h){return words(plain(nice(h,AMOS_P[h].n))).join(' ')},
txt=function(h){var p=AMOS_P[h],s=words(plain(name(h)+' '+p.n+' '+p.l+' '+V2N[h][2]+' '+V2N[h][6]+' '+h)).join(' ');return s+' '+s.replace(/ /g,'')},
hit=function(s,x){return s.indexOf(x)>-1},near2=function(s,x){return hit(s,x)||words(s).some(function(y){return near(x,y)||x.length>3&&y.length>x.length&&near(x,y.slice(0,x.length+1))})},
sure=function(h){var s=txt(h);return w.every(function(x){return hit(s,x)})||one.length>4&&hit(s,one)},
rank=function(h){var n=name(h),c=n.replace(/ /g,''),s=V2N[h][5]?0:1,i=w.every(function(x){return hit(n,x)})||hit(c,one);return n===t||c===one?0:i?1+s*2+(n.indexOf(t)?1:0):5+s},
hs=t?all.filter(sure):all.filter(fruit);if(t&&!hs.length)hs=all.filter(function(h){var s=txt(h);return w.every(function(x){return near2(s,x)})});
if(t){var at={};hs.forEach(function(h,i){at[h]=rank(h)*100+i+(/christmas|halloween/.test(h)?50:0)+(/shakitz/.test(h)&&!/shak/.test(t)?130:0)});hs.sort(function(a,b){return at[a]-at[b]})}
out.innerHTML=hs.slice(0,every?99:12).map(function(h){var p=AMOS_P[h];return '<a href="'+url(h)+'"><span><img src="'+shot(h,p.img)+'" alt="" loading="lazy"></span><span>'+esc(nice(h,p.n))+(V2N[h][2]?'<small>'+esc(V2N[h][2])+'</small>':'')+'</span><span>'+(V2N[h][4]?'Sold out':AmosCart.money(V2N[h][3]))+'</span></a>'}).join('')+(hs.length>12&&!every?'<button type="button" class="see all" data-all>See all '+hs.length+' results</button>':'')||'<p>No candy by that name. Try mango, blocks or lollipop.</p>'}
out.addEventListener('click',function(e){if(e.target.closest('[data-all]')){find(q.value,1);var n=out.children[12];n&&n.focus({preventScroll:true})}});
q.addEventListener('input',function(){find(q.value)});

/* newsletter: nothing is sent */
$('[data-news]').addEventListener('submit',function(e){e.preventDefault();var i=$('input',this),m=$('[data-news-msg]',this);if(!i.checkValidity()){m.textContent='That email looks off. Check it and try again.';i.focus();return}m.textContent='Thank you. You’re on the list.';i.value=''});

/* clips play only on screen; the ones with people play once and stay on their last frame until they leave the screen */
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(calm)return;if(e.intersectionRatio>=.2){if(!v.ended)v.play().catch(function(){})}else{v.pause();if(!e.isIntersecting&&v.ended)v.currentTime=0}})},{threshold:[0,.2]});
$$('video.loop').forEach(function(v){v.muted=true;if(calm){if(v.dataset.end)v.poster=v.dataset.end;return}io.observe(v)});

/* sliders */
$$('[data-slider]').forEach(function(s){var r=$('[data-rail]',s),a=$('[data-prev]',s),b=$('[data-next]',s);
function st(){a.disabled=r.scrollLeft<8;b.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-8;a.parentNode.hidden=a.disabled&&b.disabled}
function go(d){r.scrollBy({left:d*Math.max(336,Math.min(1344,r.clientWidth*.8)),behavior:calm?'auto':'smooth'})}
a.onclick=function(){go(-1)};b.onclick=function(){go(1)};r.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);
function tab(t){$$('.card',r).forEach(function(c){c.hidden=(' '+c.dataset.tags+' ').indexOf(' '+t+' ')<0});r.scrollLeft=0;st()}
$$('[data-tab]',s).forEach(function(t){t.onclick=function(){$$('[data-tab]',s).forEach(function(x){x.setAttribute('aria-pressed',x===t)});tab(t.dataset.tab)}});
if($('[data-tab]',s))tab('best');else st()});

/* opening: the photo is a skin; its lower corner curls up and rolls away */
var peel=$('[data-peel]');
if(peel&&!calm){var skin=$('.skin',peel),pin=$('.open-pin',peel),ut=$('.under-text',peel),cv=$('.curl',peel),gl=null,U={},lift=0;
try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false})}catch(e){}
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',FS=`precision highp float;
uniform vec2 r;uniform float dpr,c,w,m,bow,sd;uniform vec2 n;
float ns(float s){s*=850./(length(r)*.5);return sin(s*.0061+sd)*.5+sin(s*.0137+sd*2.3)*.3+sin(s*.0029-sd)*.6;}
float grain(vec2 p){return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y*dpr-gl_FragCoord.y)/dpr;vec2 t=vec2(-n.y,n.x);
float s=dot(p-r*.5,t);float S=length(r)*.5;float d=dot(p,n)-c+bow*(s*s)/(S*S)+ns(s)*w*.018;
vec2 f=p-n*d;float ax=(r.x-f.x)/n.x,ay=(r.y-f.y)/n.y,sk=w*.9,hh=clamp(.5+.5*(ay-ax)/sk,0.,1.);float av=mix(ay,ax,hh)-sk*hh*(1.-hh)+m;
float k=clamp(av/(w*1.05),0.,4.);float ww=w*(1.-exp(-k*1.35));
if(ww<1.5||av<0.){gl_FragColor=vec4(0.);return;}
float R=min(ww*.30,w*.30);float e1=R*.95,e0=-(ww-R)*(1.+.13*ns(s*.9+90.)*min(k,1.));float px=1.1/dpr;
float inn=smoothstep(e0-px,e0+px,d)*(1.-smoothstep(e1-px,e1+px,d));
float u=clamp((d-e0)/(e1-e0),0.,1.);
/* inner side of the skin: it turns up over the fold (d near e1), then lies almost flat and thins toward its free edge */
float x=clamp((d-(e1-R*1.55))/(R*1.55),0.,1.);float turn=sqrt(max(0.,1.-x*x));
float lum=mix(.0,1.,pow(turn,1.25));
lum-=.13*smoothstep(.62,.0,u);
lum+=.075*ns(s*1.5+d*.8+sd)*turn;
vec3 deep=vec3(.80,.44,.035),mid=vec3(.972,.672,.105),hi=vec3(.992,.775,.245);
vec3 col=mix(deep,mid,smoothstep(-.05,.86,lum));col=mix(col,hi,smoothstep(.80,1.12,lum));
col+=vec3(.075,.085,.09)*exp(-pow((d-(e1-R*1.75))/(R*.5),2.))*(.75+.4*ns(s*1.3+4.));
col*=1.-.022*(grain(p*1.2)-.5);
/* faint pores and fibres of real mango skin, fixed to the skin */
vec2 pg=vec2(s,d)/(length(r)*.0036),pi=floor(pg),po=vec2(grain(pi+3.),grain(pi+17.))*.5+.25;float pd=length(pg-pi-po);
col*=1.-.05*step(.62,grain(pi+41.))*(1.-smoothstep(.04,.07+.12*grain(pi+59.),pd))-.022*(ns(s*7.+40.)*.5+.5);
float edge=d-e0;col=mix(col,vec3(.995,.80,.33),.55*exp(-pow((edge-5.)/3.2,2.)));col=mix(col,vec3(.86,.45,.07),.8*(1.-smoothstep(.6,2.6,edge)));
/* what the roll does to the page under it and to the skin it lies on */
float a=0.;
if(d>(e0+e1)*.5){float q=max(0.,d-e1);a=.40*exp(-q/(ww*.06+3.))+.24*exp(-q/(ww*.34+8.));}
else{float q=max(0.,e0-d);a=.30*exp(-q/(ww*.03+2.5))+.13*exp(-q/(ww*.17+6.));}
a*=smoothstep(0.,.5,k);
vec3 sh=vec3(.29,.10,.02);
gl_FragColor=vec4(mix(sh*a,col,inn),mix(a,1.,inn));}`;
if(gl){var sh=function(t,x){var o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))gl=null;else{gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);['r','dpr','c','w','m','bow','sd','n'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)})}}
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();gl=null;cv.style.display='none'});
var last='';
jobs.push(function(y,vh){var W=pin.clientWidth,H=pin.clientHeight,run=peel.offsetHeight-H,p=clamp((y-peel.offsetTop)/(run*.92));ut.style.opacity=clamp(1-(y-peel.offsetTop-run)/(vh*.2));ut.style.visibility=p>.3&&y<peel.offsetTop+run+vh*.2?'visible':'hidden';if(y>peel.offsetTop+peel.offsetHeight)return;
var mn=Math.min(W,H),k=Math.min(1.5,Math.max(.7,W/H*.62)),q=Math.sqrt(1+k*k),nx=1/q,nyy=k/q,L=(W+k*H)/q,g=ease(p),rest=mn*(W>H*2.6?.34:.27)+mn*.12*lift,
w=mn*(.19+.05*lift)+mn*.20*ease(clamp(p*2.2)),t=rest+g*(L*1.03+w*1.2-rest),c=L-t,bow=mn*.10*Math.sin(Math.PI*clamp(p*1.05)),m=mn*1.4,sd=1.3+g*2.2,key=[W,H,t.toFixed(2),lift.toFixed(3)].join();
if(key===last)return;last=key;
/* the skin ends under the roll, along the same bent line */
var S=Math.hypot(W,H)/2,tx=-nyy,ty=nx,far=S*2.4,pts=[],i,s2,ns=function(s){s*=850/S;return Math.sin(s*.0061+sd)*.5+Math.sin(s*.0137+sd*2.3)*.3+Math.sin(s*.0029-sd)*.6};
for(i=0;i<=64;i++){s2=-S*1.02+i/64*S*2.04;var base=c-bow*s2*s2/(S*S)-ns(s2)*w*.018,o0=(W/2*nx+H/2*nyy),dx=base-o0;pts.push([W/2+tx*s2+nx*dx,H/2+ty*s2+nyy*dx])}
var A=pts[0],Z=pts[64];pts.push([Z[0]-nx*far,Z[1]-nyy*far],[A[0]-nx*far,A[1]-nyy*far]);
skin.style.clipPath='polygon('+pts.map(function(a){return a[0].toFixed(1)+'px '+a[1].toFixed(1)+'px'}).join(',')+')';
var gone=c<-w;skin.style.visibility=c<=0&&p>.9?'hidden':'';cv.style.visibility=gone||p>=1?'hidden':'';
if(gl&&!gone){var dp=Math.min(devicePixelRatio||1,3840/W),cw=Math.round(W*dp),ch=Math.round(H*dp);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;gl.viewport(0,0,cw,ch)}
gl.uniform2f(U.r,W,H);gl.uniform1f(U.dpr,cw/W);gl.uniform1f(U.c,c);gl.uniform1f(U.w,w);gl.uniform1f(U.m,m);gl.uniform1f(U.bow,bow);gl.uniform1f(U.sd,sd);gl.uniform2f(U.n,nx,nyy);gl.drawArrays(gl.TRIANGLES,0,3)}});
/* nobody scrolling yet: the corner lifts a little, once */
setTimeout(function(){if(scrollY>4)return;var t0=performance.now();(function f(t){var x=clamp((t-t0)/2100);lift=scrollY>4?lift*.86:Math.sin(Math.PI*Math.pow(x,.72))*(1+.0*x);if(x>=1)lift=0;ask();if(x<1||lift>.004)requestAnimationFrame(f)})(t0)},1300)}

/* flavor world */
var J=$('[data-journey]');
if(J){var slot=$('[data-slot]'),land=$('[data-land-pack]'),lbg=$('[data-land-bg]'),trav=$('[data-trav]'),now='mango',picks=$$('[data-pick]'),boxes=[slot,land,trav],name=$('[data-w-name]'),addb=$('[data-w-add]');
function pics(el,k){var o=$$('picture',el),c=o[o.length-1],n=c.cloneNode(true);$$('source,img',n).forEach(function(x){['src','srcset'].forEach(function(a){if(x.getAttribute(a))x.setAttribute(a,x.getAttribute(a).split(now).join(k))})});var im=$('img',n);im.loading='eager';if(im.alt)im.alt='Peelerz '+k.replace('-',' ')+', 3oz bag';return n}
function swap(el,k){var old=$$('picture',el),n=pics(el,k);n.classList.add('out');el.appendChild(n);var im=$('img',n),done=false,go=function(){if(done)return;done=true;requestAnimationFrame(function(){requestAnimationFrame(function(){n.classList.remove('out');setTimeout(function(){old.forEach(function(o){o.remove()})},calm?30:650)})})};(im.decode?im.decode():Promise.resolve()).then(go,go);setTimeout(go,1200)}
function hydrate(k){var s=$('.sc[data-k="'+k+'"]'),t=$('template',s);if(t){s.appendChild(t.content);t.remove()}return s}
function choose(k,focus){var b=picks.filter(function(x){return x.dataset.pick===k})[0];if(focus){b.focus({preventScroll:true});}if(k===now)return;
var s=hydrate(k),im=$('img',s),want=k;boxes.forEach(function(x){swap(x,k)});swap(lbg,k);now=k;
var show=function(){if(want!==now)return;$$('.sc').forEach(function(x){x.classList.toggle('on',x===s)});J.dataset.fruit=k};im.decode?im.decode().then(show,show):show();
picks.forEach(function(x){var on=x===b;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1});
var pk=b.parentNode;if(pk.scrollWidth>pk.clientWidth)pk.scrollTo({left:b.offsetLeft-pk.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'});
name.textContent=k.replace('-',' ');name.href=b.dataset.url;$('[data-land]').href=b.dataset.url;$('[data-w-price]').textContent=b.dataset.price;$('[data-w-was]').textContent=b.dataset.was;addb.dataset.addToCart=b.dataset.h;addb.dataset.variant=b.dataset.v}
picks.forEach(function(b,i){b.onclick=function(){choose(b.dataset.pick)};b.onkeydown=function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();choose(picks[(i+d+picks.length)%picks.length].dataset.pick,true)}};b.onpointerenter=function(){hydrate(b.dataset.pick)}});
var W=$('[data-world]'),sx=null,sy;W.addEventListener('touchstart',function(e){sx=e.target.closest('.picks')?null:e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
W.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy)){var i=picks.map(function(x){return x.dataset.pick}).indexOf(now);choose(picks[(i+(dx<0?1:-1)+picks.length)%picks.length].dataset.pick)}},{passive:true});
new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();picks.forEach(function(b){hydrate(b.dataset.pick)})}},{rootMargin:'100%'}).observe(W);
var steps=$$('.how li'),how=$('[data-how]'),mid=$('[data-mid]');
if(!calm)jobs.push(function(y,vh){
var a=slot.getBoundingClientRect(),c=land.getBoundingClientRect(),jt=J.getBoundingClientRect().top,h=how.getBoundingClientRect(),run=-jt,arrive=h.top-jt,leave=h.bottom-jt-vh,end=c.top-jt+c.height/2-vh*.54;
var phone=innerWidth<700;end=phone?leave+vh:Math.max(end,leave+vh*.55);var on=run>0&&run<end;
J.classList.toggle('flying',on);J.classList.toggle('landed',run>=end);J.style.setProperty('--fade',clamp(1-run/(vh*.16)).toFixed(2));if(phone){how.classList.toggle('wait',run<arrive*.97)}
var i=clamp((run-arrive*.7)/(leave-arrive*.7));steps.forEach(function(s,n){s.classList.toggle('on',n===Math.min(2,Math.floor(i*3)))});
if(!on)return;
var g=mid.getBoundingClientRect(),mh=phone?Math.min(g.height*.86,innerWidth*.86):Math.min(vh*.66,1100,g.width*1.22),mx=g.left+g.width/2,my=phone?g.top-mid.parentNode.getBoundingClientRect().top+g.height/2:vh*.53,
t1=ease(clamp(run/arrive)),t2=phone?0:clamp((run-leave)/(end-leave)),e2=ease(t2),
H=mix(a.height,mh,t1)*(1+.05*Math.sin(Math.PI*clamp((run-arrive)/(leave-arrive)))),x=mix(a.left+a.width/2,mx,t1),yy=mix(a.top+run+a.height/2,my,t1),r=-7*Math.sin(Math.PI*t1/2)*(1-e2);
H=mix(H,c.height,e2);x=mix(x,c.left+c.width/2,e2);yy=mix(yy,c.top+c.height/2,Math.pow(t2,7))-(phone?Math.max(0,run-leave):0);
var bw=trav.offsetWidth,bh=bw*1569/1171,s=H/bh;
trav.style.transform='translate('+x.toFixed(2)+'px,'+yy.toFixed(2)+'px) rotate('+r.toFixed(2)+'deg) scale('+s.toFixed(4)+') translate('+(-bw/2)+'px,'+(-bh/2)+'px)'});
var size=function(){trav.style.width=Math.round(slot.offsetWidth)+'px';trav.style.height=Math.round(slot.offsetHeight)+'px'};size();addEventListener('resize',size)}

/* filters and sort */
var G=$('[data-grid]');
if(G){var box=$('[data-cards]',G),all=[].slice.call(box.children),tabs=$$('[data-f]',G),cnt=$('[data-count]',G),sel=$('[data-sort]',G);
var show=function(f){var n=0;all.forEach(function(c){var on=!f||(' '+c.dataset.tags+' ').indexOf(' '+f+' ')>-1;c.hidden=!on;n+=on});tabs.forEach(function(t){t.setAttribute('aria-pressed',t.dataset.f===f)});if(cnt){cnt.textContent=n+(n===1?' candy':' candies');fill(n)}};
/* wide screens: pick the column count that leaves the last row fullest */
var fill=function(n){var best=4,gap=9;(innerWidth>=3600?[7,6,5,4]:[6,5,4]).forEach(function(c){var g=(c-n%c)%c;if(g<gap){gap=g;best=c}});box.style.setProperty('--cols',n<4?3:best)};if(cnt)fill(all.length);
tabs.forEach(function(t){t.onclick=function(){show(t.dataset.f);history.replaceState(null,'',t.dataset.f?'#'+t.dataset.f:location.pathname+location.search);t.parentNode.scrollTo({left:t.offsetLeft-t.parentNode.offsetLeft-20,behavior:calm?'auto':'smooth'})}});
if(sel)sel.onchange=function(){var v=sel.value,o=all.slice();if(v==='low'||v==='high')o.sort(function(a,b){return(a.dataset.p-b.dataset.p)*(v==='low'?1:-1)});if(v==='az')o.sort(function(a,b){return a.dataset.n.localeCompare(b.dataset.n)});o.forEach(function(c){box.appendChild(c)})};
var fromHash=function(){var h=location.hash.slice(1);if(tabs.some(function(t){return t.dataset.f===h&&h}))show(h)};fromHash();addEventListener('hashchange',fromHash)}

/* product page */
var buy=$('[data-buy]');
if(buy){$$('[name=variant]',buy).forEach(function(r){r.onchange=function(){var p=+r.dataset.price,w=+r.dataset.was;$$('[data-main-add]').forEach(function(b){b.dataset.variant=r.value});$$('[data-p-price]').forEach(function(x){x.textContent=AmosCart.money(p)});$('[data-p-was]').textContent=w>p?AmosCart.money(w):'';$('[data-p-off]').textContent=w>p?Math.round(100*(1-p/w))+'% off':''}});
var qi=$('#qty');$$('[data-q]',buy).forEach(function(b){if(b.tagName==='BUTTON')b.onclick=function(){qi.value=Math.max(1,Math.min(99,(parseInt(qi.value,10)||1)+ +b.dataset.q))}});qi.onchange=function(){qi.value=Math.max(1,Math.min(99,parseInt(qi.value,10)||1))};
buy.addEventListener('submit',function(e){e.preventDefault()});
var st=$('[data-stick]'),seen=1,low=0;function bar(){st.classList.toggle('on',!seen&&!low)}
new IntersectionObserver(function(e){seen=e[0].isIntersecting;bar()},{rootMargin:'0px 0px -60px 0px'}).observe($('.buy-row'));
new IntersectionObserver(function(e){low=e[0].boundingClientRect.top<innerHeight;bar()}).observe($('.more'))}

addEventListener('load',function(){setTimeout(function(){$$('img[loading=lazy]').forEach(function(i){if(i.getClientRects().length)i.loading='eager'})},400)});
var tick=false;function run(){tick=false;var y=scrollY,vh=document.documentElement.clientHeight;jobs.forEach(function(j){j(y,vh)})}
function ask(){if(!tick){tick=true;requestAnimationFrame(run)}}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);run();
})();
