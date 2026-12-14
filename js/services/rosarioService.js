/* Progreso local del Santo Rosario: sesión activa y finalización explícita. */
(function(){
 const KEY="adc-rosario-progress-v1",HISTORY_KEY="adc-rosario-history-v1";
 function read(){try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){return null}}
 function write(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){return false}}
 function fresh(){return {groupId:null,mysteryIndex:0,decadeCount:0,mode:"guided",startedAt:null,updatedAt:new Date().toISOString(),completed:[]}}
 window.RosarioService={
  get(){const d=read();return d&&typeof d==="object"?{...fresh(),...d}:fresh()},
  start(groupId,mode){const old=this.get();const data=old.groupId===groupId&&!old.finishedAt?old:fresh();data.groupId=groupId;data.mode=mode||"guided";data.startedAt=data.startedAt||new Date().toISOString();data.updatedAt=new Date().toISOString();write(data);return data},
  setMode(mode){const d=this.get();d.mode=mode;d.updatedAt=new Date().toISOString();write(d);return d},
  setCount(count){const d=this.get();d.decadeCount=Math.max(0,Math.min(10,Number(count)||0));if(d.decadeCount===0&&Array.isArray(d.completed))d.completed=d.completed.filter(i=>i!==d.mysteryIndex);d.updatedAt=new Date().toISOString();write(d);return d},
  resetMystery(){const d=this.get();d.decadeCount=0;if(Array.isArray(d.completed))d.completed=d.completed.filter(i=>i!==d.mysteryIndex);delete d.finishedAt;d.updatedAt=new Date().toISOString();write(d);return d},
  clearSession(){const d=fresh();write(d);return d},
  setMystery(index){const d=this.get();const next=Math.max(0,Math.min(4,Number(index)||0));if(d.mysteryIndex!==next)d.decadeCount=0;d.mysteryIndex=next;d.updatedAt=new Date().toISOString();write(d);return d},
  completeMystery(){const d=this.get();if(!Array.isArray(d.completed))d.completed=[];if(!d.completed.includes(d.mysteryIndex))d.completed.push(d.mysteryIndex);if(d.mysteryIndex<4){d.mysteryIndex++;d.decadeCount=0}else d.finishedAt=new Date().toISOString();d.updatedAt=new Date().toISOString();write(d);return d},
  reset(){return this.clearSession()},
  finish(){const d=this.get();if(!d.finishedAt){d.finishedAt=new Date().toISOString();d.updatedAt=d.finishedAt;write(d);try{const history=JSON.parse(localStorage.getItem(HISTORY_KEY)||"[]");history.unshift({groupId:d.groupId,finishedAt:d.finishedAt});localStorage.setItem(HISTORY_KEY,JSON.stringify(history.slice(0,100)))}catch(e){}}return d},
  getHistory(){try{return JSON.parse(localStorage.getItem(HISTORY_KEY)||"[]")}catch(e){return []}}
 };
})();