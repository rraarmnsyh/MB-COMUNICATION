const ul=document.querySelector('ul'),items=[...ul.querySelectorAll('li:not(.cta)')];
items.forEach((li,i)=>li.style.animationDelay=i*60+'ms');
if(matchMedia('(max-width:640px)').matches){
  const box=document.createElement('div');box.className='pick';box.setAttribute('aria-live','polite');ul.before(box);ul.classList.add('tap');
  const pick=li=>{
    items.forEach(x=>{x.classList.toggle('on',x===li);x.setAttribute('aria-pressed',x===li)});
    box.replaceChildren(...['h3','p','a'].map(t=>li.querySelector(t).cloneNode(true)));
    box.querySelector('a').className='wa';
    box.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'});
  };
  items.forEach(li=>{li.tabIndex=0;li.setAttribute('role','button');li.onclick=()=>pick(li);
    li.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(li)}}});
  pick(items[0]);
}
