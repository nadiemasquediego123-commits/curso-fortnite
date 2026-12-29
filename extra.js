/* ---- Pasos detallados de cada tarea ---- */
const REV=['Abre la repetición de la partida en Carrera → Repeticiones.','Ve al momento de tu muerte y retrocede 60 segundos.','Mira 3 cosas: cuándo salió la zona, cuándo te moviste tú y cuántos mats tenías.','Escribe en una frase qué debiste hacer 30 segundos antes de morir.'];
const CAL=['Entra a la isla con el código de abajo.','5 minutos de puntería: escopeta a blancos que se mueven.','5 minutos de edición: ventana, puerta y esquina, disparando después de cada una.','5 minutos de piezas y 5 de construcción libre. Si te sale sucio, baja la velocidad.'];
const COMO={
a:CAL,b:['Mira el minimapa cada vez que termina de cerrar la tormenta: aparece un círculo nuevo.','En ese segundo di "zona nueva, salgo". Decirlo te obliga a decidir y no quedarte looteando.','Empieza a moverte ahí mismo hacia ese círculo, aunque la tormenta todavía no avance.','Ve por el lado con menos gente. Lo que falte de loot o madera, tómalo de camino.'],
c:['Al morir, abre esta página.','En "¿Por qué moriste?" toca una causa. Elige la primera que falló: si rotaste tarde y por eso perdiste la pelea, es "Salí tarde".'],
d:REV,e:['Lee cada situación como si estuvieras en partida y decide en 5 segundos.','Lee la explicación aunque hayas acertado.'],
f:['Abre la escuela de retakes y elige el que te toca.','Mira el modelo 3D paso a paso una vez.','En una isla de construcción, hazlo 10 veces lento, diciendo cada pieza en voz alta.'],
'1a':['Ajustes → Juego, baja hasta Repeticiones.','Activa "Grabar repeticiones".','Juega una partida y confirma que aparece en Carrera → Repeticiones.'],
'1b':['Ajustes → Interfaz del juego: activa las estadísticas de depuración de red.','Juega una partida y mira ping y pérdida de paquetes en una pelea.','Si la pérdida no es 0 %: usa cable, pausa descargas y reinicia el router.','Si el ping salta mucho entre partidas, pasa a la tarea de región.'],
'1c':['Ajustes → Juego → Idioma y región.','Elige Brasil en vez de Automático.','Si te deja elegir subregión, prueba una partida en cada una y quédate con la más estable.'],
'1d':['Entra a tu cuenta de Epic en el navegador y confirma que los dos pasos están activos.','En Windows, abre "Información del sistema" y mira "Estado de arranque seguro": debe decir Activado.','Ejecuta tpm.msc y confirma que el TPM está listo.','Si algo sale desactivado, se cambia en la BIOS. Busca el modelo exacto de tu placa antes de tocar nada.'],
'1e':CAL,'1f':['Juega 5 partidas de ranked en solo como siempre, sin forzar nada.','Después de cada una, anota la causa en "Hoy".','No revises repeticiones todavía: hoy solo juntamos datos.'],
'2a':['Elige un lugar con madera cerca y poca gente. Lo vas a usar en todas tus partidas.','Ruta corta: si la zona te toca cerca, qué cerro o casa ocupas.','Ruta larga: si te toca lejos, por qué lado vas y dónde farmeas de camino.','Guárdalas en Coach → Hoja de partida.'],
'2b':['Abre uno de los videos del final de este nivel.','Pausa apenas aparezca una zona nueva y señala tu ruta con el dedo.','Dale play y compara. Si eligieron otra, pregúntate qué vieron: gente, altura o tormenta.'],
'2c':['Túnel de conos: rampa o piso delante, cono encima y pared del lado donde te disparan. Avanza y repite.','Tarp: pared a un lado, piso, rampa encima y sigue. Sirve cuando te están disparando.','Haz 10 lentos sin huecos. Después 10 seguidos sin parar de correr.'],
'2d':['Cuando el mapa dibuje el círculo nuevo, di en voz alta "zona nueva, salgo" y empieza a moverte en ese momento.','No abras otro cofre ni busques otra pelea.','Lleva la cuenta: salí al aparecer, sí o no. La meta es 8 de cada 10.'],
'2e':REV,'3a':['Cae 1 vez en una partida normal y anota qué cofres encuentras y en qué orden.','Marca dónde farmeas 500 de madera más rápido.','Escribe la hora de salida: a más tardar en el minuto 5.'],
'3b':['Entra a una partida, cae en tu punto y haz tu ruta con cronómetro.','Al terminar la ruta, sal y repite. 5 veces.','Meta: 500 de madera, escudo y dos armas antes del minuto 5.'],
'3c':CAL,'3d':['Antes de cada rotación mira tu madera.','Menos de 500: rompe árboles o palés que queden en tu ruta, sin parar más de 15 segundos.','Pelea gratis es una de estas: rival knockeado, con poca vida, sin mats o que no te vio. Si no es una de esas, sigue.'],
'3e':['Abre la repetición y busca tus rotaciones.','Pausa en cada una y apunta tu madera al empezar y al llegar.','Si llegaste con menos de 200, mira en qué la gastaste.'],
'4a':['Abre Pros → "Tu ping" y lee las 4 reglas.','Escribe la que más rompes. Hoy juegas pensando solo en esa.'],
'4b':['Elige un video de abajo.','En cada pelea pausa y cuenta: ¿quién tiene la pared, el cono y el piso?','Fíjate en que disparan cuando el rival ya no tiene salida.'],
'4c':['Pared delante, edita ventana, dispara al blanco y vuelve a cerrar.','25 veces saliendo por la derecha y 25 por la izquierda.','Deja la mira donde va a estar la cabeza antes de editar, no después.'],
'4d':['Encierra al rival: primero su cono y su piso, después la pared.','Si ya es tuyo el cono, recién ahí editas.','Si lo pierdes, no edites: vuelve a tomar la pieza.'],
'4e':['Right hand peek: asoma por el lado derecho de la pared, donde muestras menos cuerpo.','Un disparo de escopeta y vuelves a cubrirte.','Si fallas, no insistas de frente: cambia de lado o de pieza.'],
'4f':['Antes de pelear di en voz alta por qué es gratis.','Si no puedes decir la razón en 2 segundos, no pelees.'],
'5a':['Escribe 3 frases: qué haces con altura, en medio y abajo.','Decide desde qué puesto dejas de buscar kills y solo subes puestos. Por ejemplo, top 10.','Guárdalo en Coach → Hoja de partida.'],
'5b':['Mira las 2 últimas zonas de la partida.','Cuenta cuántas veces cambian de caja y cuántas disparan.','Fíjate de dónde sacan mats: casi siempre de una kill de refresh.'],
'5c':['Rondas 1 a 5: prohibido disparar primero. Muévete con la zona y conserva mats.','Rondas 6 a 10: busca a alguien débil que esté cerca, elimínalo y toma sus mats. Eso es una kill de refresh.'],
'5d':['Abre la escuela de retakes y empieza por el 1.','10 lentos, 10 a velocidad normal y 10 contra alguien que tenga la altura.','Pasa al 2 solo cuando el 1 te salga 8 de 10.'],
'5e':['Rota con el plan del nivel 2 y los mats del nivel 3.','Al entrar a la zona 5, revisa cuánto daño llevas.','Si llevas poco, dispara con el rifle desde tu caja a alguien lejano, sin salir.'],
'6a':['En el juego abre Competir y busca Solo Ranked Cup.','Confirma región Brasil y convierte la hora a la de tu país.','Pon una alarma 40 minutos antes.'],
'6b':['Abre Coach → Hoja de partida y llénala.','Tenla a la vista mañana, en papel o en el celular.'],
'6c':['10 minutos en Mechanics V5, a velocidad cómoda.','10 minutos en la isla Solo FFA.','Para ahí aunque te sientas bien: guarda energía.'],
'6d':['Juega a la hora de la copa si puedes.','Misma caída y mismo plan las 6 veces.','Entre partidas: agua, 60 segundos sin pantalla y a la siguiente.','Anota puesto y kills de cada una.'],
'6e':['Deja lista la mochila de la universidad.','Apaga el juego 2 horas antes de dormir.'],
'7a':['Come algo ligero 1 hora antes.','Entra a una isla y confirma ping normal y 0 % de pérdida.','Pausa descargas, streams y actualizaciones.'],
'7b':CAL,'7c':['Léela en voz alta una vez.','Decide que no vas a cambiar de caída pase lo que pase.'],
'7d':['Partidas 1 y 2: solo peleas gratis, busca llegar lejos.','Desde la 3: mismo plan, y si vas bien de mats toma una pelea por zona.','Si mueres temprano dos veces seguidas: 60 segundos de pausa y el mismo plan.'],
'7e':['Una línea por partida: puesto, kills y causa.','Al final, usa Coach → Revisar partida con la peor.'],
'8a':['Escribe un mensaje corto: región, ping, rango, horarios y qué rol buscas.','Publícalo en servidores de Discord de scrims de Brasil y en tu lista de amigos.'],
'8b':['4 partidas con cada candidato, con llamada de voz.','Puntúa de 1 a 5: ¿escucha las calls?, ¿informa corto?, ¿aguanta perder?','Quédate con el de mejor suma, no con el de más kills.'],
'8c':['Tú decides zona, ruta y si se pelea.','El fragger entra primero cuando tú dices "vamos".','El soporte cuenta mats y curas, y cuida la espalda.'],
'8d':['Cada call con 3 partes: qué, dónde y cuándo.','Si alguien habla de más, dilo al terminar la ronda, no durante.'],
'8e':['Revisen juntos la hora de Brasil en Competir.','Misma caída toda la copa.','Al terminar, cada uno dice una cosa que él mismo mejoraría.'],
'9a':['Pasa tu horario de clases a un calendario.','Bloquea 5 espacios de 90 minutos.','Si un día no puedes, haz solo el calentamiento y las 3 calls.'],
'9b':['Busca en Discord "scrims Fortnite Brasil".','Mira que tenga partidas llenas en tu horario.','Entra primero a observar una sesión y lee las reglas.'],
'9c':['Pon un temporizador para cada bloque.','Si se acaba el tiempo, cambia de bloque aunque vayas ganando.'],
'9d':['Antes: una sola meta para la sesión, por ejemplo "salir al aparecer la zona".','Después: revisen la peor partida juntos 15 minutos.'],
'9e':['Definan un orden fijo para rotar: quien construye, quien cubre y quien mira atrás.','Repitan 10 rondas sin cambiar el orden.'],
'10a':['Lee las reglas oficiales de 2027 en Competir.','Cada uno revisa su cuenta: nivel, torneos jugados y dos pasos.'],
'10b':['Caída principal: 5 ensayos en equipo.','Segunda caída: 3 ensayos. Decidan qué señal significa "nos vamos a la otra".'],
'10c':['Máximo 90 minutos por día.','No cambies sensibilidad, teclas ni mouse.'],
'10d':['Primeras partidas: sobrevivir y sumar.','Miren la tabla solo entre partidas.','Hablen de la siguiente partida, no de la anterior.']};

