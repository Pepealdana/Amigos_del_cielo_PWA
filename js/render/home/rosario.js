/* Santo Rosario: recorrido único, sencillo y persistente. */
let rosarioDataCache=null;
let rosarioExpandedGroup=null;
let rosarioSelectedMystery=null;
async function cargarDatosRosario(){if(rosarioDataCache)return rosarioDataCache;const r=await fetch("./data/rosario.json");if(!r.ok)throw new Error("No se pudo cargar el contenido del Rosario.");rosarioDataCache=await r.json();return rosarioDataCache}
function escapeRosario(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function grupoRosario(id){return rosarioDataCache.groups.find(g=>g.id===id)}
function rosarioHasPendingProgress(p){return !!(p&&p.groupId&&grupoRosario(p.groupId)&&!p.finishedAt&&((Number(p.decadeCount)>0)||(Array.isArray(p.completed)&&p.completed.length>0)))}
function rosarioResumeMarkup(p){if(!rosarioHasPendingProgress(p))return "";const g=grupoRosario(p.groupId);return '<button type="button" class="rosario-resume" data-resume-rosario><span>Continuar donde lo dejaste</span><small>'+escapeRosario(g.name)+' · Misterio '+(p.mysteryIndex+1)+' · '+p.decadeCount+'/10 cuentas</small></button>'}
function rosarioDialog(title,message,confirmLabel,onConfirm){
 const host=document.getElementById("rosario-dialog");if(!host)return;
 host.innerHTML='<div class="rosario-dialog-backdrop" data-dialog-backdrop><section class="rosario-dialog" role="dialog" aria-modal="true" aria-labelledby="rosario-dialog-title"><p class="rosario-kicker">SANTO ROSARIO</p><h2 id="rosario-dialog-title">'+escapeRosario(title)+'</h2><p>'+escapeRosario(message)+'</p><div class="rosario-dialog-actions"><button type="button" data-dialog-cancel>Cancelar</button><button type="button" class="confirm" data-dialog-confirm>'+escapeRosario(confirmLabel)+'</button></div></section></div>';
 const close=()=>{host.innerHTML="";document.removeEventListener("keydown",escape)};
 const escape=e=>{if(e.key==="Escape")close()};
 host.querySelector("[data-dialog-cancel]").addEventListener("click",close);
 host.querySelector("[data-dialog-backdrop]").addEventListener("click",e=>{if(e.target===e.currentTarget)close()});
 host.querySelector("[data-dialog-confirm]").addEventListener("click",()=>{close();onConfirm()});
 document.addEventListener("keydown",escape);host.querySelector("[data-dialog-confirm]").focus();
}
function rosarioMysteryMarkup(g,m,i,p){
 const selected=!!(rosarioSelectedMystery&&rosarioSelectedMystery.groupId===g.id&&rosarioSelectedMystery.index===i);
 if(!selected)return '<div class="rosario-inline-panel" hidden></div>';
 return '<div class="rosario-inline-panel"><div class="rosario-detail-card"><p class="rosario-kicker">'+escapeRosario(g.name)+' · Misterio '+(i+1)+'</p><h3>'+escapeRosario(m.title)+'</h3><section><h4>Palabra de Dios</h4><blockquote>«'+escapeRosario(m.scripture)+'»</blockquote><p class="rosario-reference">'+escapeRosario(m.reference)+'</p></section><section><h4>Intenciones</h4><p>'+escapeRosario(m.intention)+'</p></section>'+rosarioRunMarkup(g,m,p)+'</div></div>';
}
function rosarioRunMarkup(g,m,p){
 const done=p.decadeCount||0;
 const beads=Array.from({length:10},(_,i)=>'<span class="rosario-bead '+(i<done?'done':'')+'" aria-label="'+(i<done?'Cuenta completada':'Cuenta '+(i+1))+'" aria-current="'+(i===done?'step':'false')+'"><span>'+(i<done?'✓':i+1)+'</span></span>').join("");
 return '<section class="rosario-run-card"><div class="rosario-prayer-step rosario-our-father"><h4>Padre Nuestro</h4><p>'+escapeRosario(rosarioDataCache.prayers.ourFather)+'</p></div><div class="rosario-hail"><h4>Avemaría</h4><p>'+escapeRosario(rosarioDataCache.prayers.hail)+'</p></div><p class="rosario-progress-label">Misterio '+(p.mysteryIndex+1)+' de 5</p><div class="rosario-beads" aria-label="Progreso de las diez Avemarías">'+beads+'</div><p class="rosario-manual-hint">Después de rezar el Avemaría, pulsa Siguiente para avanzar una cuenta.</p><div class="rosario-controls"><button type="button" class="rosario-step-back" data-count="-1" '+(done===0?'disabled':'')+'>Anterior</button><button type="button" class="rosario-step-next" data-count="1" '+(done===10?'disabled':'')+'>Siguiente</button></div>'+(done===10?'<div class="rosario-prayer-step"><h4>Gloria al Padre</h4><p>'+escapeRosario(rosarioDataCache.prayers.glory)+'</p></div><div class="rosario-prayer-step rosario-fatima-prayer"><h4>Oración de Fátima</h4><p>'+escapeRosario(rosarioDataCache.prayers.fatima)+'</p></div><button type="button" class="rosario-primary" data-next-mystery>'+(p.mysteryIndex===4?'Finalizar Rosario':'Continuar al siguiente misterio')+'</button>':'')+'<div class="rosario-session-actions"><button type="button" class="rosario-reset" data-reset>Reiniciar este misterio</button></div></section>';
}
function renderRosario(){
 const view=document.getElementById("view");
 view.innerHTML='<section class="rosario-page"><header class="rosario-hero"><img class="rosario-hero-image" src="./assets/images/santos/santo-rosario-banner.png" alt="Amanecer sobre las montañas con una cruz de piedra" loading="eager"><h1>Santo Rosario</h1></header><div class="rosario-intro"><p>Selecciona los misterios correspondientes al día y comienza a rezar. Tu avance se guarda en este dispositivo.</p></div><div id="rosario-resume-slot"></div><div id="rosario-groups" class="rosario-groups"></div><div id="rosario-dialog"></div></section>';
 cargarDatosRosario().then(data=>{
  const groups=document.getElementById("rosario-groups");if(!groups)return;
  const saved=RosarioService.get();
  if(rosarioHasPendingProgress(saved)){rosarioExpandedGroup=saved.groupId;rosarioSelectedMystery={groupId:saved.groupId,index:saved.mysteryIndex}}
  document.getElementById("rosario-resume-slot").innerHTML=rosarioResumeMarkup(saved);
  groups.innerHTML=data.groups.map(g=>'<details class="rosario-group rosario-'+g.id+'" data-group="'+g.id+'" '+(rosarioExpandedGroup===g.id?'open':'')+'><summary><span class="rosario-group-title"><strong>'+escapeRosario(g.name)+'</strong><small>'+escapeRosario(g.days.join(" y "))+' · '+escapeRosario(g.description)+'</small></span><span class="rosario-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="m6 9 6 6 6-6"/></svg></span></summary><div class="rosario-group-panel"><ol class="rosario-mystery-list">'+g.mysteries.map((m,i)=>'<li class="rosario-mystery-item" data-mystery-item="'+g.id+'-'+i+'"><button type="button" class="rosario-mystery-trigger" aria-expanded="'+(rosarioSelectedMystery&&rosarioSelectedMystery.groupId===g.id&&rosarioSelectedMystery.index===i?'true':'false')+'" data-open-mystery="'+g.id+'" data-index="'+i+'"><span class="rosario-number">'+(i+1)+'</span><span>'+escapeRosario(m.title)+'</span></button>'+rosarioMysteryMarkup(g,m,i,saved)+'</li>').join("")+'</ol></div></details>').join("");
  document.querySelectorAll(".rosario-group").forEach(d=>d.addEventListener("toggle",()=>{if(d.open){rosarioExpandedGroup=d.dataset.group;document.querySelectorAll(".rosario-group").forEach(other=>{if(other!==d)other.open=false})}}));
  if(rosarioHasPendingProgress(saved))rosarioRefreshInline(false);
 });
 return "";
}
function rosarioRefreshInline(scroll=true,beadFeedback=false){
 const p=RosarioService.get(),g=grupoRosario(p.groupId);if(!g)return;
 rosarioExpandedGroup=g.id;rosarioSelectedMystery={groupId:g.id,index:p.mysteryIndex};
 const group=document.querySelector('[data-group="'+g.id+'"]');if(group)group.open=true;
 document.querySelectorAll(".rosario-group").forEach(other=>{if(other!==group)other.open=false});
 document.querySelectorAll(".rosario-inline-panel").forEach(panel=>{panel.hidden=true;panel.innerHTML=""});
 document.querySelectorAll("[data-open-mystery]").forEach(button=>{const active=button.dataset.openMystery===g.id&&Number(button.dataset.index)===p.mysteryIndex;button.setAttribute("aria-expanded",String(active));button.classList.toggle("is-active",active)});
 const item=document.querySelector('[data-mystery-item="'+g.id+'-'+p.mysteryIndex+'"]');
 if(item){const m=g.mysteries[p.mysteryIndex];item.querySelector(".rosario-inline-panel").outerHTML=rosarioMysteryMarkup(g,m,p.mysteryIndex,p);const panel=item.querySelector(".rosario-inline-panel");if(!scroll)panel.classList.add("rosario-no-enter");if(beadFeedback){const beadIndex=p.decadeCount>0?p.decadeCount-1:0;const bead=panel.querySelectorAll(".rosario-bead")[beadIndex];if(bead)bead.classList.add("rosario-bead-feedback");try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&typeof navigator.vibrate==="function")navigator.vibrate(12)}catch(error){/* La vibración es opcional y depende del dispositivo. */}}if(scroll){const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;item.scrollIntoView({behavior:reducedMotion?"auto":"smooth",block:"nearest"})}}
 const slot=document.getElementById("rosario-resume-slot");if(slot)slot.innerHTML=rosarioResumeMarkup(p);
}
document.addEventListener("click",event=>{
 const resume=event.target.closest("[data-resume-rosario]");
 if(resume){rosarioRefreshInline();return}
 const open=event.target.closest("[data-open-mystery]");
 if(open){
  const groupId=open.dataset.openMystery,index=Number(open.dataset.index),g=grupoRosario(groupId);
  const same=!!(rosarioSelectedMystery&&rosarioSelectedMystery.groupId===groupId&&rosarioSelectedMystery.index===index);
  if(same){
   rosarioSelectedMystery=null;
   const item=open.closest(".rosario-mystery-item");
   const panel=item&&item.querySelector(".rosario-inline-panel");
   if(panel){panel.hidden=true;panel.innerHTML="";}
   open.setAttribute("aria-expanded","false");open.classList.remove("is-active");
   return;
  }
  rosarioExpandedGroup=groupId;rosarioSelectedMystery={groupId,index};
  RosarioService.start(groupId);RosarioService.setMystery(index);
  document.querySelectorAll(".rosario-group").forEach(d=>{d.open=d.dataset.group===groupId});
  rosarioRefreshInline();return;
 }
 const count=event.target.closest("[data-count]");
 if(count){const p=RosarioService.get();const next=Math.max(0,Math.min(10,p.decadeCount+Number(count.dataset.count)));if(next===p.decadeCount)return;RosarioService.setCount(next);rosarioRefreshInline(false,true);return}
 if(event.target.closest("[data-next-mystery]")){
  const p=RosarioService.get();
  if(p.mysteryIndex===4){RosarioService.finish();rosarioSelectedMystery=null;const slot=document.getElementById("rosario-resume-slot");if(slot)slot.innerHTML="";const item=document.querySelector('[data-mystery-item="'+p.groupId+'-4"]');if(item)item.querySelector(".rosario-inline-panel").innerHTML='<article class="rosario-finished"><h3>Rosario completado</h3><p>Has terminado los cinco misterios. Que esta oración acompañe tu camino.</p><button type="button" class="rosario-primary" data-new-rosary>Comenzar otro Rosario</button></article>'}
  else{RosarioService.completeMystery();rosarioRefreshInline()}return;
 }
 if(event.target.closest("[data-reset]")){rosarioDialog("Reiniciar este misterio","Se borrará el avance de sus diez cuentas y su marca de completado. Los demás misterios conservarán su progreso. ¿Deseas continuar?","Sí, reiniciar",()=>{RosarioService.resetMystery();rosarioRefreshInline(false)});return}
 if(event.target.closest("[data-new-rosary]")){const p=RosarioService.get();RosarioService.clearSession();RosarioService.start(p.groupId);RosarioService.setMystery(0);rosarioRefreshInline();return}
});
