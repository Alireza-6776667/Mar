/* Hokm rooms: show the invite button and the room code box */
(function(){var o=window.selg;if(!o)return;
window.selg=function(k){o(k);if(k==='hokm'){document.getElementById('hl').textContent=_('inv');document.getElementById('jw').hidden=false}};
if(sel==='hokm')window.selg(sel)})();
/* gameVex motion layer: visual only, game logic is untouched */
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var q=function(i){return document.getElementById(i)},S='cubic-bezier(.2,1.3,.35,1)';
var st=document.createElement('style');
st.textContent=[
'.pc.tbl{transition:transform .55s cubic-bezier(.16,1.15,.3,1),opacity .2s!important}',
'#hkz::before{background:radial-gradient(ellipse at center,#16452a,#0a1f13 65%,#050c08);border-color:#1d3a28!important;box-shadow:inset 0 0 40px #000}',
'.gv-ring{position:absolute;width:70px;height:70px;margin:-35px;border-radius:50%;border:2px solid #f5cf3d;pointer-events:none;z-index:19}',
'.hseat.act .av2{animation:gvGlow 1.3s ease-in-out infinite}',
'@keyframes gvGlow{50%{box-shadow:0 0 0 6px #f5cf3d,0 0 40px 8px #f5cf3d99}}',
'#shp:not([hidden]),#st:not([hidden]),#hw:not([hidden]),#lb:not([hidden]),#chs:not([hidden]),#ars:not([hidden]),#hk:not([hidden]),#un:not([hidden]){animation:gvIn .35s cubic-bezier(.2,.9,.3,1)}',
'@keyframes gvIn{from{opacity:0;scale:.94}}',
'button,.cd{-webkit-tap-highlight-color:transparent}',
'button:not(:disabled):active,.cd:active{scale:.94}'
].join('');
document.head.appendChild(st);
function anim(e,k,o){if(e&&e.animate)e.animate(k,o)}
function watch(e,f){if(e)new MutationObserver(f).observe(e,{childList:true,subtree:true,characterData:true})}
/* Hokm: a thrown card lifts, hits the table and sends a ring */
var z=q('hkz');
if(z)new MutationObserver(function(list){list.forEach(function(m){m.addedNodes.forEach(function(n){
if(!n.classList||!n.classList.contains('tbl'))return;
anim(n,[{scale:1.45,boxShadow:'0 30px 30px #000c'},{scale:.92,boxShadow:'0 1px 3px #000',offset:.7},{scale:1}],{duration:520,easing:'ease-in'});
setTimeout(function(){if(!n.isConnected)return;var r=document.createElement('i');r.className='gv-ring';r.style.left=n.style.left;r.style.top=n.style.top;z.appendChild(r);
anim(r,[{scale:.6,opacity:.9},{scale:1.9,opacity:0}],{duration:450,easing:'ease-out',fill:'forwards'});setTimeout(function(){r.remove()},470)},360)})})}).observe(z,{childList:true});
/* deal: cards fly in one by one when a hand grows */
function deal(id){var box=q(id),last=0;watch(box,function(){var c=box.children,n=c.length;
if(n>last){for(var i=last;i<n;i++)anim(c[i],[{translate:'0 -240px',rotate:'-25deg',opacity:0},{translate:'0 0',rotate:'0deg',opacity:1}],{duration:460,delay:(id=='hkd'?450:0)+(i-last)*55,easing:S,fill:'backwards'})}
if(n||id=='uk')last=n})}
deal('hkd');deal('uk');
/* UNO: the top card slams down when it changes */
var top='';watch(q('um'),function(){var c=document.querySelector('#um .tp');if(!c)return;var k=c.textContent+c.style.background;
if(k!==top){top=k;anim(c,[{scale:1.8,rotate:'30deg',opacity:0},{scale:.9,opacity:1,offset:.7},{scale:1,rotate:'0deg'}],{duration:420,easing:'ease-out'})}});
/* trump badge and score pop only when their value changes */
function pop(id){var e=q(id),old='';watch(e,function(){var k=e.textContent+e.querySelectorAll('.on').length;
if(k!==old){old=k;anim(e,[{scale:1},{scale:1.12},{scale:1}],{duration:380,easing:S})}})}
pop('hkt2');pop('hks');
/* v2: real dealing from a centre deck, thinking dots, a colour per game */
var v2=document.createElement('style');
v2.textContent=[
'.gv-back{position:absolute;left:50%;top:50%;width:34px;height:48px;margin:-24px -17px;border-radius:7px;border:2px solid #fff;background:repeating-linear-gradient(45deg,#14452a 0 4px,#1f6b41 4px 8px);box-shadow:0 4px 10px #000a;z-index:25;pointer-events:none}',
'.hseat.act:not(.hs0) .nm::after{content:"•••";display:block;text-align:center;letter-spacing:3px;color:#f5cf3d;animation:gvThink 1s ease-in-out infinite}',
'@keyframes gvThink{50%{opacity:.2;translate:0 -3px}}',
'#hkm:not([hidden]){animation:gvPop .45s '+S+'}',
'@keyframes gvPop{from{opacity:0;scale:.5}}',
'@property --a{syntax:"<color>";inherits:true;initial-value:#6ccf70}',
'@property --d{syntax:"<color>";inherits:true;initial-value:#4fa855}',
'#hm{transition:--a .5s,--d .5s}',
'.cd{transition:translate .45s '+S+',border-color .3s,box-shadow .3s}',
'.cd.sel{translate:0 -10px}'
].join('');
document.head.appendChild(v2);
function back(){var e=document.createElement('i');e.className='gv-back';return e}
function dealFx(){var z=q('hkz');setTimeout(function(){
if(q('hk').hidden)return;var r=z.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,deck=back();z.appendChild(deck);
for(var k=0;k<12;k++)(function(k){var a=z.querySelector('.hs'+k%4+' .av2');if(!a)return;var b=a.getBoundingClientRect(),c=back();z.appendChild(c);
c.animate([{translate:'0 0',rotate:'0deg',opacity:1},{opacity:1,offset:.8},{translate:(b.left+b.width/2-cx)+'px '+(b.top+b.height/2-cy)+'px',rotate:(k%2?200:-200)+'deg',scale:.6,opacity:0}],{duration:420,delay:k*75,easing:'cubic-bezier(.3,.7,.3,1)',fill:'both'}).onfinish=function(){c.remove()}})(k);
setTimeout(function(){deck.remove()},1300)},60)}
var trump='';watch(q('hkt2'),function(){var k=q('hkt2').textContent;if(k&&k!==trump){trump=k;dealFx()}});
var TINT={uno:['#ff8a6b','#e0603f'],hokm:['#8db8f0','#5a8bd0']},pickGame=window.selg;
function tint(k){q('chal').hidden=k!=='snake';q('bb').hidden=k==='hokm';var t=TINT[k],h=q('hm').style;['--a','--d'].forEach(function(v,i){t?h.setProperty(v,t[i]):h.removeProperty(v)});
var c=document.querySelector('.cd[data-k="'+k+'"]');if(c)c.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})}
window.selg=function(k){pickGame(k);tint(k)};tint(sel);
/* menu: game cards arrive in order */
function menu(){var c=q('cs').children;for(var i=0;i<c.length;i++)anim(c[i],[{translate:'60px 0',opacity:0},{translate:'0 0'}],{duration:500,delay:i*80,easing:S,fill:'backwards'})}
menu();
})();