/* ---- Retakes. Piezas: w=pared f=piso r=rampa c=cono, lado, x, y, nivel. "x:" = editar ---- */
const RET=[
{n:'Doble rampa con pared',para:'Subir recto cuando el rival está adelante y arriba.',lado:'Empieza por este',rival:[.5,3.3,3.1],
 s:[['Pon una pared entre tú y el rival. Siempre va antes que la rampa.',['wn000'],[.5,-.5,0]],
    ['Pon la rampa detrás de la pared y empieza a subir.',['rn000'],[.5,.3,.25]],
    ['Segunda rampa encima de tu cabeza. Si te disparan desde arriba, le pegan a ella.',['rn001'],[.5,.55,.5]],
    ['Antes de llegar arriba, otra pared adelante, un nivel más alto.',['wn011'],[.5,.85,.8]],
    ['Repite: rampa para subir y rampa de techo.',['rn011','rn012'],[.5,1.5,1.45]],
    ['Al llegar a su altura, cierra con un cono antes de asomarte.',['c022'],[.5,1.9,1.8]]],
 err:'Subir con la rampa sola. Sin pared, te la rompen y caes.',vid:[['fexS1rZjJLY',151,'Cholo24k: subir con doble rampa'],['8M5Rn6Uese4',15,'Elburi1925: escaleras y paredes']]},
{n:'Subida envuelta',para:'Subir cuando te disparan de lado o hay varios rivales.',lado:'La más segura',rival:[-1.5,2.6,3],
 s:[['Rampa hacia adelante.',['rn000'],[.5,.4,.35]],
    ['Pared de abajo, al fondo: sostiene lo que vas a poner encima.',['wn010'],[.5,.6,.55]],
    ['Gira la cámara en un solo movimiento: pared a un lado, al frente y al otro lado.',['ww011','wn011','we011'],[.5,.8,.75]],
    ['Rampa adentro. Subes con tres lados cubiertos.',['rn011'],[.5,1.4,1.35]],
    ['Rampa encima para cubrir la cabeza.',['rn012'],[.5,1.5,1.45]],
    ['Edita la pared del lado contrario al rival y sal por ahí.',['x:we011'],[.75,1.5,1.45]]],
 err:'Olvidar la pared de atrás o de abajo: al editar se cae todo y tú también.',vid:[['cB9MD4zjdj8',143,'Hizyel: 4 paredes, escalera y cono'],['zJqcRpri54g',8,'Kru4z: la versión fundamental (inglés)']]},
{n:'Cone-rush',para:'El rival está justo encima de ti.',lado:'Rival justo encima',rival:[.5,1.6,3.2],
 s:[['Pared del lado del rival.',['wn000'],[.5,.4,0]],
    ['Cono sobre tu cabeza. Ya no te puede disparar hacia abajo.',['c001'],[.5,.4,.1]],
    ['Edita el cono, salta por el hueco y párate encima.',['x:c001'],[.5,.4,1.2]],
    ['Al caer: pared del lado del rival y otro cono arriba, sin pausa.',['wn001','c002'],[.5,.4,1.2]],
    ['Edita, salta y repite. Cada cono protege al siguiente.',['x:c002','wn002'],[.5,.4,2.2]],
    ['Ya están al mismo nivel: toma su pared y edita solo si es tuya.',['x:wn002'],[.5,.55,2.25]]],
 err:'Editar el cono y no poner el siguiente a tiempo. Ese hueco es un tiro gratis para él.',vid:[['8M5Rn6Uese4',173,'Elburi1925: variante en la que editas el cono']],nota:'La versión básica la saqué de una <a target="_blank" rel="noopener" href="https://gamertagmythras.com/blog/fortnite/fortnite-high-ground-retake-guide">guía escrita</a>. El video muestra una variante más larga.'},
{n:'Side jump protegido',para:'Salir hacia un lado y ganar un nivel de un salto.',lado:'Necesita práctica',rival:[-1.7,.9,3],
 s:[['Rampa y sube hasta la mitad.',['rn000'],[.5,.55,.5]],
    ['Cono encima de ti.',['c001'],[.5,.55,.5]],
    ['Mira hacia arriba y pon 2 paredes a través del cono, del lado del rival.',['ww001','wn001'],[.5,.55,.5]],
    ['Corre, salta al lado contrario y pon piso y rampa a la vez. Caes encima.',['f101','rn101'],[1.5,.5,1.45]],
    ['Otra vez: cono y 2 paredes hacia el rival.',['c102','ww102','wn102'],[1.5,.5,1.45]],
    ['Repite el salto o corta aquí y toma su pared.',['f202','rn202'],[2.5,.5,2.45]]],
 err:'Saltar hacia el rival. Si está a tu izquierda, sales por la derecha.',vid:[['cB9MD4zjdj8',461,'Hizyel: cono, 2 paredes y salto'],['AhgkXqVS30w',73,'CKZ_Ale: side jump protegido'],['fexS1rZjJLY',328,'Cholo24k: cono y side jump'],['8M5Rn6Uese4',4,'Elburi1925: el salto básico']]},
{n:'Pared alta y cono',para:'El rival sube a tu lado. No solo ganas la altura: lo encierras.',lado:'Para rematar',rival:[.5,1.5,.9],
 s:[['Pared entre los dos y otras dos más arriba, mirando hacia el cielo.',['wn000','wn001','wn002'],[.5,-.2,0]],
    ['Rampa hacia la pared y sube.',['rn000'],[.5,.55,.5]],
    ['Edita una ventana en la pared del medio.',['x:wn001'],[.5,.7,.65]],
    ['Sin mover la mira, pon un cono al fondo. Queda sobre su cabeza.',['c011'],[.5,.7,.65]],
    ['Quedó encerrado y tú estás arriba. Dispara o toma su pared.',[],[.5,.8,.75]]],
 err:'Mover la mira después de editar: el cono te cae a ti.',vid:[['cB9MD4zjdj8',632,'Hizyel: pared alta y cono'],['AhgkXqVS30w',230,'CKZ_Ale: entrar a la caja']]}];
