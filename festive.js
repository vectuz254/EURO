(()=>{
  if(new Date()>new Date('2027-02-01'))return;
  const bar=document.createElement('div');bar.className='hny';bar.textContent='🎉 Happy New Year 2027 from Joint Hands Charity 🎉';
  document.body.appendChild(bar);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const c=document.createElement('canvas'),x=c.getContext('2d');c.className='fireworks';document.body.appendChild(c);
  const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size);
  let p=[],n=0,last=0;const end=performance.now()+12000,col=['#F4A200','#E63946','#2D6A4F','#4CC9F0','#A0522D'];
  requestAnimationFrame(function draw(t){
    if(t<end&&t-last>600){last=t;const cx=Math.random()*c.width,cy=Math.random()*c.height*.5,k=col[n++%col.length];
      for(let i=0;i<50;i++){const a=i/50*6.283,s=1+Math.random()*3;p.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:70,k})}}
    x.clearRect(0,0,c.width,c.height);
    p=p.filter(q=>q.l-->0);
    for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.04;x.globalAlpha=q.l/70;x.fillStyle=q.k;x.fillRect(q.x,q.y,3,3)}
    if(t<end||p.length)requestAnimationFrame(draw);else c.remove();
  });
})();
