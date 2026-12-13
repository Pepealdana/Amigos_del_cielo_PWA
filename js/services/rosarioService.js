/* Progreso local del Santo Rosario: una sesión activa y un historial sencillo. */
(function(){
 const KEY="adc-rosario-progress-v1";
 function read(){try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){return null}}
 function write(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){return false}}
 function fresh(){return {groupId:null,mysteryIndex:0,decadeCount:0,mode:"guided",startedAt:new Date().toISOString(),updatedAt:new Date().toISOString(),completed:[]}}
 window.RosarioService={
  get(){return read()||fresh()},
  start(groupId,mode){const old=read();const data=old&&old.groupId===groupId?old:fresh();data.groupId=groupId;data.mode=mode||"guided";data.updatedAt=new Date().toISOString();write(data);return data},
  setMode(mode){const d=this.get();d.mode=mode;d.updatedAt=new Date().toISOString();write(d);return d},
  setCount(count){const d=this.get();d.decadeCount=Math.max(0,Math.min(10,Number(count)||0));d.updatedAt=new Date().toISOString();write(d);return d},
  setMystery(index){const d=this.get();d.mysteryIndex=Math.max(0,Math.min(4,Number(index)||0));d.decadeCount=0;d.updatedAt=new Date().toISOString();write(d);return d},
  completeMystery(){const d=this.get();if(!d.completed.includes(d.mysteryIndex))d.completed.push(d.mysteryIndex);if(d.mysteryIndex<4){d.mysteryIndex++;d.decadeCount=0}else{d.finishedAt=new Date().toISOString()}d.updatedAt=new Date().toISOString();write(d);return d},
  reset(){const d=fresh();write(d);return d},
  finish(){const d=this.get();d.finishedAt=new Date().toISOString();d.updatedAt=d.finishedAt;write(d);return d}
 };
})();