const RCH=[['a','10 lentos sin huecos','Di cada pieza en voz alta.','bfree'],['b','8 de 10 a velocidad normal','Si fallas 3 seguidos, vuelve a lento.','bfree'],['c','5 de 10 contra alguien con altura','Pídele a tu dúo que se quede arriba y te dispare.','ret1']];
const DEC=[['mats','Tengo 300 o más de mats',1],['vida','Tengo más de 100 de vida y escudo',1],['esc','Tengo escopeta cargada',1],['ang','Me está viendo o hay más equipos con ángulo',0],['zona','La zona me cierra o me saca de aquí',0]];

/* ---- Islas nuevas ---- */
Object.assign(ISL,{
 p1:['200 Shotgun Pump (aim practice)','2776-2796-4540','Escopeta 200','Solo puntería con pump de 200. Cuenta cuántos de 10 pegas a la cabeza.'],
 p2:['200 Pump Only','8133-0452-6989','Escopeta 200','Pump de 200 con puntería, box fight y edición.'],
 p3:['Axiom 1v1 Build Fights (200 Pumps)','9138-9837-9955','Escopeta 200','1v1 con pump de 200: el que pega primero gana.','Con jugadores el 29 dic'],
 p4:['Falco 1v1 Build Fights (200 Pumps)','0269-9326-2642','Escopeta 200','Otra opción de 1v1 con pump de 200.'],
 ar:['AIM Practice Map','4370-9478-4653','Fusil','Fusil y escopeta contra bots que se mueven mientras construyes.'],
 way:['Best Aim Edit Piece Practice (Wayz)','9586-0304-2825','Edición','Más de 250 ejercicios, peeks y estadísticas de tu progreso.','Actualizada el 26 dic'],
 lig:['Lightest Aim Edit Piece','4971-6754-3171','Edición','Zonas separadas de edición, puntería y piezas. Muy ligera.','Actualizada el 19 dic'],
 bfree:['Practice Arena (200 Pumps)','8104-6481-3061','Construcción','Construcción libre. Las construcciones se reinician cada 5 minutos: ideal para repetir retakes.'],
 bf2:['Free Build Practice 2v2','0884-5322-2100','Construcción','Construcción libre con tu dúo.','Con jugadores el 29 dic'],
 ret1:['Height Retake Practice','8808-7364-9942','Retakes','Uno empieza arriba y los demás tienen que quitarle la altura.'],
 ret2:['Duo Cup Retake Practice','0446-5252-7530','Retakes','Retakes en dúo, sin espera entre rondas.'],
 tea:['Practice Warm-Up (Teadoh)','5686-1739-4834','Todo en uno','Calentamiento con puntería, edición, construcción y 1v1.','Actualizada el 16 dic']});
