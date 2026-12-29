(function(){
var d=document,y=function(n){return n.toLocaleString('ja-JP')};
var c=d.getElementById('sg-calc');
if(c){var draw=function(){var t=0,h='';c.querySelectorAll('input:checked').forEach(function(i){var p=+i.dataset.p;t+=p;h+='<div class="row"><span>'+i.dataset.n+'</span><span class="num">'+(h?'＋':'')+y(p)+'円</span></div>'});
d.getElementById('sg-rows').innerHTML=h;d.getElementById('sg-sum').textContent=y(t)};c.addEventListener('change',draw);var I=c.querySelectorAll('input');c.querySelectorAll('[data-v]').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.v.split(',');I.forEach(function(x,i){x.checked=v.indexOf(''+i)>-1});draw()})});draw()}
var s=d.getElementById('sg-self');
if(s){var r=d.getElementById('sg-res'),n=s.querySelectorAll('input').length;s.addEventListener('change',function(){var k=s.querySelectorAll('input:checked').length;
r.textContent=k===n?'お申し込みいただけます。帳簿を点検してから、お受けできるかをお返事します。':'あと'+(n-k)+'つです。'})}
var b=d.querySelector('.sg-bar'),h=d.querySelector('.kzl .hero .go'),e=d.querySelector('.kzl .end');
if(b&&h&&'IntersectionObserver'in window){var a=true,z=false,f=function(){var on=!a&&!z;b.classList.toggle('on',on);b.inert=!on};b.inert=true;
new IntersectionObserver(function(x){a=x[0].isIntersecting||x[0].boundingClientRect.top>0;f()}).observe(h);
if(e)new IntersectionObserver(function(x){z=x[0].isIntersecting;f()}).observe(e)}
})();
