/* Copias de seguridad locales — Amigos del Cielo V1.7 */
const BACKUP_SCHEMA_VERSION = 1;
const BACKUP_MAX_BYTES = 5 * 1024 * 1024;
const BACKUP_KEYS = ["progress","favorites","settings","intentions","annualPatron"];
function clonarBackup(v){return JSON.parse(JSON.stringify(v));}
function esConfiguracionBackupSegura(configuracion){
 if(!configuracion||typeof configuracion!=="object"||Array.isArray(configuracion))return false;
 if(configuracion.tema!==undefined&&!["claro","oscuro","automatico"].includes(configuracion.tema))return false;
 if(configuracion.tamanoTexto!==undefined&&!["pequeno","normal","grande"].includes(configuracion.tamanoTexto))return false;
 if(configuracion.idioma!==undefined&&(typeof configuracion.idioma!=="string"||!/^[a-z]{2}$/i.test(configuracion.idioma)))return false;
 if(configuracion.region!==undefined&&(typeof configuracion.region!=="string"||!/^[a-z]{2}$/i.test(configuracion.region)))return false;
 return true;
}
function crearRespaldo(){return {app:"Amigos del Cielo",backupSchema:1,createdAt:new Date().toISOString(),appVersion:APP_CONFIG.version,data:{progress:clonarBackup(state.progreso||{}),favorites:clonarBackup(state.favoritos||[]),settings:clonarBackup(state.configuracion||{}),intentions:clonarBackup(state.intenciones||{}),annualPatron:clonarBackup(state.patronoAnual||{})}};}
function validarArbolBackup(v,n=0){if(n>8)return false;if(v===null||typeof v==="boolean")return true;if(typeof v==="number")return Number.isFinite(v);if(typeof v==="string")return v.length<=10000;if(Array.isArray(v))return v.length<=5000&&v.every(x=>validarArbolBackup(x,n+1));if(!v||typeof v!=="object")return false;return Object.entries(v).every(([k,x])=>k.length>0&&k.length<=120&&!["__proto__","prototype","constructor"].includes(k)&&validarArbolBackup(x,n+1));}
function validarRespaldo(texto){
 if(typeof texto!=="string"||new TextEncoder().encode(texto).byteLength>BACKUP_MAX_BYTES)return {ok:false,error:"El archivo supera el límite de 5 MB."};
 let b;try{b=JSON.parse(texto);}catch{return {ok:false,error:"El archivo no contiene JSON válido."};}
 const d=b?.data;
 if(b?.app!=="Amigos del Cielo"||b?.backupSchema!==1||!Number.isFinite(Date.parse(b?.createdAt))||!d||typeof d!=="object"||Array.isArray(d)||!BACKUP_KEYS.every(k=>Object.prototype.hasOwnProperty.call(d,k))||!validarArbolBackup(d))return {ok:false,error:"El archivo no es una copia compatible o su estructura está incompleta."};
 if(!d.progress||typeof d.progress!=="object"||Array.isArray(d.progress)||!Array.isArray(d.favorites)||!d.settings||typeof d.settings!=="object"||Array.isArray(d.settings)||!d.intentions||typeof d.intentions!=="object"||Array.isArray(d.intentions)||!d.annualPatron||typeof d.annualPatron!=="object"||Array.isArray(d.annualPatron)||!esConfiguracionBackupSegura(d.settings)||d.favorites.some(id=>typeof id!=="string"||!/^[a-z0-9][a-z0-9_-]{0,119}$/i.test(id)))return {ok:false,error:"Uno o más apartados tienen un formato incorrecto."};
 for(const [id,x] of Object.entries(d.progress)){if(!/^[a-z0-9][a-z0-9_-]{0,119}$/i.test(id)||!x||typeof x!=="object"||Array.isArray(x))return {ok:false,error:"Se encontró un registro de progreso no válido."};for(const k of ["dia","diaInicio"])if(x[k]!==undefined&&(!Number.isInteger(x[k])||x[k]<0||x[k]>31))return {ok:false,error:"Número de día no válido."};for(const k of ["diasVisitados","completados"])if(x[k]!==undefined&&(!Array.isArray(x[k])||x[k].some(d=>!Number.isInteger(d)||d<1||d>31)))return {ok:false,error:"Lista de días no válida."};}
 return {ok:true,respaldo:{app:b.app,backupSchema:1,createdAt:b.createdAt,appVersion:typeof b.appVersion==="string"?b.appVersion.slice(0,30):"desconocida",data:clonarBackup(d)}};
}
function combinarProgresoBackup(a,b){const out={...a};for(const [id,n] of Object.entries(b)){const p=out[id];if(!p){out[id]=clonarBackup(n);continue;}const fa=Date.parse(p.fecha||p.fechaInicio||0)||0,fb=Date.parse(n.fecha||n.fechaInicio||0)||0,base=fb>=fa?n:p,dias=[...new Set([...(p.diasVisitados||p.completados||[]),...(n.diasVisitados||n.completados||[])])].filter(Number.isInteger).sort((x,y)=>x-y),hist=[...(p.historialCompletaciones||[]),...(n.historialCompletaciones||[])].filter(x=>x?.fechaFinalizacion);out[id]={...clonarBackup(base),diasVisitados:dias,historialCompletaciones:[...new Map(hist.map(x=>[x.fechaFinalizacion,x])).values()],fechaInicio:[p.fechaInicio,n.fechaInicio].filter(Boolean).sort()[0]||base.fechaInicio};}return out;}
function prepararRestauracionBackup(b,modo){
 const d=b.data;
 if(modo==="reemplazar")return {...clonarBackup(d),settings:normalizarConfiguracionSegura(d.settings,{tema:"claro",tamanoTexto:"normal",idioma:"es",region:"CO"})};
 if(modo!=="combinar")throw new Error("Modo no válido.");
 return {
  progress:combinarProgresoBackup(state.progreso||{},d.progress),
  favorites:[...new Set([...(state.favoritos||[]),...d.favorites])],
  settings:normalizarConfiguracionSegura(d.settings,state.configuracion),
  intentions:{...(state.intenciones||{}),...d.intentions},
  annualPatron:{...(state.patronoAnual||{}),...d.annualPatron}
 };
}
function guardarRestauracionBackup(d){
 const pares=[
  [STORAGE_KEYS.PROGRESS,d.progress],
  [STORAGE_KEYS.FAVORITES,d.favorites],
  [STORAGE_KEYS.SETTINGS,normalizarConfiguracionSegura(d.settings)],
  [STORAGE_KEYS.INTENTIONS,d.intentions],
  [STORAGE_KEYS.ANNUAL_PATRON,d.annualPatron]
 ];
 let prev;
 try{
  // Capturar los cinco valores antes de la primera escritura. Si el navegador
  // bloquea getItem, no se modifica ningún apartado ni se intenta un rollback
  // sin una instantánea fiable del estado anterior.
  prev=pares.map(([k])=>[k,localStorage.getItem(k)]);
 }catch(error){
  console.error("No fue posible preparar la restauración del respaldo:",error);
  return false;
 }
 try{
  for(const [k,v] of pares)localStorage.setItem(k,JSON.stringify(v));
  return true;
 }catch(error){
  for(const [k,v] of prev){
   try{
    if(v===null)localStorage.removeItem(k);
    else localStorage.setItem(k,v);
   }catch(rollbackError){
    console.error("Error revirtiendo almacenamiento:",rollbackError);
   }
  }
  console.error("Error restaurando respaldo:",error);
  return false;
 }
}
