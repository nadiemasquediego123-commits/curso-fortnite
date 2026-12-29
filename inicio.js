/* arranque: se ejecuta cuando ya cargaron todas las secciones */
Object.assign(VIS,{mapa:vMapa,endgame:vEnd,brecha:vBre,constantes:vCon,mec:vMec},Object.fromEntries(Object.keys(BLO).map(k=>[k,()=>vBlo(k)])));
if(typeof vLoot==='function')Object.assign(VIS,{loot:vLoot,equipo:vEqu});
render();
