/* Local carousel behavior. Repeated slides keep the three real product IDs. */
window.initReplicaCarousels = () => {
  for (const id of ['video-track','bundle-track','review-track']) {
    const track=document.getElementById(id);
    if(!track)continue;
    const originals=[...track.children],count=originals.length;
    const clone=el=>{
      const copy=el.cloneNode(true);
      copy.dataset.carouselClone='true';
      copy.setAttribute('aria-hidden','true');
      copy.querySelectorAll('a,button').forEach(e=>e.tabIndex=-1);
      return copy;
    };
    track.prepend(...originals.map(clone));
    track.append(...originals.map(clone));
    const slides=[...track.children];
    const centered=id==='video-track';
    let index=count,frame=0;
    const leftFor=i=>slides[i].offsetLeft-track.offsetLeft-(centered?(track.clientWidth-slides[i].offsetWidth)/2:parseFloat(getComputedStyle(track).paddingLeft));
    const mark=()=>slides.forEach((s,i)=>s.classList.toggle('is-selected',i===index));
    const settle=()=>{
      if(!track.isConnected)return;
      index=slides.reduce((best,s,i)=>Math.abs(leftFor(i)-track.scrollLeft)<Math.abs(leftFor(best)-track.scrollLeft)?i:best,0);
      if(index<count||index>=count*2){
        index=index<count?index+count:index-count;
        track.scrollTo({left:leftFor(index),behavior:'instant'});
      }
      mark();
    };
    track.addEventListener('scrollend',settle);
    track.addEventListener('scroll',()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const nearest=slides.reduce((best,s,i)=>Math.abs(leftFor(i)-track.scrollLeft)<Math.abs(leftFor(best)-track.scrollLeft)?i:best,0);
        slides.forEach((s,i)=>s.classList.toggle('is-selected',i===nearest));
      });
    },{passive:true});
    track._advance=direction=>{
      settle();
      index+=direction;
      track.scrollTo({left:leftFor(index),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
    };
    const resizeObserver=new ResizeObserver(()=>{if(track.isConnected){track.scrollTo({left:leftFor(index),behavior:'instant'});mark();}else resizeObserver.disconnect();});
    resizeObserver.observe(track);
    requestAnimationFrame(()=>{track.scrollTo({left:leftFor(index),behavior:'instant'});mark();});
  }
};

document.addEventListener('click',event=>{
  if(!event.target.closest('.desktop-nav'))document.querySelectorAll('.desktop-nav details').forEach(d=>d.open=false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape')document.querySelectorAll('.nav-dropdown[open]').forEach(d=>d.open=false);
});