ISL.pc2[4]='La más jugada el 29 dic';ISL.aim[2]='Fusil';ISL.aim[3]='Más de 30 escenarios. Para fusil, usa los de tracking: seguir un blanco sin soltar el gatillo.';
const RUT={'Escopeta 200':'10 disparos quieto, 10 saltando y 10 después de editar. Anota cuántos entran a la cabeza y repite mañana.','Fusil':'3 minutos de seguir el blanco, 3 de ráfagas cortas y 3 cambiando de blanco. Empieza cada ráfaga con la mira ya puesta.','Edición':'Ventana, puerta y esquina: 20 de cada una, siempre con disparo y cierre.','Construcción':'5 minutos lento, 5 rápido y 5 con alguien persiguiéndote.','Retakes':'Un solo retake por día. Pasa al siguiente cuando te salga 8 de 10.','Piezas':'Primero cono y piso, después la pared. Solo editas si la pieza es tuya.','Zone Wars':'5 rondas solo sobreviviendo y 5 buscando una kill de refresh.','Puntería':'10 minutos, después del calentamiento. Precisión antes que velocidad.','Todo en uno':'20 minutos antes de la primera partida, todos los días.'};
const DIC=[['Mats','Madera, ladrillo y metal para construir.'],['High o altura','Estar más arriba que el rival. Ves más y muestras menos.'],['Retake','Secuencia de piezas para recuperar la altura sin que te disparen.'],['Zona nueva','El círculo que aparece en el mapa y marca dónde se podrá estar después.'],['Rotar','Moverte hacia la zona nueva.'],['Midgame','La mitad de la partida: más o menos de la zona 3 a la 6.'],['Terceo','Cuando otro equipo se mete en una pelea de dos.'],['Pelea gratis','Pelea con ventaja clara: rival knockeado, sin mats, con poca vida o que no te vio.'],['Kill de refresh','Eliminar a alguien para llevarte sus mats y curas en zona final.'],['Storm surge','Daño que hace el juego a quienes menos daño han hecho si queda demasiada gente viva.'],['Tarp','Avanzar cubierto con pared, piso y rampa.'],['Túnel de conos','Avanzar bajo conos, gastando pocos mats.'],['Box fight','Pelea corta, de caja a caja.'],['Piece control','Que las paredes, conos y pisos alrededor del rival sean tuyos.'],['Wall take','Romper la pared del rival y poner la tuya en su lugar.'],['Right hand peek','Asomarte por la derecha de una pared: muestras menos cuerpo.'],['Side jump','Salto lateral en el que pones piso y rampa en el aire.'],['VOD o replay','La grabación de tu partida para revisarla.'],['Scrim','Partida de práctica con gente que juega como en torneo.'],['Call','La orden corta que da el IGL.']];

