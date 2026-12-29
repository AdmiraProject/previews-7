/* V2 only, runs before the shared cart: a cart saved earlier may hold candy that sold out or left the store.
   Those lines are dropped, quantities are kept between 1 and 99, and the drawer says so. */
(function(){
var K='amos-cart-v1',ok={},c,out=[],cut=0,seen={};
Object.keys(window.AMOS_P||{}).forEach(function(h){AMOS_P[h].v.forEach(function(v){ok[v.id]=1})});
try{c=JSON.parse(localStorage.getItem(K))}catch(e){}
if(Array.isArray(c))c.forEach(function(l){var id=l&&String(l.id),q=l&&Math.floor(+l.qty);if(!id||!ok[id]||V2S[id]){cut++;return}if(!(q>0))return;if(seen[id]){seen[id].qty=Math.min(99,seen[id].qty+q);return}out.push(seen[id]={id:l.id,qty:Math.min(99,q)})});
try{if(c)localStorage.setItem(K,JSON.stringify(out))}catch(e){}
window.V2Cut=cut})();
