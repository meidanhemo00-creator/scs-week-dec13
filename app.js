document.querySelectorAll('.car').forEach(c=>{
  const t=c.querySelector('.track'),n=+c.dataset.n,ct=c.querySelector('.ct'),p=c.querySelector('.prev'),x=c.querySelector('.next');
  const cur=()=>Math.round(t.scrollLeft/t.clientWidth);
  const upd=()=>{const i=cur();ct.textContent=(i+1)+' / '+n;p.disabled=i===0;x.disabled=i===n-1};
  t.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
  p.onclick=()=>t.scrollTo({left:(cur()-1)*t.clientWidth,behavior:'smooth'});
  x.onclick=()=>t.scrollTo({left:(cur()+1)*t.clientWidth,behavior:'smooth'});
  upd();
});
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
  const txt=document.getElementById(b.dataset.k).textContent;
  try{await navigator.clipboard.writeText(txt)}catch(e){const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}
  b.textContent='Copied';b.classList.add('ok');setTimeout(()=>{b.textContent='Copy';b.classList.remove('ok')},1600);
});
const vids=document.querySelectorAll('.anim video');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.preload='auto';e.target.play().catch(()=>{})}else e.target.pause()}),{rootMargin:'200px'});
vids.forEach(v=>io.observe(v));