/* ---- Coach ---- */
const FAS=[['early','Caída y loot','¿Saliste a tiempo, con armas y 500 de madera?',3,'Ensaya tu caída 5 veces con cronómetro.'],['mid','Rotación','¿Saliste al aparecer la zona, por el lado vacío?',2,'6 partidas con una sola regla: salir al aparecer la zona.'],['pelea','Peleas','¿Peleaste solo cuando era gratis y con las piezas tuyas?',4,'10 box fights sin editar hasta tener el cono.'],['alt','Altura','Cuando te la quitaron, ¿la recuperaste o decidiste bien no ir?',0,'10 repeticiones lentas del retake que te toca.'],['end','Zona final','¿Llegaste con mats y subiste puestos?',5,'5 rondas de Zone Wars solo sobreviviendo.'],['calls','Calls y cabeza','¿Decidiste rápido y seguiste tu plan?',6,'Las 3 calls del día y tu palabra de reset.']];
const PLAN=[['drop','Mi caída','Lugar y punto exacto'],['a','Ruta si la zona sale cerca','Por dónde voy y qué ocupo'],['b','Ruta si la zona sale lejos','Lado, y dónde farmeo de camino'],['two','Segunda caída','Si alguien disputa la primera'],['fin','Zona final','Con altura… / abajo…'],['word','Mi palabra de reset','Ejemplo: siguiente zona']];
const VENDEN=[
['Revisión de tus partidas','Es lo que más se repite: casi todos los coaches la ofrecen, y varios entregan minutos exactos, nota por fase y las 2 o 3 cosas que más te cuestan.','Porque uno solo no ve sus propios errores.','Coach → Revisar partida, y yo analizo tus replays'],
['Plan de juego propio','Caída, ruta de loot por jugador y rotaciones. Hasta lo venden aparte para tríos.','Quita decisiones en partida: llegas sabiendo qué hacer.','Hoja de partida'],
['La partida dividida en fases','Inicio, medio, final y torneo, con lecciones para cada una. Khanada y El Método lo ordenan así.','Es más fácil mejorar una fase que "jugar mejor".','Niveles 2 a 7'],
['Sistema de IGL','Khanada lo incluye como módulo extra.','Khanada dice que decidir es la habilidad más importante.','Las 3 calls del día'],
['Ejercicios con meta','Tareas escritas y una medida cada semana.','Repetir sin medir no te dice si mejoras.','Metas de cada nivel y retakes por etapas'],
['Preparación de torneo','Plan de puntos, caída y acompañamiento en vivo. Es de lo más caro.','En copa se juega distinto que en ranked.','Niveles 6, 7 y 10'],
['Práctica en equipo','Sesiones de dúo o trío y comunidad.','El trío se entrena junto, no por separado.','Nivel 8 y las islas en dúo'],
['Rutina y mentalidad','El Método dedica 6 módulos a lo que pasa fuera del juego.','La constancia y la calma se entrenan.','Misiones, racha y nivel 9']];
const CUR=[
['Khanada Masterclass','Curso en video','40 USD','67 lecciones: inicio, medio, final, torneo, peleas, dúos e IGL, con pruebas y un plan de 30 días.','El temario más completo que encontré para un IGL. En inglés.','https://www.fortnitemasterclass.com/khanada-masterclass'],
['Ultimate Bundle 2027 (Fortnite Masterclass)','Curso y sesiones','49 USD, pago único','Clases de pros como Ritual, Sphinx y Boltz, bootcamp de tríos de 21 días y coaching en vivo.','Anuncia garantía de 30 días y dice que la oferta acaba en Año Nuevo. No te apures por eso.','https://www.fortnitemasterclass.com/'],
['El Método','Curso en español','40 EUR, pago único','10 módulos de juego y 6 de rutina, mentalidad y salud, más un Discord con los profesores.','La opción en español más completa que encontré.','https://elmetodo.pro/'],
['Path to Pro (Deckzee)','Suscripción por nivel','15, 25 o 50 USD al mes','Tres niveles según tus puntos PR, comunidad y una lección gratis en cada uno.','Las lecciones gratis sirven para probar antes.','https://www.fortnitepathtopro.com/discover'],
['Coach Rabid (The Fortnite Blueprint)','Coaching y packs','Desde 9,99 GBP','Revisión escrita de 2 partidas por 9,99, pack de trío por 29,99 y torneo en vivo por 79,99.','No hay reembolsos.','https://thefortniteblueprint.com/'],
['Nixon Academy','Coaching 1 a 1','45 a 120 USD por sesión','Revisión de 3 partidas con plan escrito, clase en vivo o apoyo en torneo. Mensual: 199.','Sesión reembolsable hasta 24 horas antes.','https://www.nixonacademy.com/coaching'],
['FinnFN','Coaching de dúos','39,99 EUR por hora','Revisión en pantalla compartida: rotación, peleas y química del dúo. 9 sesiones: 349,99.','Sin reembolsos, y su página muestra reseñas de relleno.','https://finnfn-coaching.com/'],
['Wiper Gaming','Coaches en español','8 a 70 EUR por hora','Clases 1 a 1 con pantalla compartida y análisis de repeticiones.','Puedes chatear gratis antes de reservar.','https://wipergaming.com/coaching-fortnite'],
['Metafy','Mercado de coaches','5 a 61 USD por sesión','Clases sueltas de muchos coaches; algunos dan una charla inicial gratis.','La calidad depende de cada coach.','https://metafy.gg/fortnite/sessions']];
SRC.push(['Elburi1925: los mejores retakes (YouTube)','https://www.youtube.com/watch?v=8M5Rn6Uese4'],['Hizyel: 5 retakes fáciles (YouTube)','https://www.youtube.com/watch?v=cB9MD4zjdj8'],['CKZ_Ale: ganar siempre la altura (YouTube)','https://www.youtube.com/watch?v=AhgkXqVS30w'],['Cholo24k: 5 retakes (YouTube)','https://www.youtube.com/watch?v=fexS1rZjJLY'],['Kru4z: 10 retakes (YouTube, 2026)','https://www.youtube.com/watch?v=zJqcRpri54g'],['Guía de retakes (Gamertag Mythras)','https://gamertagmythras.com/blog/fortnite/fortnite-high-ground-retake-guide'],['Cuándo tomar altura (Fortnite3)','https://fortnite3.com/guides/retakes-and-high-ground-guide/'],['Islas de práctica activas (IslandAtlas)','https://islandatlas.net/en/best/practice/']);

