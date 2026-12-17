(function(){
var d=document,q=location.search;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(d.documentElement.classList.contains('anim')&&'IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -4% 0px'});
 [].forEach.call(d.querySelectorAll('.rv'),function(el){io.observe(el)});
}
var items=[].slice.call(d.querySelectorAll('[data-mega]'));
function set(li,on){li.classList.toggle('open',on);li.querySelector('button').setAttribute('aria-expanded',on?'true':'false')}
function closeAll(ex){items.forEach(function(li){if(li!==ex)set(li,false)})}
var desk=function(){return window.matchMedia('(min-width:1301px)').matches};
items.forEach(function(li){
 var b=li.querySelector('button');
 b.addEventListener('click',function(e){e.stopPropagation();var on=!li.classList.contains('open');closeAll(li);set(li,on)});
 li.addEventListener('mouseenter',function(){if(desk()){closeAll(li);set(li,true)}});
 li.addEventListener('mouseleave',function(){if(desk())set(li,false)});
});
d.addEventListener('click',function(e){if(!e.target.closest('[data-mega]'))closeAll()});
d.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
var mb=d.getElementById('mb'),mn=d.getElementById('mnav');
if(mb&&mn){mb.addEventListener('click',function(){var on=mn.hidden;mn.hidden=!on;mb.setAttribute('aria-expanded',on?'true':'false')})}
/* table of contents: collapsed on narrow screens, current-section marker */
var toc=d.querySelector('details.toc');
if(toc&&window.matchMedia('(max-width:1100px)').matches)toc.removeAttribute('open');
var links=[].slice.call(d.querySelectorAll('.toc a'));
if(links.length&&'IntersectionObserver' in window){
 var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
 var so=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){links.forEach(function(a){a.removeAttribute('aria-current')});var a=map[e.target.id];if(a)a.setAttribute('aria-current','true')}
 })},{rootMargin:'-20% 0px -70% 0px',threshold:0});
 Object.keys(map).forEach(function(id){var el=d.getElementById(id);if(el)so.observe(el)});
}
})();
/* 期限つきの表示（「NEW」の印・トップの季節の案内）：data-until の日を過ぎたら隠す。生成し直さなくても古い表示が残らないようにする */
(function(){var t=new Date(),k=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);
 document.querySelectorAll('[data-until]').forEach(function(el){var u=el.getAttribute('data-until');if(!u)return;
  if(el.classList.contains('new')?k>=u:k>u)el.hidden=true})})();
/* 報告書の見本：縮小画像を押すと、同じ見本の頁を <dialog> で拡大して見せる。dialog が無いブラウザや、スクリプトが動かないときは、リンク先の画像がそのまま開く */
(function(){var d=document,ths=[].slice.call(d.querySelectorAll('a[data-lb]'));
 if(!ths.length||typeof HTMLDialogElement!=='function')return;
 var dl=d.createElement('dialog');dl.className='lb';dl.setAttribute('aria-label','報告書の見本の拡大');
 dl.innerHTML='<div class="lb-in"><div class="lb-bar"><span class="smp-tag">見本</span><span class="lb-t"></span><button type="button" class="lb-x" aria-label="閉じる">閉じる</button></div>'+
  '<figure class="lb-fig"><img alt=""></figure>'+
  '<div class="lb-ft"><span class="lb-n"></span><span>会社名・人物・物件・数値はすべて架空です</span><span class="lb-nav"><button type="button" class="lb-p" aria-label="前の頁">←</button><button type="button" class="lb-nx" aria-label="次の頁">→</button><a class="lb-open" target="_blank" rel="noopener">画像だけを開く</a></span></div></div>';
 d.body.appendChild(dl);
 var img=dl.querySelector('img'),tt=dl.querySelector('.lb-t'),nn=dl.querySelector('.lb-n'),op=dl.querySelector('.lb-open'),
  pv=dl.querySelector('.lb-p'),nx=dl.querySelector('.lb-nx'),set=[],i=0,from=null;
 function show(k){i=k;var a=set[i],im=a.querySelector('img');img.src=a.getAttribute('href');img.alt=im?im.alt:'';
  tt.textContent=im?im.alt.replace('の見本：','　'):'';nn.textContent=(i+1)+' / '+set.length;op.href=a.getAttribute('href');
  pv.disabled=i===0;nx.disabled=i===set.length-1;}
 ths.forEach(function(a){a.addEventListener('click',function(ev){if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.button)return;ev.preventDefault();
  var g=a.getAttribute('data-lb');set=ths.filter(function(x){return x.getAttribute('data-lb')===g});from=a;
  show(set.indexOf(a));d.body.classList.add('lb-lock');dl.showModal();dl.querySelector('.lb-x').focus();});});
 dl.querySelector('.lb-x').addEventListener('click',function(){dl.close()});
 pv.addEventListener('click',function(){if(i>0)show(i-1)});nx.addEventListener('click',function(){if(i<set.length-1)show(i+1)});
 dl.addEventListener('click',function(ev){if(ev.target===dl||ev.target.classList.contains('lb-fig'))dl.close()});
 dl.addEventListener('keydown',function(ev){if(ev.key==='ArrowLeft'&&i>0)show(i-1);if(ev.key==='ArrowRight'&&i<set.length-1)show(i+1)});
 dl.addEventListener('close',function(){d.body.classList.remove('lb-lock');img.removeAttribute('src');if(from)from.focus()});
})();