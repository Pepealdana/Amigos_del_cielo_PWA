/* Santo Rosario: navegación contemplativa y progreso local. */
let rosarioDataCache=null;
let rosarioExpandedGroup=null;
let rosarioSelectedMystery=null;
async function cargarDatosRosario(){if(rosarioDataCache)return rosarioDataCache;const r=await fetch("./data/rosario.json");if(!r.ok)throw new Error("No se pudo cargar el contenido del Rosario.");rosarioDataCache=await r.json();return rosarioDataCache}
function escapeRosario(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function grupoRosario(id){return rosarioDataCache.groups.find(g=>g.id===id)}
function rosarioDialog(title,message,confirmLabel,onConfirm){
 const host=document.getElementById("rosario-dialog");if(!host)return;
 host.innerHTML='<div class="rosario-dialog-backdrop" data-dialog-backdrop><section class="rosario-dialog" role="dialog" aria-modal="true" aria-labelledby="rosario-dialog-title"><p class="rosario-kicker">SANTO ROSARIO</p><h2 id="rosario-dialog-title">'+escapeRosario(title)+'</h2><p>'+escapeRosario(message)+'</p><div class="rosario-dialog-actions"><button type="button" data-dialog-cancel>Cancelar</button><button type="button" class="confirm" data-dialog-confirm>'+escapeRosario(confirmLabel)+'</button></div></section></div>';
 const close=()=>{host.innerHTML="";document.removeEventListener("keydown",escape)};
 const escape=e=>{if(e.key==="Escape")close()};
 host.querySelector("[data-dialog-cancel]").addEventListener("click",close);
 host.querySelector("[data-dialog-backdrop]").addEventListener("click",e=>{if(e.target===e.currentTarget)close()});
 host.querySelector("[data-dialog-confirm]").addEventListener("click",()=>{close();onConfirm()});
 document.addEventListener("keydown",escape);
 host.querySelector("[data-dialog-confirm]").focus();
}
function renderRosario(){
 const view=document.getElementById("view");
 view.innerHTML='<section class="rosario-page"><header class="rosario-hero"><img class="rosario-hero-image" src="./assets/images/santos/jesus-con-los-pueblos.webp" alt="Jesús rodeado de personas de distintas edades y culturas" loading="eager"><p class="rosario-eyebrow">ORACIÓN Y CONTEMPLACIÓN</p><h1>Santo Rosario</h1><p>Contemplemos la vida de Jesús junto a María.</p></header><div class="rosario-intro"><p>Elige los misterios que corresponden al día o comienza un recorrido guiado. Tu avance se guarda en este dispositivo.</p><div class="rosario-mode-row"><button type="button" data-rosario-mode="guided" class="rosario-mode">Guiado</button><button type="button" data-rosario-mode="manual" class="rosario-mode">Manual</button></div></div><div id="rosario-resume-slot"></div><div id="rosario-groups" class="rosario-groups"></div><div id="rosario-detail"></div><div id="rosario-prayer-run"></div><div id="rosario-dialog"></div></section>';
 cargarDatosRosario().then(data=>{
  if(!document.getElementById("rosario-groups"))return;
  const saved=RosarioService.get();
  document.querySelectorAll("[data-rosario-mode]").forEach(b=>b.classList.toggle("active",b.dataset.rosarioMode===saved.mode));
  document.getElementById("rosario-groups").innerHTML=data.groups.map(g=>'<details class="rosario-group rosario-'+g.id+'" data-group="'+g.id+'" '+(rosarioExpandedGroup===g.id?'open':'')+'><summary><span class="rosario-group-title"><strong>'+escapeRosario(g.name)+'</strong><small>'+escapeRosario(g.days.join(" y "))+' · '+escapeRosario(g.description)+'</small></span><span class="rosario-open-label" aria-hidden="true">Ver misterios</span></summary><div class="rosario-group-panel"><ol class="rosario-mystery-list">'+g.mysteries.map((m,i)=>'<li><button type="button" data-open-mystery="'+g.id+'" data-index="'+i+'"><span class="rosario-number">'+(i+1)+'</span><span>'+escapeRosario(m.title)+'</span></button></li>').join("")+'</ol></div></details>').join("");
  document.querySelectorAll(".rosario-group").forEach(d=>d.addEventListener("toggle",()=>{if(d.open){rosarioExpandedGroup=d.dataset.group;document.querySelectorAll(".rosario-group").forEach(other=>{if(other!==d)other.open=false})}}));
  const active=RosarioService.get();
  if(active.groupId&&!active.finishedAt){
   const slot=document.getElementById("rosario-resume-slot"),resume=document.createElement("button");
   resume.type="button";resume.className="rosario-resume";resume.dataset.resumeRosario="1";
   resume.innerHTML='<span>Continuar donde lo dejaste</span><small>'+escapeRosario(grupoRosario(active.groupId)?.name||"Rosario")+' · Misterio '+(active.mysteryIndex+1)+'</small>';
   slot.appendChild(resume);
   if(active.updatedAt&&Date.now()-new Date(active.updatedAt).getTime()>72*60*60*1000){
    rosarioDialog("Tienes un Rosario pendiente","Han pasado más de tres días desde tu último avance. ¿Quieres conservarlo o comenzar de nuevo?","Comenzar de nuevo",()=>{RosarioService.reset();slot.innerHTML=""});
   }
  }
 });
 return "";
}
function renderRosarioDetail(){
 const target=document.getElementById("rosario-detail");if(!target)return;
 if(!rosarioSelectedMystery){target.innerHTML="";return}
 const g=grupoRosario(rosarioSelectedMystery.groupId),m=g.mysteries[rosarioSelectedMystery.index];
 target.innerHTML='<article class="rosario-detail-card rosario-'+g.id+'"><button class="rosario-back" data-rosario-back>Volver a los misterios</button><p class="rosario-kicker">'+escapeRosario(g.name)+' · Misterio '+(rosarioSelectedMystery.index+1)+'</p><h2>'+escapeRosario(m.title)+'</h2><section><h3>Palabra de Dios</h3><blockquote>«'+escapeRosario(m.scripture)+'»</blockquote><p class="rosario-reference">'+escapeRosario(m.reference)+'</p></section><section><h3>Intenciones</h3><p>'+escapeRosario(m.intention)+'</p></section><button class="rosario-primary" data-start-mystery="'+g.id+'" data-index="'+rosarioSelectedMystery.index+'">Comenzar este misterio</button></article>';
}
function renderRosarioRun(){
 const target=document.getElementById("rosario-prayer-run");if(!target)return;
 const p=RosarioService.get(),g=grupoRosario(p.groupId);if(!g){target.innerHTML="";return}
 const m=g.mysteries[p.mysteryIndex],done=p.decadeCount;
 const beads=Array.from({length:10},(_,i)=>'<button type="button" class="rosario-bead '+(i<done?'done':'')+'" data-set-count="'+(i+1)+'" aria-label="'+(i<done?'Cuenta completada':'Rezar Avemaría '+(i+1))+'" aria-pressed="'+(i<done?'true':'false')+'"><span>'+(i<done?'✓':i+1)+'</span></button>').join("");
 target.innerHTML='<article class="rosario-run-card rosario-'+g.id+'"><div class="rosario-run-head"><p class="rosario-kicker">'+(p.mode==="guided"?"RECORRIDO GUIADO":"RECORRIDO MANUAL")+'</p><button data-rosario-close class="rosario-text-button">Cerrar</button></div><p class="rosario-progress-label">Misterio '+(p.mysteryIndex+1)+' de 5</p><h2>'+escapeRosario(m.title)+'</h2><div class="rosario-beads" aria-label="Diez Avemarías">'+beads+'</div><p class="rosario-manual-hint">'+(p.mode==="guided"?"Reza un Avemaría y pulsa Siguiente, o toca una cuenta para marcar tu avance.":"Toca una cuenta cada vez que reces un Avemaría.")+'</p><div class="rosario-hail"><h3>Avemaría</h3><p>'+escapeRosario(rosarioDataCache.prayers.hail)+'</p></div><div class="rosario-controls"><button data-count="-1" '+(done===0?'disabled':'')+'>Anterior</button><button data-count="1" '+(done===10?'disabled':'')+'>Siguiente</button></div>'+(done===10?'<div class="rosario-prayer-step"><h3>Gloria</h3><p>'+escapeRosario(rosarioDataCache.prayers.glory)+'</p></div><button class="rosario-primary" data-next-mystery>'+(p.mysteryIndex===4?'Finalizar Rosario':'Continuar al siguiente misterio')+'</button>':'')+'<button class="rosario-reset" data-reset>Reiniciar este misterio</button></article>';
}
document.addEventListener("click",event=>{
 const resume=event.target.closest("[data-resume-rosario]");
 if(resume){renderRosarioRun();document.getElementById("rosario-prayer-run").scrollIntoView({behavior:"smooth",block:"start"});return}
 const mode=event.target.closest("[data-rosario-mode]");
 if(mode){RosarioService.setMode(mode.dataset.rosarioMode);document.querySelectorAll("[data-rosario-mode]").forEach(b=>b.classList.toggle("active",b===mode));if(document.getElementById("rosario-prayer-run")?.innerHTML)renderRosarioRun();return}
 const open=event.target.closest("[data-open-mystery]");
 if(open){rosarioExpandedGroup=open.dataset.openMystery;rosarioSelectedMystery={groupId:open.dataset.openMystery,index:Number(open.dataset.index)};renderRosarioDetail();document.getElementById("rosario-detail").scrollIntoView({behavior:"smooth",block:"nearest"});return}
 if(event.target.closest("[data-rosario-back]")){rosarioSelectedMystery=null;renderRosarioDetail();return}
 const start=event.target.closest("[data-start-mystery]");
 if(start){RosarioService.start(start.dataset.startMystery,RosarioService.get().mode);RosarioService.setMystery(Number(start.dataset.index));renderRosarioRun();document.getElementById("rosario-prayer-run").scrollIntoView({behavior:"smooth",block:"start"});return}
 const direct=event.target.closest("[data-set-count]");
 if(direct){const next=Number(direct.dataset.setCount),current=RosarioService.get().decadeCount;RosarioService.setCount(next===current?next-1:next);renderRosarioRun();return}
 const count=event.target.closest("[data-count]");
 if(count){const p=RosarioService.get();RosarioService.setCount(p.decadeCount+Number(count.dataset.count));renderRosarioRun();return}
 if(event.target.closest("[data-next-mystery]")){const p=RosarioService.get();if(p.mysteryIndex===4){RosarioService.finish();document.getElementById("rosario-prayer-run").innerHTML='<article class="rosario-run-card rosario-finished"><h2>Rosario completado</h2><p>Has terminado los cinco misterios. Que esta oración acompañe tu camino.</p><button class="rosario-primary" data-new-rosary>Comenzar otro Rosario</button></article>'}else{RosarioService.completeMystery();renderRosarioRun()}return}
 if(event.target.closest("[data-reset]")){rosarioDialog("Reiniciar este misterio","Se pondrán nuevamente en cero las diez cuentas de este misterio. ¿Deseas continuar?","Sí, reiniciar",()=>{RosarioService.setCount(0);renderRosarioRun()});return}
 if(event.target.closest("[data-rosario-close]")){document.getElementById("rosario-prayer-run").innerHTML="";return}
 if(event.target.closest("[data-new-rosary]")){const p=RosarioService.get();RosarioService.start(p.groupId,p.mode);RosarioService.setMystery(0);renderRosarioRun();return}
});
