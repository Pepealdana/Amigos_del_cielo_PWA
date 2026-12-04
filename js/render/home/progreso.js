/* MI PROGRESO — V1.7 */
function renderProgreso(catalogo = [], progreso = {}) {
    const entradas = Object.entries(progreso || {})
        .map(([id, datos]) => ({ novena: buscarNovenaPorId(catalogo, id), datos }))
        .filter(x => x.novena && obtenerEstadoProgresoNovena(x.novena.id).iniciada)
        .sort((a,b) => (Date.parse(b.datos?.fecha || 0)||0) - (Date.parse(a.datos?.fecha || 0)||0));
    const activas = entradas.filter(x => { const e=obtenerEstadoProgresoNovena(x.novena.id); return !e.completada&&!e.pausada; });
    const pausadas = entradas.filter(x => obtenerEstadoProgresoNovena(x.novena.id).pausada);
    const completadas = entradas.filter(x => obtenerEstadoProgresoNovena(x.novena.id).completada);

    function tarjeta(item,tipo) {
        const e=obtenerEstadoProgresoNovena(item.novena.id), id=escaparHTML(item.novena.id);
        const nombre=escaparHTML(item.novena.name), veces=obtenerVecesCompletada(item.novena.id);
        const descripcion=tipo==="completadas" ? "Completada · "+veces+(veces===1?" vez":" veces")
            : tipo==="pausadas" ? "En pausa · siguiente día "+e.siguienteDia+" de "+e.totalDias
            : "Siguiente: día "+e.siguienteDia+" de "+e.totalDias;
        const accion=tipo==="activas"?"continue-novena":tipo==="pausadas"?"resume-novena":"restart-novena";
        const texto=tipo==="activas"?"Continuar":tipo==="pausadas"?"Reanudar":"Volver a rezar";
        const imagen=item.novena.image?'<img src="'+escaparHTML(item.novena.image)+'" alt="" class="continue-image" loading="lazy">':'<span class="continue-image continue-image-placeholder" aria-hidden="true">✦</span>';
        return '<article class="continue-card">'+imagen+'<div class="continue-content"><h3>'+nombre+'</h3><p>'+descripcion+'</p><div class="progress-track" aria-label="'+e.porcentaje+'% de avance"><div class="progress-fill" style="width:'+e.porcentaje+'%"></div></div></div><div class="button-group progress-card-actions"><button class="btn btn-primary continue-action" type="button" data-action="'+accion+'" data-id="'+id+'">'+texto+'</button>'+(tipo==="activas"?'<button class="btn btn-outline" type="button" data-action="pause-novena" data-id="'+id+'">Pausar</button>':'')+(tipo==="pausadas"?'<button class="btn btn-outline" type="button" data-action="abandon-novena" data-id="'+id+'">Abandonar</button>':'')+'</div></article>';
    }
    function seccion(titulo,id,desc,items,tipo) {
        if(!items.length)return '';
        return '<section class="progress-group" aria-labelledby="progress-'+id+'"><header class="section-heading"><h3 id="progress-'+id+'">'+titulo+'</h3><span>'+items.length+'</span></header><p>'+desc+'</p><div class="library-list">'+items.map(x=>tarjeta(x,tipo)).join('')+'</div></section>';
    }
    return '<section class="page-shell"><div class="context-page-nav"><button class="context-back" type="button" data-route="camino" aria-label="Volver a Mi Camino">← Volver a Mi Camino</button></div><header class="page-header"><h2 class="page-title">Mi progreso</h2><p class="page-subtitle">Administra tus novenas en curso y consulta las que has completado.</p></header>'+
        (!entradas.length?'<div class="simple-panel"><strong>Todavía no has iniciado ninguna novena.</strong><p>Cuando comiences una novena, aparecerá aquí para que puedas continuarla.</p><button class="btn btn-outline" type="button" data-route="novenas">Explorar novenas</button></div>':'')+
        seccion("En curso","activas","Novenas que puedes continuar.",activas,"activas")+
        seccion("En pausa","pausadas","Conservan los días rezados y pueden reanudarse cuando quieras.",pausadas,"pausadas")+
        seccion("Historial completado","completadas","Novenas que has terminado. Puedes volver a rezarlas.",completadas,"completadas")+'</section>';
}
