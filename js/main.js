const $$=s=>document.querySelectorAll(s),nav=document.querySelector('nav:last-of-type');
const menu=document.getElementById('menu'),setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
/* foto asli menggantikan ilustrasi bila ada di assets/foto/<nama>.jpg atau .png */
$$('[data-foto]').forEach(m=>['jpg','png'].forEach(x=>{const t=new Image(),s=`assets/foto/${m.dataset.foto}.${x}`;t.onload=()=>m.src=s;t.src=s}));
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -60px'});
$$('section>.wrap').forEach(e=>io.observe(e));
document.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.target;open('https://wa.me/6281310976735?text='+encodeURIComponent(`Halo MB Communication, saya ${f.n.value}. ${f.p.value}`))};
/*v5*/
const $=s=>document.querySelector(s),add=(p,t,c,h)=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;p.append(e);return e};
const art=n=>`<img src="assets/art/${n}.svg" alt="">`,ln='<i></i><i></i><i></i>';
const cards=[['news','<small>HARIAN BRAND</small><h4>Brand lokal luncurkan inovasi baru</h4>'+art('media')+ln,'Media Relations'],
['gold','<div class="ava"></div><h4>@brandanda</h4>'+art('influencer')+'<p>♥ 💬 ↗</p>','Influencer & KOL'],
['navy','<div class="search">🔍 brand anda</div><h4>Halaman 1</h4>'+ln+ln,'SEO & GEO'],
['photo',art('event')+'<h4>Product launching</h4>','Event Organizer'],
['white','<h4>🎙️ Press conference</h4>'+art('rapat')+ln,'Konferensi Pers'],
['blue','<q>Cerita yang tepat, di waktu yang tepat.</q>','Content & Narrative'],
['navy','<h4>Laporan tayang</h4><div class="bars"><b></b><b></b><b></b><b></b><b></b></div><small>Ilustrasi</small>','Monitoring & Report'],
['gold','<h4>Campaign hari ini</h4>'+art('seo')+ln,'Digital Campaign'],
['photo',art('tim')+'<h4>Brand activation</h4>','Brand Activation']];
const stage=$('#stage'),ps=[...cards,...cards].map(([c,h,n])=>{const p=add(stage,'div','pn '+c,h+`<span>${n}</span>`);return p});
let rot=0,v=.06,drag=null,moved=0,hover=false;
stage.onpointerdown=e=>{drag=e.clientX;moved=0};addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);stage.ondragstart=()=>false;
addEventListener('pointermove',e=>{if(drag!==null){const d=e.clientX-drag;moved+=Math.abs(d);rot+=d*.09;drag=e.clientX}$('#glow').style.translate=`${e.clientX}px ${e.clientY}px`});
stage.onmouseenter=()=>hover=true;stage.onmouseleave=()=>hover=false;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function spin(){if(drag===null&&!still)rot+=v;const R=innerWidth<700?900:Math.min(900,Math.max(420,innerWidth*.64));
ps.forEach((p,i)=>{const a=((i*20+rot+10)%360+540)%360-180;p.style.visibility=Math.abs(a)>82?'hidden':'visible';p.style.opacity=Math.min(1,(82-Math.abs(a))/16);p.style.width=R*.33+'px';p.style.marginLeft=-R*.165+'px';p.style.transform=`rotateY(${-a}deg) translateZ(${-R}px)`});
stage.style.perspective=R+'px';stage.style.setProperty('--r',R+'px');requestAnimationFrame(spin)})();
add(document.body,'div','','').id='glow';add(document.body,'div','','').id='prog';
addEventListener('scroll',()=>$('#prog').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');
const words=['berita utama','bahan obrolan','pilihan audiens'];let wi=0;
setInterval(()=>{const e=$('#word');e.textContent=words[++wi%3];e.animate([{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],500)},2600);
const S=[['Brief','Diskusi kebutuhan, tujuan, dan target publikasi.'],['Angle','Menentukan sudut berita yang paling layak tayang.'],['Press release','Ditulis tim berlatar jurnalistik.'],['Distribusi','Dikirim ke media sesuai tier paket.'],['Monitoring','Status tayang dipantau di semua media tujuan.'],['Laporan','Tautan tayang dan dokumentasi lengkap.']];
let cur=0,auto=true;
const go=i=>{cur=i;$('#sn').textContent=i+1;$('#si').src=`assets/art/${['brief','rapat','media','seo','tim','chart'][i]}.svg`;$('.side').style.setProperty('--k',(i+1)/6*360+'deg');$('#st').textContent=S[i][0];$('#sd').textContent=S[i][1];$('#pc').textContent=Math.round((i+1)/6*100)+'%';$('#sb').style.width=(i+1)/6*100+'%';[...$('#pick').children].forEach((b,k)=>b.classList.toggle('on',k==i));$('.show').animate([{opacity:.3,translate:'0 12px'},{opacity:1,translate:'0 0'}],400)};
S.forEach(([t],i)=>add($('#pick'),'button','',`<small>${i+1}</small>${t}`).onclick=()=>{auto=false;go(i)});go(0);setInterval(()=>auto&&go((cur+1)%6),2800);
$$('figure,.price').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-4px)`};c.onmouseleave=()=>c.style.transform=''});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const n=+e.target.dataset.n;let s;const f=t=>{s??=t;const k=Math.min((t-s)/1500,1);e.target.textContent=Math.round(n*k).toLocaleString('id-ID');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}));$$('[data-n]').forEach(e=>co.observe(e));
/* kartu galeri juga memakai foto asli bila tersedia */
$$('#stage img').forEach(m=>{const k=m.src.split('/').pop().replace('.svg','');['jpg','png'].forEach(x=>{const t=new Image(),s=`assets/foto/${k}.${x}`;t.onload=()=>m.src=s;t.src=s})});
/* logo 3D: lapisan bertumpuk, bisa digeser dan diklik */
(()=>{const sc=$('#scene'),lg=$('#logo3d'),N=26;
for(let i=N;i>=0;i--){const m=new Image();m.src='assets/mb-mark.webp';m.alt='';m.style.transform=`translateZ(${-i*1.7}px)`;if(i)m.style.filter=`brightness(${i==N?.8:.5+(1-i/N)*.2})`;lg.append(m)}
const sh=add(lg,'div','','');sh.id='shine';
let ry=-24,rx=8,vy=0,mx=0,my=0,down=null,far=0,t=0;
sc.onpointerdown=e=>{down=e.clientX;far=0;vy=0};
addEventListener('pointermove',e=>{const r=sc.getBoundingClientRect();mx=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/innerWidth*2));my=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/innerHeight*2));if(down!==null){const d=e.clientX-down;down=e.clientX;far+=Math.abs(d);vy=d*.6;ry+=vy}});
const burst=()=>{if(still)return;for(let i=0;i<28;i++){const p=add(sc,'i','spark','');p.style.background=['#f5a300','#0b1e3d','#345aa8'][i%3];const a=i/28*6.28,d=180+Math.random()*90;p.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(300deg)`,opacity:0}],{duration:900,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>p.remove()}};
addEventListener('pointerup',e=>{if(down!==null&&far<6&&!e.target.closest('.orb')){vy=24;burst()}down=null});
addEventListener('pointercancel',()=>down=null);
$$('.orb').forEach((o,i)=>o.onclick=()=>{vy=i%2?20:-20;burst()});
(function f(){t+=.012;if(down===null){ry+=vy;vy*=.93;if(Math.abs(vy)<1){const goal=Math.round(ry/360)*360+(still?-18:mx*34+Math.sin(t)*14);ry+=(goal-ry)*.05}}
rx+=((still?6:-my*18+Math.sin(t*.8)*3)-rx)*.06;lg.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;sh.style.setProperty('--s',50+Math.sin(ry/40)*60+'%');sh.style.visibility=Math.cos(ry*Math.PI/180)>0?'':'hidden';requestAnimationFrame(f)})()})();

