var AI='Illustrative setup · AI-styled from a real photo of the estate';
var G={
ceremony:[['c1',AI,1],['c2','Garden ceremony styling on the estate lawn · Hadjiapostolou Photography'],['c3','Greenery arch on the grounds · Hadjiapostolou Photography'],['c4','Front lawn and palm garden · Greek Exclusive Properties'],['c5','Bride beneath the ivy arch · Hadjiapostolou Photography'],['c6','Palm-lined lawns · Hadjiapostolou Photography']],
reception:[['r1',AI,1],['r2','Main salon and dining room · Greek Exclusive Properties'],['r3','Formal dining with gold mirror · Greek Exclusive Properties'],['r4','Al fresco table styling with sea view · Hadjiapostolou Photography'],['r5','Grand living room · Greek Exclusive Properties'],['r6','Floral tablescape · Hadjiapostolou Photography']],
cocktail:[['k1',AI,1],['k2','Infinity pool over the Aegean · Greek Exclusive Properties'],['k3','Poolside pergola · Greek Exclusive Properties'],['k4','Pool deck and palms · Greek Exclusive Properties'],['k5','Pool and island view · Hadjiapostolou Photography'],['k6','Jacuzzi and helipad · Greek Exclusive Properties']],
terrace:[['t1',AI,1],['t2','Covered terrace deck · Greek Exclusive Properties'],['t3','Sea-view terrace · Greek Exclusive Properties'],['t4','Couple at the terrace table · Hadjiapostolou Photography'],['t5','Palm terrace above the sea · Greek Exclusive Properties'],['t6','Terrace portraits · Hadjiapostolou Photography']],
evening:[['e1',AI,1],['e2',AI,1],['e3','The pool by night · Greek Exclusive Properties'],['e4','Helipad at sunset · Greek Exclusive Properties'],['e5','Sunset over the palms · georgiapapadon.com'],['e6','Golden hour at the pool · Greek Exclusive Properties']]};
var cur='ceremony',idx=0,grid=document.getElementById('grid');
function render(){grid.innerHTML='';G[cur].forEach(function(it,i){var f=document.createElement('figure');f.innerHTML='<img loading="lazy" src="img/'+it[0]+(i===0?'':'-t')+'.jpg" alt="'+it[1].replace(/"/g,'')+'">'+(it[2]?'<span class="badge">Illustrative</span>':'');f.onclick=function(){openLb(i)};grid.appendChild(f)})}
document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');cur=b.dataset.t;render()}});
var lb=document.getElementById('lb'),li=lb.querySelector('img'),lc=lb.querySelector('p');
function openLb(i){idx=i;var it=G[cur][i];li.src='img/'+it[0]+'.jpg';lc.textContent=it[1];lb.classList.add('on')}
function step(d){openLb((idx+d+G[cur].length)%G[cur].length)}
lb.querySelector('.x').onclick=function(){lb.classList.remove('on')};lb.querySelector('.pv').onclick=function(){step(-1)};lb.querySelector('.nx').onclick=function(){step(1)};
lb.onclick=function(e){if(e.target===lb)lb.classList.remove('on')};
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
render();
var nav=document.querySelector('nav');function sc(){nav.classList.toggle('solid',window.scrollY>60)}window.addEventListener('scroll',sc);sc();
document.querySelector('.burger').onclick=function(){document.querySelector('.links').classList.toggle('open')};
document.querySelectorAll('.links a').forEach(function(a){a.onclick=function(){document.querySelector('.links').classList.remove('open')}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
document.getElementById('inq').onsubmit=function(e){e.preventDefault();var f=e.target,v=function(n){return f.elements[n].value};
var body='Name: '+v('name')+'\nEmail: '+v('email')+'\nWedding date: '+v('date')+'\nGuests: '+v('guests')+'\nPackage interest: '+v('pkg')+'\n\n'+v('msg');
window.location.href='mailto:hello@donmansion.example?subject='+encodeURIComponent('Wedding inquiry – '+(v('date')||'date TBC'))+'&body='+encodeURIComponent(body)};