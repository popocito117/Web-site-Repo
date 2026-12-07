(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,ph=document.getElementById('ph'),ti=document.getElementById('title'),cr=document.getElementById('cred'),st=ph.parentNode;
var m=document.getElementById('mani'),ps=m.querySelectorAll('p:not(.q)');
var sp=[];ps.forEach(function(p){p.innerHTML=p.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');});
var ws=m.querySelectorAll('.w'),pz=document.querySelectorAll('[data-p]');
function f(){var vh=innerHeight,h=Math.min(1,Math.max(0,scrollY/(vh*.9)));
st.style.setProperty('--z',(1.04+h*.1).toFixed(3));st.style.setProperty('--k',(1-h*1.05).toFixed(3));st.style.setProperty('--t',(1-h*.1).toFixed(3));
ph.style.setProperty('--z',(1.04+h*.1).toFixed(3));ph.style.setProperty('--k',(1-h*1.05).toFixed(3));ti.style.setProperty('--k',(1-h*1.2).toFixed(3));ti.style.setProperty('--t',(1-h*.1).toFixed(3));cr.style.setProperty('--k',(1-h*1.4).toFixed(3));
var r=m.getBoundingClientRect(),pr=Math.min(1,Math.max(0,(vh*.75-r.top)/(r.height+vh*.2))),n=Math.floor(pr*ws.length*1.04);
for(var i=0;i<ws.length;i++)ws[i].classList.toggle('on',i<n);
pz.forEach(function(e){var b=e.getBoundingClientRect(),t=Math.min(1,Math.max(0,(vh-b.top)/(vh+b.height)));e.style.setProperty('--p',(1.08-t*.08).toFixed(3));});
requestAnimationFrame(f);}
if(!rm)requestAnimationFrame(f);else ws.forEach(function(w){w.classList.add('on')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('.fade').forEach(function(e,i){e.style.transitionDelay=(i%3)*80+'ms';io.observe(e)});
})();
