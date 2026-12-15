/* AMIGOS DEL CIELO — header inteligente y transiciones SPA */
(function(){
  const header=document.querySelector(".header");
  const view=document.querySelector("#view");
  if(header){
    let lastY=window.scrollY||0;
    let ticking=false;
    const threshold=9;
    function update(){
      const y=Math.max(0,window.scrollY||document.documentElement.scrollTop||0);
      header.classList.toggle("is-scrolled",y>12);
      if(y<70){
        header.classList.remove("is-hidden");
      }else if(Math.abs(y-lastY)>threshold){
        if(y>lastY) header.classList.add("is-hidden");
        else header.classList.remove("is-hidden");
      }
      lastY=y;
      ticking=false;
    }
    window.addEventListener("scroll",()=>{
      if(!ticking){window.requestAnimationFrame(update);ticking=true}
    },{passive:true});
    window.addEventListener("pageshow",()=>{
      lastY=window.scrollY||0;
      header.classList.remove("is-hidden");
      header.classList.toggle("is-scrolled",lastY>12);
    });
    document.addEventListener("focusin",e=>{
      if(e.target.closest("input,textarea,select"))header.classList.remove("is-hidden");
    });
  }

  /* Animar solo cuando cambia la vista raíz, no cada actualización interna. */
  if(view && "MutationObserver" in window){
    const observer=new MutationObserver(records=>{
      if(!records.some(record=>record.type==="childList"))return;
      window.requestAnimationFrame(()=>{
        view.classList.remove("adc-view-enter");
        void view.offsetWidth;
        view.classList.add("adc-view-enter");
      });
    });
    observer.observe(view,{childList:true});
    view.addEventListener("animationend",event=>{
      if(event.target===view)view.classList.remove("adc-view-enter");
    });
  }
})();