const pn=$$('#layanan article.card'),pick=c=>pn.forEach(x=>x.classList.toggle('on',x===c));
pn.forEach((c,i)=>{const d=c.querySelector('details');if(d){const l=add(c,'div','chips',d.querySelector('p').textContent.split(',').map(x=>`<span>${x.trim()}</span>`).join(''));d.remove()}
const m=add(c,'img','shot','');m.alt='';m.src=`assets/art/${['media','influencer','seo','rapat','event'][i]}.svg`;const u=add(c,'a','more','Lihat detail');u.href=`layanan/${['public-relations','influencer','seo','content','event'][i]}.html`;c.tabIndex=0;c.onclick=()=>pick(c);c.onkeydown=e=>{if(e.target===c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(c)}}});pick(pn[0]);

/* v28: tab Visi/Misi di HP */
const tabs=$$('.vm-tabs button');
tabs.forEach(b=>b.onclick=()=>tabs.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).classList.toggle('on',on)}));
/* v28: efek saat scroll */
if(!still){
const q=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{const el=e.target;q.unobserve(el);el.style.opacity='';
el.animate([{opacity:0,translate:el.matches('.vmx li,.contacts a')?'-24px 0':'0 28px'},{opacity:1,translate:'0 0'}],{duration:650,delay:i*90,easing:'cubic-bezier(.2,.7,.3,1)',fill:'backwards'})}),{rootMargin:'0px 0px -40px'});
$$('.bid,.ph,.vmx li,#tentang .stats>div,#paket .price,.incl,.contacts a,#kontak form,.list li,#faq details').forEach(el=>{el.style.opacity=0;q.observe(el)});
/* judul Tentang menyala kata demi kata mengikuti scroll */
const h=$('#reveal'),w=[];
[h,h.querySelector('em')].forEach(box=>[...box.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(x=>{if(!x.trim()){f.append(x);return}const s=document.createElement('span');s.textContent=x;w.push(s);f.append(s)});n.replaceWith(f)}));
const lit=()=>{const k=(innerHeight*.92-h.getBoundingClientRect().top)/(innerHeight*.4)*w.length;w.forEach((s,i)=>s.style.opacity=Math.max(.16,Math.min(1,k-i)))};
addEventListener('scroll',lit,{passive:true});addEventListener('resize',lit);lit();
}
/* v28: di HP daftar media tertutup dulu */
if(matchMedia('(max-width:700px)').matches)$$('.tier').forEach(d=>d.open=false);
/* v29: halaman di belakang menu tidak ikut tergeser */
nav.addEventListener('touchmove',e=>{if(nav.scrollHeight<=nav.clientHeight)e.preventDefault()},{passive:false});
/* v31: di HP, keenam topik Insight jadi satu geseran dengan kartu seragam */
(()=>{const mag=$('.mag');if(!mag)return;
const art=[['Satu kampanye',['Media','Sosial','Influencer']],['Brand Anda',['Kata kunci','Konten','GEO']],['Cerita brand',['Tokoh','Pesan','Emosi']],['Cocok audiens?',['Niche','Jangkauan','Interaksi']],['Bahan liputan',['Momen','Narasumber','Foto']]];
const wrap=document.createElement('div');wrap.className='sw';
wrap.innerHTML='<div class="sw-track"></div><div class="sw-nav"><button type="button" aria-label="Topik sebelumnya">‹</button><div class="sw-dots"></div><button type="button" aria-label="Topik berikutnya">›</button></div>';
const track=wrap.firstChild,dots=wrap.querySelector('.sw-dots'),[prev,next]=wrap.querySelectorAll('button');
track.append(mag.querySelector('.cover').cloneNode(true));
[...mag.querySelectorAll('.list li')].forEach((li,i)=>{const [head,tags]=art[i],c=document.createElement('div');c.className='cover t'+i;
c.innerHTML=`<div class="paper" aria-hidden="true"><b class="pm">${li.querySelector('svg').outerHTML}</b><p class="ph1"><mark>${head}</mark></p>${tags.map(x=>`<u>${x}</u>`).join('')}</div><div class="cover-txt"><small>${li.querySelector('small').innerHTML}</small><h3>${li.querySelector('h3').innerHTML}</h3><span>Segera hadir</span></div>`;const o=li.querySelector('.ov');if(o){const im=document.createElement('img');im.className='cimg';im.alt='';im.src=o.getAttribute('href').replace('.html','.webp');c.querySelector('.paper').replaceWith(im);c.prepend(o.cloneNode());c.querySelector('.cover-txt span').textContent='Baca artikel →'}track.append(c)});
mag.after(wrap);
const cards=[...track.children];let cur=0;
const go=i=>{const c=cards[Math.max(0,Math.min(cards.length-1,i))];track.scrollTo({left:c.offsetLeft-(track.clientWidth-c.offsetWidth)/2,behavior:still?'auto':'smooth'})};
cards.forEach((c,i)=>{const d=document.createElement('i');d.onclick=()=>go(i);dots.append(d)});
const mark=()=>{const m=track.scrollLeft+track.clientWidth/2;let best=1e9;cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-m);if(d<best){best=d;cur=i}});
if(track.scrollLeft<4)cur=0;if(track.scrollLeft>track.scrollWidth-track.clientWidth-4)cur=cards.length-1;
cards.forEach((c,i)=>c.classList.toggle('on',i===cur));[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===cur));prev.disabled=!cur;next.disabled=cur===cards.length-1};
prev.onclick=()=>go(cur-1);next.onclick=()=>go(cur+1);track.addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark()})();
