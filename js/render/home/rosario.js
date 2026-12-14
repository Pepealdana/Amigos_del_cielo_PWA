/* Santo Rosario: misterios desplegables y oración contextual. */
let rosarioDataCache=null;
let rosarioExpandedGroup=null;
let rosarioSelectedMystery=null;
async function cargarDatosRosario(){if(rosarioDataCache)return rosarioDataCache;const r=await fetch("./data/rosario.json");if(!r.ok)throw new Error("No se pudo cargar el contenido del Rosario.");rosarioDataCache=await r.json();return rosarioDataCache}
function escapeRosario(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function grupoRosario(id){return rosarioDataCache.groups.find(g=>g.id===id)}
function rosarioHasPendingProgress(p){return !!(p&&p.groupId&&grupoRosario(p.groupId)&&!p.finishedAt&&(Number(p.decadeCount)>0||(Array.isArray(p.completed)&&p.completed.length>0)))}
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
 const isRunning=selected&&p&&p.groupId===g.id&&!p.finishedAt&&p.mysteryIndex===i;
 let html='<div class="rosario-inline-panel" '+(selected?'':'hidden')+'>';
 if(selected){
  html+='<article class="rosario-detail-card"><p class="rosario-kicker">'+escapeRosario(g.name)+' · Misterio '+(i+1)+'</p><h3>'+escapeRosario(m.title)+'</h3><section><h4>Palabra de Dios</h4><blockquote>«'+escapeRosario(m.scripture)+'»</blockquote><p class="rosario-reference">'+escapeRosario(m.reference)+'</p></section><section><h4>Intenciones</h4><p>'+escapeRosario(m.intention)+'</p></section>';
  if(isRunning)html+=rosarioRunMarkup(g,m,p);
  else html+='<button class="rosario-primary" data-start-mystery="'+g.id+'" data-index="'+i+'">Comenzar este misterio</button>';
  html+='</article>';
 }
 return html+'</div>';
}
function rosarioRunMarkup(g,m,p){
 const done=p.decadeCount;
 const beads=Array.from({length:10},(_,i)=>'<button type="button" class="rosario-bead '+(i<done?'done':'')+'" data-set-count="'+(i+1)+'" aria-label="'+(i<done?'Cuenta completada':'Marcar hasta la cuenta '+(i+1))+'" aria-pressed="'+(i<done?'true':'false')+'"><span>'+(i<done?'✓':i+1)+'</span></button>').join("");
 return '<section class="rosario-run-card"><div class="rosario-run-head"><p class="rosario-kicker">'+(p.mode==="guided"?"RECORRIDO GUIADO":"RECORRIDO MANUAL")+'</p><button data-rosario-close class="rosario-text-button">Cerrar recorrido</button></div><p class="rosario-progress-label">Misterio '+(p.mysteryIndex+1)+' de 5</p><div class="rosario-beads" aria-label="Diez cuentas del Avemaría">'+beads+'</div><div class="rosario-hail"><h4>Avemaría</h4><p>'+escapeRosario(rosarioDataCache.prayers.hail)+'</p></div><p class="rosario-manual-hint">Después de rezar el Avemaría, pulsa Siguiente para avanzar una cuenta.</p><div class="rosario-controls"><button class="rosario-step-back" data-count="-1" '+(done===0?'disabled':'')+'>Anterior</button><button class="rosario-step-next" data-count="1" '+(done===10?'disabled':'')+'>Siguiente</button></div>'+(done===10?'<div class="rosario-prayer-step"><h4>Gloria</h4><p>'+escapeRosario(rosarioDataCache.prayers.glory)+'</p></div><button class="rosario-primary" data-next-mystery>'+(p.mysteryIndex===4?'Finalizar Rosario':'Continuar al siguiente misterio')+'</button>':'')+'<button class="rosario-reset" data-reset>Reiniciar este misterio</button></section>';
}
function renderRosario(){
 const view=document.getElementById("view");
 view.innerHTML='<section class="rosario-page"><header class="rosario-hero"><img class="rosario-hero-image" src="./assets/images/santos/jesus-con-los-pueblos.webp" alt="Jesús rodeado de personas de distintas edades y culturas" loading="eager"><p class="rosario-eyebrow">ORACIÓN Y CONTEMPLACIÓN</p><h1>Santo Rosario</h1><p>Contemplemos la vida de Jesús junto a María.</p></header><div class="rosario-intro"><p>Elige los misterios que corresponden al día o comienza un recorrido guiado. Tu avance se guarda en este dispositivo.</p><div class="rosario-mode-row"><button type="button" data-rosario-mode="guided" class="rosario-mode">Guiado</button><button type="button" data-rosario-mode="manual" class="rosario-mode">Manual</button></div></div><div id="rosario-resume-slot"></div><div id="rosario-groups" class="rosario-groups"></div><div id="rosario-dialog"></div></section>';
 cargarDatosRosario().then(data=>{
  if(!document.getElementById("rosario-groups"))return;
  const saved=RosarioService.get();
  document.querySelectorAll("[data-rosario-mode]").forEach(b=>b.classList.toggle("active",b.dataset.rosarioMode===saved.mode));
  const pending=rosarioHasPendingProgress(saved);
  if(!pending){rosarioSelectedMystery=null;rosarioExpandedGroup=null}
  document.getElementById("rosario-groups").innerHTML=data.groups.map(g=>'<details class="rosario-group rosario-'+g.id+'" data-group="'+g.id+'" '+(rosarioExpandedGroup===g.id?'open':'')+'><summary><span class="rosario-group-title"><strong>'+escapeRosario(g.name)+'</strong><small>'+escapeRosario(g.days.join(" y "))+' · '+escapeRosario(g.description)+'</small></span><span class="rosario-open-label" aria-hidden="true">Ver misterios</span></summary><div class="rosario-group-panel"><ol class="rosario-mystery-list">'+g.mysteries.map((m,i)=>'<li class="rosario-mystery-item" data-mystery-item="'+g.id+'-'+i+'"><button type="button" class="rosario-mystery-trigger" data-open-mystery="'+g.id+'" data-index="'+i+'"><span class="rosario-number">'+(i+1)+'</span><span>'+escapeRosario(m.title)+'</span></button>'+rosarioMysteryMarkup(g,m,i,saved)+'</li>').join("")+'</ol></div></details>').join("");
  document.querySelectorAll(".rosario-group").forEach(d=>d.addEventListener("toggle",()=>{if(d.open){rosarioExpandedGroup=d.dataset.group;document.querySelectorAll(".rosario-group").forEach(other=>{if(other!==d)other.open=false})}}));
  const slot=document.getElementById("rosario-resume-slot");
  if(pending){
   const resume=document.createElement("button");resume.type="button";resume.className="rosario-resume";resume.dataset.resumeRosario="1";
   resume.innerHTML='<span>Continuar donde lo dejaste</span><small>'+escapeRosario(grupoRosario(saved.groupId).name)+' · Misterio '+(saved.mysteryIndex+1)+' · '+saved.decadeCount+'/10 cuentas</small>';slot.appendChild(resume);
  }
 });
 return "";
}
function rosarioRefreshInline(){
 const p=RosarioService.get(),g=grupoRosario(p.groupId);
 if(!g)return;
 rosarioExpandedGroup=g.id;rosarioSelectedMystery={groupId:g.id,index:p.mysteryIndex};
 const group=document.querySelector('[data-group="'+g.id+'"]');if(group)group.open=true;
 document.querySelectorAll(".rosario-group").forEach(other=>{if(other!==group)other.open=false});
 const item=document.querySelector('[data-mystery-item="'+g.id+'-'+p.mysteryIndex+'"]');
 if(item){const m=g.mysteries[p.mysteryIndex];item.querySelector(".rosario-inline-panel").outerHTML=rosarioMysteryMarkup(g,m,p.mysteryIndex,p);item.scrollIntoView({behavior:"smooth",block:"nearest"})}
}
document.addEventListener("click",event=>{
 const resume=event.target.closest("[data-resume-rosario]");
 if(resume){const p=RosarioService.get();rosarioExpandedGroup=p.groupId;rosarioSelectedMystery={groupId:p.groupId,index:p.mysteryIndex};rosarioRefreshInline();return}
 const mode=event.target.closest("[data-rosario-mode]");
 if(mode){RosarioService.setMode(mode.dataset.rosarioMode);document.querySelectorAll("[data-rosario-mode]").forEach(b=>b.classList.toggle("active",b===mode));rosarioRefreshInlineIfRunning();return}
 const open=event.target.closest("[data-open-mystery]");
 if(open){
  const groupId=open.dataset.openMystery,index=Number(open.dataset.index),g=grupoRosario(groupId),m=g.mysteries[index];
  rosarioExpandedGroup=groupId;rosarioSelectedMystery={groupId,index};
  document.querySelectorAll(".rosario-group").forEach(d=>{d.open=d.dataset.group===groupId});
  document.querySelectorAll(".rosario-inline-panel").forEach(panel=>{panel.hidden=true});
  const item=open.closest(".rosario-mystery-item"),panel=item.querySelector(".rosario-inline-panel");
  panel.outerHTML=rosarioMysteryMarkup(g,m,index,null);
  item.scrollIntoView({behavior:"smooth",block:"nearest"});return;
 }
 const start=event.target.closest("[data-start-mystery]");
 if(start){RosarioService.start(start.dataset.startMystery,RosarioService.get().mode);RosarioService.setMystery(Number(start.dataset.index));rosarioRefreshInline();return}
 const direct=event.target.closest("[data-set-count]");
 if(direct){const next=Number(direct.dataset.setCount),current=RosarioService.get().decadeCount;RosarioService.setCount(next===current?next-1:next);rosarioRefreshInline();return}
 const count=event.target.closest("[data-count]");
 if(count){const p=RosarioService.get();RosarioService.setCount(p.decadeCount+Number(count.dataset.count));rosarioRefreshInline();return}
 if(event.target.closest("[data-next-mystery]")){
  const p=RosarioService.get();
  if(p.mysteryIndex===4){RosarioService.finish();document.getElementById("rosario-resume-slot").innerHTML="";const item=document.querySelector('[data-mystery-item="'+p.groupId+'-4"]');if(item)item.querySelector(".rosario-inline-panel").innerHTML='<article class="rosario-run-card rosario-finished"><h3>Rosario completado</h3><p>Has terminado los cinco misterios. Que esta oración acompañe tu camino.</p><button class="rosario-primary" data-new-rosary>Comenzar otro Rosario</button></article>'}
  else{RosarioService.completeMystery();rosarioRefreshInline()}return;
 }
 if(event.target.closest("[data-reset]")){rosarioDialog("Reiniciar este misterio","Se pondrán nuevamente en cero las diez cuentas de este misterio. ¿Deseas continuar?","Sí, reiniciar",()=>{RosarioService.setCount(0);rosarioRefreshInline()});return}
 if(event.target.closest("[data-rosario-close]")){const p=RosarioService.get();RosarioService.reset();rosarioSelectedMystery=null;rosarioExpandedGroup=null;const slot=document.getElementById("rosario-resume-slot");if(slot)slot.innerHTML="";const groups=document.getElementById("rosario-groups");if(groups)groups.innerHTML=rosarioDataCache.groups.map(g=>'<details class="rosario-group rosario-'+g.id+'" data-group="'+g.id+'"><summary><span class="rosario-group-title"><strong>'+escapeRosario(g.name)+'</strong><small>'+escapeRosario(g.days.join(" y "))+' · '+escapeRosario(g.description)+'</small></span><span class="rosario-open-label">Ver misterios</span></summary><div class="rosario-group-panel"><ol class="rosario-mystery-list">'+g.mysteries.map((m,i)=>'<li class="rosario-mystery-item" data-mystery-item="'+g.id+'-'+i+'"><button type="button" class="rosario-mystery-trigger" data-open-mystery="'+g.id+'" data-index="'+i+'"><span class="rosario-number">'+(i+1)+'</span><span>'+escapeRosario(m.title)+'</span></button>'+rosarioMysteryMarkup(g,m,i,null)+'</li>').join("")+'</ol></div></details>').join("");document.querySelectorAll(".rosario-group").forEach(d=>d.addEventListener("toggle",()=>{if(d.open){rosarioExpandedGroup=d.dataset.group;document.querySelectorAll(".rosario-group").forEach(other=>{if(other!==d)other.open=false})}}));return}
 if(event.target.closest("[data-new-rosary]")){const p=RosarioService.get();RosarioService.start(p.groupId,p.mode);RosarioService.setMystery(0);rosarioRefreshInline();return}
});
function rosarioRefreshInlineIfRunning(){const p=RosarioService.get();if(p.groupId&&!p.finishedAt)rosarioRefreshInline()}
