/* AMIGOS DEL CIELO — encabezado inteligente */
(function(){
  const header=document.querySelector(".header");
  if(!header)return;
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
  window.addEventListener("pageshow",()=>{lastY=window.scrollY||0;header.classList.remove("is-hidden")});
  document.addEventListener("focusin",e=>{
    if(e.target.closest("input,textarea,select"))header.classList.remove("is-hidden");
  });
})();
