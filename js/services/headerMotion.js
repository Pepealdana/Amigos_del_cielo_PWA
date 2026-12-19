/* AMIGOS DEL CIELO — header inteligente y transiciones SPA */
(function(){
  const header=document.querySelector(".header");
  const view=document.querySelector("#view");

  if(header){
    let lastY=window.scrollY||document.documentElement.scrollTop||0;
    let ticking=false;
    let initialized=false;
    const threshold=9;

    function update(){
      const y=Math.max(0,window.scrollY||document.documentElement.scrollTop||0);
      header.classList.toggle("is-scrolled",y>12);

      if(initialized){
        if(y<70){
          header.classList.remove("is-hidden");
        }else if(Math.abs(y-lastY)>threshold){
          if(y>lastY) header.classList.add("is-hidden");
          else header.classList.remove("is-hidden");
        }
      }else{
        header.classList.remove("is-hidden");
      }

      lastY=y;
      ticking=false;
    }

    /* Inicializa una sola vez: pageshow también se dispara al volver desde
       BFCache. Reiniciar clases y transiciones en ese evento producía un
       destello visible en Safari/iOS. */
    function initializeHeader(){
      const y=Math.max(0,window.scrollY||document.documentElement.scrollTop||0);
      header.classList.remove("is-hidden");
      header.classList.toggle("is-scrolled",y>12);
      lastY=y;

      if(!initialized){
        window.requestAnimationFrame(()=>{
          initialized=true;
          header.classList.add("adc-header-ready");
          lastY=Math.max(0,window.scrollY||document.documentElement.scrollTop||0);
        });
      }
    }

    function restoreHeaderPosition(){
      const y=Math.max(0,window.scrollY||document.documentElement.scrollTop||0);
      header.classList.toggle("is-scrolled",y>12);
      lastY=y;
      if(!initialized) initializeHeader();
    }

    initializeHeader();

    window.addEventListener("scroll",()=>{
      if(!ticking){
        window.requestAnimationFrame(update);
        ticking=true;
      }
    },{passive:true});

    window.addEventListener("pageshow",restoreHeaderPosition);

    document.addEventListener("focusin",e=>{
      if(e.target.closest("input,textarea,select"))header.classList.remove("is-hidden");
    });
  }

  /* La transición se limita al cambio de contenido principal. */
  if(view && "MutationObserver" in window){
    let pending=false;
    const observer=new MutationObserver(records=>{
      if(!records.some(record=>record.type==="childList")||pending)return;
      pending=true;
      window.requestAnimationFrame(()=>{
        pending=false;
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