/* ---- Visor 3D ---- */
const H3=.78;let yaw=-.55;
function pieza(k,ed){const t=k[0],d=t==='c'||t==='f'?'':k[1],[x,y,z]=k.slice(t==='c'||t==='f'?1:2).split('').map(Number),a=z*H3,b=a+H3;
 if(t==='f')return[[[x,y,a],[x+1,y,a],[x+1,y+1,a],[x,y+1,a]]];
 if(t==='r')return[[[x,y,a],[x+1,y,a],[x+1,y+1,b],[x,y+1,b]]];
 if(t==='c'){const m=[x+.5,y+.5,a+H3*.62],q=[[x,y,a],[x+1,y,a],[x+1,y+1,a],[x,y+1,a]];return q.map((p,i)=>[p,q[(i+1)%4],m]).filter((_,i)=>!ed||i!==0)}
 const e={n:[[x,y+1],[x+1,y+1]],s:[[x,y],[x+1,y]],w:[[x,y],[x,y+1]],e:[[x+1,y],[x+1,y+1]]}[d],P=(u,v)=>[e[0][0]+(e[1][0]-e[0][0])*u,e[0][1]+(e[1][1]-e[0][1])*u,a+H3*v];
 const R=(u,v,U,V)=>[P(u,v),P(U,v),P(U,V),P(u,V)];
 return ed?[R(0,0,1,.3),R(0,.3,.32,.75),R(.68,.3,1,.75),R(0,.75,1,1)]:[R(0,0,1,1)]}
function escena(i,st){const R=RET[i],all=new Map(),now=new Set();
 R.s.slice(0,st+1).forEach((s,j)=>s[1].forEach(k=>{const e=k.startsWith('x:'),q=e?k.slice(2):k;all.set(q,e);if(j===st)now.add(q)}));
 const pts=R.s.flatMap(s=>s[1]).map(k=>k.replace('x:','')).flatMap(k=>pieza(k)).flat().concat([R.rival]),c=[0,1,2].map(j=>(Math.min(...pts.map(p=>p[j]))+Math.max(...pts.map(p=>p[j])))/2);
 const sc=i===3||i===1?72:80,pt=.42,cy=Math.cos(yaw),sy=Math.sin(yaw);
 const pr=p=>{const X=p[0]-c[0],Y=p[1]-c[1],Z=p[2]-c[2],a=X*cy-Y*sy,b=X*sy+Y*cy;return[230+a*sc,185-(b*Math.sin(pt)+Z*Math.cos(pt))*sc,b*Math.cos(pt)-Z*Math.sin(pt)]};
 const it=[];all.forEach((ed,k)=>pieza(k,ed).forEach(q=>{const s=q.map(pr);it.push({d:s.reduce((a,p)=>a+p[2],0)/s.length,h:`<polygon points="${s.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" class="${now.has(k)?'np':'op'} ${k[0]}"/>`})}));
 const me=[...R.s[st][2]];me[2]=me[2]*H3+.18;const riv=[...R.rival];riv[2]=riv[2]*H3;
 for(const[p,cl,n]of[[me,'me','Tú'],[riv,'riv','Rival']]){const s=pr(p);it.push({d:s[2]-(cl==='me'?.35:0),h:`<g class="${cl}"><circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="11"/><text x="${s[0].toFixed(1)}" y="${(s[1]-17).toFixed(1)}" text-anchor="middle">${n}</text></g>`})}
 const g=[];for(let x=-1;x<4;x++)for(let y=-1;y<4;y++){const s=[[x,y,0],[x+1,y,0],[x+1,y+1,0],[x,y+1,0]].map(pr);g.push(`<polygon class="gr" points="${s.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}"/>`)}
 return g.join('')+it.sort((a,b)=>b.d-a.d).map(x=>x.h).join('')}
