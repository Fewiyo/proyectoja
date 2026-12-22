// Proyección hasta el 15 de enero, riesgo por día, acciones, compuertas y grupos de cultivos. Depende de datos.js.
Object.assign(F,{
// cuidado de la salud
gor:['Meganoticias, 19 dic: recomendaciones del Gobierno de Santiago','https://www.meganoticias.cl/nacional/539047-contaminacion-rio-mapocho-recomendaciones-19-12-2026.html'],
msa:['La Tercera, 22 dic: la ministra de Salud y las 110 muestras','https://www.latercera.com/nacional/noticia/ministra-chomali-remarca-que-la-situacion-todavia-no-esta-controlada-en-los-bronces-hasta-anoche-tarde-todavia-seguia-un-pequeno-flujo/'],
mia:['24 Horas, 21 dic: el Ministerio de Salud y los alimentos','https://www.24horas.cl/actualidad/nacional/rio-mapocho-minsal-aclara-que-alimentos-pueden-consumir'],
smr:['La Tercera, 22 dic: los metales, según la SMA','https://www.latercera.com/nacional/noticia/sma-realiza-tercera-denuncia-contra-anglo-american-por-presunta-informacion-falsa-derrame-del-sabado-continuo-hasta-el-lunes/'],
citu:['CITUC, Universidad Católica','https://www.uc.cl/unidades-academicas/centro-de-informacion-toxicologica-y-medicamentos/'],
omn:['OMS: manganeso en el agua (2022, en inglés)','https://cdn.who.int/media/docs/default-source/wash-documents/water-safety-and-quality/chemical-fact-sheets-2022/manganese-fact-sheet-2022.pdf'],
oas:['OMS: arsénico (en inglés)','https://www.who.int/news-room/fact-sheets/detail/arsenic'],
atc:['ATSDR, Estados Unidos: cobre (en inglés)','https://wwwn.cdc.gov/TSP/ToxFAQs/ToxFAQsDetails.aspx?faqid=205&toxid=37'],
cdc:['CDC, Estados Unidos: químicos en el agua (en inglés)','https://cdc.gov/drinking-water/causes/chemicals-that-can-contaminate-tap-water.html'],
may:['Mayo Clinic: primeros auxilios por intoxicación','https://www.mayoclinic.org/es/first-aid/first-aid-poisoning/basics/art-20056657'],
hue:['Estudio de un huerto urbano: metales en verduras (2020, en inglés)','https://pmc.ncbi.nlm.nih.gov/articles/PMC6957986/'],
moa:['El Mostrador, 22 dic: frutas y verduras','https://www.elmostrador.cl/agenda-pais/vida-en-linea/2026/12/22/contaminacion-del-mapocho-es-seguro-consumir-frutas-y-verduras-en-santiago'],
sam:['Chilevisión: cuándo llamar al SAMU y a Salud Responde','https://www.chilevision.cl/noticias/te-ayuda/gobierno-llamo-al-buen-uso-de-la-red-asistencial-en-fiestas-patrias-que-hacer-en-caso-de-urgencia/'],
sen:['Está Pasando, 21 dic: sesión especial del Senado','https://estapasando.cl/politica/senado-pone-bajo-la-lupa-los-derrames-de-los-bronces/'],
mma:['Meganoticias, 21 dic: tres medidas de Medio Ambiente','https://www.meganoticias.cl/nacional/539193-ministerio-medio-ambiente-anuncia-tres-medidas-impacto-descargas-los-bronces-rio-mapocho-21-12-2026.html'],
ser:['Sernageomin: exigencias del 18 de diciembre','https://www.sernageomin.cl/con-equipos-permanentes-en-los-bronces-ministerio-de-mineria-y-sernageomin-dan-plazo-hasta-el-22-de-diciembre-para-cumplir-medidas/'],
lt22:['La Tercera, vía KioskNews, 22 dic: nueva citación y monitoreo','https://kiosknews.app/article/50ef03b3e7ac4499'],
alc:['BioBío, 21 dic: alcaldes tras reunirse con el ministro Mas','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/21/tras-reunion-con-ministro-mas-alcaldes-advierten-nuevos-derrames-al-rio-mapocho-y-anuncian-querellas.shtml'],
cam2:['T13, 21 dic: ministro Campos y el riego','https://t13.cl/noticia/nacional/ministro-campos-por-emergencia-agricola-tras-descargas-rio-mapocho-no-hay-dano-21-12-2026'],
ceo:['Canal 9, 22 dic: viaje del director mundial de Anglo American','https://www.canal9.cl/episodios/2026/12/22/ceo-mundial-de-anglo-american-llega-a-chile-en-medio-de-la-escalada-de-tension-con-el-gobierno'],
gefs:['NOAA: modelo GEFS, 31 pronósticos del 22 de diciembre, 3 h','https://registry.opendata.aws/noaa-gefs/'],
tie:['Tiempo.com: Santiago, consultado el 21 de diciembre','https://www.tiempo.com/santiago-de-chile.htm'],
ter:['La Tercera, 21 dic: tranque Pérez Caldera y deshielo','https://www.latercera.com/nacional/noticia/emergencia-en-los-bronces-tranque-perez-caldera-dejara-de-recibir-liquidos-y-gobierno-alerta-por-peak-de-deshielos-a-mediados-de-enero/'],
mas:['BioBío, 21 dic: ministro Mas','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/21/mas-admite-que-emergencia-en-los-bronces-no-esta-contenida-y-advierte-eventuales-cortes-de-agua.shtml'],
alca:['BioBío, 21 dic: alcaldes','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/21/tras-reunion-con-ministro-mas-alcaldes-advierten-nuevos-derrames-al-rio-mapocho-y-anuncian-querellas.shtml'],
sna:['The Clinic, 21 dic: Juan Pablo Matte, SNA','https://www.theclinic.cl/2026/12/21/secretario-general-de-la-sna-por-efectos-de-la-emergencia-ambiental-en-el-rio-mapocho-aqui-habra-agricultores-que-se-van-a-ver-afectados/'],
lt21:['La Tercera, 21 dic: bocatomas y paralización','https://www.latercera.com/nacional/noticia/crisis-ambiental-en-el-rio-mapocho-gobierno-asegura-que-el-agua-potable-es-segura-y-mantiene-restricciones-para-el-riego/'],
rad:['Radio Contacto, 21 dic: plazo de los análisis','https://radiocontacto.cl/2026/12/21/emergencia-ambiental-en-el-rio-mapocho-agricultores-arriesgan-perder-todas-sus-cosechas-tras-derrames-de-minera-los-bronces/'],
g5:['G5 Noticias, 21 dic: pozos de agua potable rural','https://g5noticias.cl/2026/12/21/mop-mantiene-seguimiento-preventivo-de-fuentes-de-agua-potable-rural-tras-emergencia-en-minera-los-bronces/'],
uch:['U. de Chile: acuífero norte y centro de Santiago','https://repositorio.uchile.cl/handle/2250/176921'],
uch2:['U. de Chile: acuífero del sector oriente','https://repositorio.uchile.cl/handle/2250/203496?show=full'],
prov:['Municipalidad de Providencia: estudio de riesgo (2007)','https://providencia.cl/provi/site/docs/20260105/20260105115403/prcp_2007___estudio_riesgo_y_prot_ambiental.pdf'],
dga21:['DGA (2021): plan de gestión de la cuenca del Maipo','https://repositoriodirplan.mop.gob.cl/biblioteca/bitstreams/db579be1-b14b-46b7-962c-2987030908d0/download'],
pud:['Atlas Ambiental de Pudahuel','http://ma-b.blogspot.com/2007/07/atlas-ambiental-de-pudahuel-parte-2.html'],
ring:['Hydrogeology Journal (2022): manganeso en pozos de ribera, Noruega','https://link.springer.com/article/10.1007/s10040-022-02538-w'],
rm3:['Canalistas del Mapocho, tercera sección: secciones del río','https://riomapochoterceraseccion.cl/secciones-del-rio-mapocho/'],
mani:['Gobierno de Manitoba: riego de la frutilla','https://gov.mb.ca/agriculture/crops/crop-management/fruit-crops/strawberry-irrigation.html'],
misu:['U. de Misuri: sequía en frutales','https://ipm.missouri.edu/meg/2016/6/the-dangers-of-drought-on-fruit-crops/index.cfm'],
bbt:['BioBío Investiga, 19 dic: acta de Sernageomin sobre el tranque','https://www.biobiochile.cl/especial/bbcl-investiga/noticias/articulos/2026/12/19/arsenico-y-tranque-a-un-metro-de-rebalsar-esto-revelan-los-archivos-de-la-crisis-de-anglo-american.shtml'],
des:['El Desconcierto: proyección de Sernageomin al 31 de diciembre','https://eldesconcierto.cl/reportajes/antes-del-ultimo-derrame-los-bronces-sernageomin-registro-otra-descarga-afluente-del-mapocho-y-alerto-riesgo-rebalse-del-tranque-n5465073'],
nor:['BioBío, 21 dic: la empresa descarta un rebalse','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/21/anglo-american-sostiene-que-tranques-de-relaves-de-los-bronces-no-tienen-riesgo-de-rebalse.shtml'],
ult:['Cooperativa, 21 dic: plazo del 22 de diciembre','https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/ultimatum-a-anglo-american-por-desastre-en-los-bronces-vence-este-martes/2026-12-21/194138.html'],
plan:['Cooperativa, 20 dic: plan de Anglo American','https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/anglo-american-presento-plan-para-contener-emergencia-en-los-bronces/2026-12-20/183932.html'],
cde:['CNN Chile, 21 dic: solicitud del CDE','https://www.cnnchile.com/pais/cde-solicita-al-segundo-tribunal-ambiental-medidas-cautelares-urgentes-contra-anglo-american-para-impedir-nuevas-descargas-en-los-bronces/'],
em20:['Emol, 20 dic: medidas e investigaciones','https://www.emol.com/noticias/Nacional/2026/12/20/1220518/bronces-anglo-american-investigacion-fiscalizacion.html'],
mag:['La Tercera: emergencia agrícola','https://www.latercera.com/nacional/noticia/ministerio-de-agricultura-declara-emergencia-agricola-en-la-region-metropolitana-por-derrame-de-los-bronces/'],
a41:['Diario Constitucional, 21 dic: 41 alcaldes','https://www.diarioconstitucional.cl/judicial/41-alcaldes-exigen-mantener-paralizada-la-faena-los-bronces-y-revisar-los-permisos-ambientales-de'],
ruc:['Radio U. de Chile, 21 dic: protesta y caceroleos','https://radio.uchile.cl/2026/12/21/protestas-en-anglo-american-y-caceroleos-en-los-barrios-ciudadania-se-manifiesta-contra-contaminacion-del-mapocho/'],
npo:['Nuevo Poder: la SNA pide restablecer el riego','https://www.nuevopoder.cl/gobierno-decreta-emergencia-agricola-en-toda-la-rm-sna-urge-a-restablecer-riego-tras-derrames/'],
cam:['BioBío, 21 dic: ministro Campos','https://www.biobiochile.cl/noticias/nacional/chile/2026/12/21/ministro-campos-si-hay-dano-la-empresa-responsable-debe-responder-y-se-llama-anglo-american.shtml'],
t13:['T13, 21 dic: alternativas en evaluación','https://www.t13.cl/noticia/nacional/ministro-mas-advierte-anglo-american-aun-no-encuentra-solucion-crisis-ambiental-21-12-2026'],
dfc:['Diario Financiero: cronología y caudales','https://www.df.cl/empresas/mineria/los-bronces-cronologia-de-las-fallas-riesgos-y-posibles-sanciones']
});
const HOY=h('12-21',23);
// Modelo GEFS, corrida del 22-dic 06Z (el 22, de la corrida del 21-dic 18Z). Por día: máxima en el valle de riego (percentil 10, mediana, percentil 90), mínima, máxima sobre la mina, litros de agua por m2 que piden los cultivos (Hargreaves)
const PRON=[[27,28,29,14,14,6],[22,23,24,11,12,5.1],[26,26,27,10,14,6],[23,26,28,9,13,6],[30,31,32,12,18,7.3],[30,32,33,14,18,7.2],[29,31,32,14,18,6.8],[29,30,32,13,17,6.8],[27,31,33,13,18,6.9],[28,31,33,14,18,6.9],[30,32,33,14,19,7.1],[28,31,33,14,18,6.9],[29,31,33,14,18,6.8],[29,30,33,14,19,6.8],[29,30,33,13,18,6.7],[28,30,33,13,18,6.6],
// desde el 7 de enero: corrida larga del 21-dic 00Z (llega a 35 días)
[29,31,32,13,19,6.8],[28,31,33,13,18,6.7],[28,31,34,13,19,7.1],[29,32,34,13,20,7.2],[29,32,34,14,19,7],[28,31,36,14,19,6.9],[28,32,35,14,19,6.9],[28,30,35,14,18,6.7],[28,32,34,13,19,6.9]];
// cierre del riego: anunciado el 19 antes de las 13:16, sin hora exacta publicada; se cuenta desde el mediodía
const CIE=h('12-19',12),TB=h('12-26',15);
// Un texto por día, del 22 de diciembre al 15 de enero
const PROY=[
['Vence el plazo para reparar las bombas','Sernageomin exige cuatro bombas reparadas, respaldo eléctrico y no sumar más líquido al tranque Pérez Caldera. En el campo van unos tres días sin riego, y una hortaliza aguanta de 2 a 4. Podría caer algo de lluvia en la mina, unos 2 mm.',['ser','sna','gefs']],
['El día más fresco de todo el período','El fresco ayuda: los cultivos piden menos agua. Pero se cumplen unos 4 días sin riego, el máximo que la SNA da para las hortalizas. Desde hoy se esperan los primeros análisis de suelo, plantas y sedimento.',['gefs','sna','agu']],
['Vuelve a subir la temperatura','Los cultivos piden cerca de un 20% más de agua que ayer.',['gefs']],
['El choclo llega a su límite','Se cumplen unos 6 días sin riego, lo que aguanta el choclo según la SNA.',['sna']],
['Llega el calor','La máxima sube unos 5 grados en un día, en el valle y sobre la mina. Es más deshielo arriba y más sed abajo. Los frutales cumplen unos 7 días sin riego.',['gefs','sna']],
['Los frutales llegan a su límite','Se cumplen unos 8 días, el máximo que la SNA da para los frutales. Desde aquí, sin otra fuente de agua, ningún grupo tendría margen.',['sna']],
['Más agua entrando a la mina','La planta puede tratar unos 4.500 m³ por hora. Si el deshielo pasa de eso, el Gobierno advierte que puede haber otro derrame.',['ter','mas']],
['La mina podría volver a operar','Se cumplen los 10 días de paralización. La autoridad puede renovarla si no hay garantías. Las compuertas de riego van aparte y siguen cerradas.',['lt21']],
['Sigue el calor en la ciudad','Con mucho calor podría restringirse el agua potable en alguna comuna del oriente. El Gobierno dice que avisaría antes.',['mas','siss']],
['El tranque podría llegar al borde','El 18 de diciembre, Sernageomin advirtió que el agua subía 5 cm al día y llegaría al borde el 31 si nada cambiaba. Ordenó dejar de sumar líquido el 22. La empresa dice que no hay riesgo de rebalse.',['bbt','des','nor']],
['Más presión sobre los pozos','Con los canales cerrados, quien tenga pozo lo usará más. Es una deducción mía: no encontré una medición del nivel de las napas en estos días.',['uch2']],
['Dos semanas sin riego','Se cumplen 14 días. Es la cuenta si las compuertas siguen cerradas. No hay fecha para reabrirlas.',['lt21']],
['Podrían llegar los análisis','Talagante estimó unos 15 días para sus resultados. Si se cumple, aparecen a comienzos de enero.',['rad']],
['Sigue el calor sobre la mina','Unos 19 grados de máxima. El deshielo no para, y la planta tiene que tratar esa agua aunque la mina esté detenida.',['gefs','ter']],
['Se mantiene el calor','La máxima del valle podría ir de 29 a 33 grados. En la mina rondaría los 18.',['gefs']],
['Sin alivio en el valle','El valle ronda los 30 grados y la mina, los 18. No aparece un cambio de tiempo claro.',['gefs']],
['Desde aquí el pronóstico es menos seguro','Uso un cálculo más largo de la NOAA, hecho un día antes. Se cumplirían 19 días sin riego, si las compuertas siguen cerradas.',['gefs','lt21']],
['Se acerca el máximo del deshielo','El Gobierno lo espera entre el 10 y el 15 de enero. Sirve mirar si la planta y las bombas están funcionando.',['ter']],
['La víspera del máximo','El modelo no permite distinguir bien un día de otro a esta distancia. Lo que importa es la semana que viene.',['gefs','ter']],
['Empieza el máximo del deshielo','El Gobierno lo espera entre hoy y el 15. Si entra más agua de la que la planta puede tratar, unos 4.500 m³ por hora, advierte que puede haber otra descarga.',['ter','mas']],
['Calor en el valle y en la mina','Unos 32 grados abajo y 19 arriba, en pleno período de máximo deshielo.',['gefs','ter']],
['El pronóstico se abre','La máxima del valle podría ir de 28 a 36 grados. Con más calor, más deshielo.',['gefs']],
['Podría hacer más calor en la mina','En uno de cada diez cálculos, la mina llega a unos 23 grados. Lo más probable es que ronde los 19.',['gefs']],
['Un poco menos de calor','El valle baja a unos 30 grados, pero sigue el período de máximo deshielo.',['gefs','ter']],
['Termina el período más delicado','No es el final: el Gobierno espera que el deshielo siga hasta fines de enero.',['ter']]];
// Riesgo de otra descarga: criterio propio. Un punto por calor sobre la mina (17° o más), por el tranque cerca del borde (30 dic a 1 ene) y por el máximo del deshielo (10 a 15 ene).
const RSG=PRON.map((p,i)=>[p[4]>=17&&`Calor sobre la mina: ${p[4]}°`,i>=8&&i<=10&&'Tranque cerca del borde, si nada cambió',i>=19&&'Máximo del deshielo'].filter(Boolean));
const NR=['menor','medio','mayor'],nr=i=>Math.min(2,RSG[i].length);
// Quién hace qué. Estados: 0 en curso, 1 por verificar, 2 anunciado, 3 pedido, 4 recomendado
const EA=[['En curso','#8EC9F5'],['Por verificar','#FFB627'],['Anunciado','#FFE08A'],['Pedido','#B9A7F2'],['Recomendado','#7BD8B0']];
const MI=[-70.29,-33.15],CTR=[-70.65,-33.44],LC=[-70.6,-33.415],TAL=[-70.93,-33.66];
const ACCI={
em:['Minera','#FF6B4A',MI,'Dijo que paró el domingo. La autoridad encontró que el lunes seguía.',[
 [1,'Detener la descarga','Descarga detenida','20 al 22 dic','La empresa dijo que paró el 20 a las 23:51. La Superintendencia del Medio Ambiente midió 10 litros por segundo el 21 en la mañana. El 22, el ministro Mas dijo que la gran filtración se detuvo y que sale agua neutralizada en mucha menor cantidad.',['inf','sma3','min22'],MI],
 [1,'Reparar bombas y tener respaldo eléctrico','Bombas y respaldo','Plazo: 22 dic','Sernageomin exige reparar cuatro bombas, sumar respaldo eléctrico y una segunda línea para los drenajes, y arreglar filtraciones. También no echar más líquido al tranque Pérez Caldera. El 22, el ministro Mas contó que hay once proyectos en marcha y tres entregados, y que si hace falta se verificará de nuevo al día siguiente. Hasta las 13:20 no encontré una verificación publicada.',['ser','min22'],[-70.31,-33.19]],
 [2,'Obras de contención y asesores externos','Obras de contención','20 dic','Es el plan que presentó la empresa. La nota que revisé no trae plazos ni montos.',['plan'],[-70.33,-33.23]],
 [0,'Venir a dar explicaciones','Viaje del jefe mundial','22 dic','Duncan Wanblad, director mundial de la empresa, llegó a Chile y pidió disculpas. Se iba a reunir con el ministro Mas, que pide soluciones y no explicaciones.',['min22'],LC]]],
go:['Gobierno y justicia','#8EC9F5',CTR,'Pararon la mina y cerraron el riego. Hay investigaciones abiertas.',[
 [0,'Paralizar la mina por 10 días','Mina paralizada','Hasta el 29 dic','La pidió la Superintendencia del Medio Ambiente y la autorizó el Tribunal Ambiental. Se puede renovar.',['em19','lt21'],MI],
 [0,'Cerrar 19 compuertas de riego','Compuertas cerradas','Desde el 19 dic','No encontré la hora exacta del cierre. Se evaluará abrirlas cuando el río lleve al menos diez horas sin descargas. El ministro de Agricultura dice que podría ser pronto si las mediciones siguen bien, pero no hay fecha. La ministra de Salud dice que seguirán cerradas hasta tener certeza de que el agua no hace daño.',['emc','lt22','cam2','chc'],[-70.86,-33.56]],
 [3,'Medidas urgentes al Tribunal Ambiental','Medidas al tribunal','21 dic','El Consejo de Defensa del Estado pide una alerta temprana, una bomba de respaldo y cal para 72 horas.',['cde'],CTR],
 [0,'Demandar por daño ambiental','Demanda del Estado','21 dic','El Consejo de Defensa del Estado demandó a la empresa. Pide reparar el agua, el cauce, los sedimentos y la vegetación, y compensar lo que no tenga arreglo.',['cdm'],[-70.72,-33.36]],
 [0,'Investigar a la empresa','Investigaciones','Desde diciembre','La Superintendencia del Medio Ambiente formuló tres cargos y presentó una tercera denuncia por información incorrecta, y la Fiscalía lleva una causa penal. La Cámara aprobó una comisión que revisará lo que hizo el Gobierno, y el Senado fijó una sesión especial con ministros para el 22, de 12:45 a 14:00. Todavía no encontré su resultado.',['sma3','em20','ult','lt22','sen'],LC],
 [2,'Vigilar el río por tres meses','Monitoreo del río','21 dic','El Ministerio del Medio Ambiente anunció más mediciones hasta la unión con el Maipo, incluida la vida en el fondo del río, y una evaluación del daño a las especies. Un equipo asesor con organizaciones civiles se reúne por primera vez hoy a las 17:30.',['lt22','mma'],[-70.8,-33.5]]]],
co:['Comunas y agua potable','#7BD8B0',TAL,'Los alcaldes piden que la mina siga parada. El agua de la llave cambió de fuente.',[
 [3,'Mantener la mina parada','41 alcaldes','21 dic','41 alcaldes y alcaldesas lo piden hasta que se demuestre que no habrá otro episodio. También piden revisar los permisos.',['a41'],CTR],
 [3,'Llevar el caso a la justicia','Recurso de Talagante','Diciembre','El alcalde de Talagante presentó un recurso de protección para frenar las descargas y tener inspecciones independientes.',['em20'],TAL],
 [2,'Acciones legales en conjunto','Querellas','21 dic','Tras reunirse con el ministro Mas, los alcaldes anunciaron querellas. El de Talagante contó que el Gobierno ve probable que haya nuevos derrames por el deshielo y el calor.',['alc'],[-70.72,-33.5]],
 [0,'Cambiar la fuente del agua potable','Agua de otra fuente','Desde el 1 dic','Aguas Andinas lleva agua del Maipo y de pozos a Las Condes, Vitacura y Lo Barnechea. Dice que hoy puede entregar 4,16 m³ por segundo y que se consumen unos 3, pero que con una ola de calor no puede asegurar que no habrá racionamiento.',['cnn','aar'],[-70.53,-33.385]]]],
po:['Población','#F59CC8',LC,'Hay protestas y agricultores pidiendo que vuelva el riego.',[
 [3,'Parar la mina sin plazo y reparar el río','Protesta','21 dic','Lo pidió la organización No + Zonas de Sacrificio al convocar a una protesta frente a la empresa. También hubo caceroleos.',['ruc'],LC],
 [3,'Que vuelva el riego','Agricultores','Diciembre','La Sociedad Nacional de Agricultura pide restablecerlo pronto.',['npo'],[-70.9,-33.6]],
 [4,'Lo que puedes hacer tú','Evitar el contacto','Vigente','No acercarse al río, no tocar el agua de los canales, no dejar que las mascotas la tomen y lavar bien frutas y verduras.',['cho','sal'],[-70.74,-33.41]]]]};
// Posibilidades: nombre, etiqueta corta, quién, qué lograría, qué falta, fuentes, lugar
const POSI=[
['Bombas de respaldo y electricidad propia','Bombas de respaldo','Lo ordenó Sernageomin','Que un corte de luz no vuelva a detener las bombas, como el 25 de noviembre.','Comprobar que se cumplió el plazo del 22 de diciembre.',['ult'],MI],
['Dejar de llenar el tranque y bajar su nivel','Bajar el tranque','Lo ordenó Sernageomin','Alejar el agua del borde. El 14 de diciembre estaba a un metro.','Una medición nueva del nivel.',['bbt','des'],[-70.33,-33.23]],
['Reserva de cal para 72 horas','Reserva de cal','Lo pide el Consejo de Defensa del Estado','Que la planta siga neutralizando si falla el suministro, como pasó el 19 de diciembre.','Que el tribunal lo ordene.',['cde','dfc'],[-70.31,-33.19]],
['Alerta temprana en el río','Alerta temprana','La pide el Consejo de Defensa del Estado','Avisar de inmediato para cerrar tomas de agua y compuertas a tiempo.','Que el tribunal la ordene.',['cde'],[-70.45,-33.37]],
['Mantener la mina parada más de 10 días','Extender la paralización','Lo piden 41 alcaldes','No sumar los líquidos de la producción mientras se arreglan los equipos. No detiene el deshielo.','Una decisión antes del 29 de diciembre.',['a41','lt21'],CTR],
['Declarar estado de catástrofe','Estado de catástrofe','Lo propone el exministro de Salud Jaime Mañalich; el Gobierno no lo descarta','Un solo mando para toda la emergencia y supervisión del Estado sobre las aguas de la mina.','Una decisión del Gobierno.',['are'],[-70.66,-33.43]],
['Compensar a los agricultores','Compensaciones','Lo piden los alcaldes; el ministro de Agricultura dice que la empresa debe responder si hay daño','Cubrir lo que se pierda por falta de riego.','Demostrar el daño y definir cómo se paga.',['a41','cam'],[-70.9,-33.6]]];
// Grupos de cultivos según cuánto los afecta quedarse sin riego y recibir metales
const GRU=[['Más afectadas','Aguantan de 2 a 4 días sin riego. Además tienen la raíz corta, juntan metales en la hoja o son muy sensibles al manganeso.'],['Afectadas','También son hortalizas de 2 a 4 días, pero se come la raíz, el bulbo o el fruto, y las señales sobre metales son menos claras.'],['Aguantan más','El choclo resiste unos 6 días sin riego y los frutales, 7 u 8. Con el calor del 26 pueden durar menos.']];
const CG={lechuga:0,acelga:0,apio:0,poroto:0,frutilla:0,papa:1,betarraga:1,zanahoria:1,tomate:1,cebolla:1,choclo:2,uva:2,limon:2,nectarin:2,nogal:2};
const AGU_=k=>k==='choclo'?[6,6]:CG[k]===2?[7,8]:[2,4];
// estado del margen de riego a la hora x: 0 con margen, 1 al límite, 2 sin margen
const margen=(k,x)=>{const d=(x-CIE)/24,[a,b]=AGU_(k);return x<CIE||d<a-(a===b?1:0)?0:d<b?1:2};
// Compuertas: nombre corto, punto, hora de cierre, uso, texto sobre la ubicación
const COMP=[
['San Enrique',[-70.495,-33.361],h('12-1',12),'Agua potable','Es la entrada de agua del Mapocho a las plantas de Aguas Andinas. Se cerró el 1 de diciembre. Se toman muestras cada hora para decidir cuándo reabrir. La ubicación es aproximada.',['aa','lt21']],
['El Bollo',[-70.4763,-33.3635],CIE,'Riego','El canal nace aquí, según OpenStreetMap.'],
['La Dehesa',[-70.4887,-33.3625],CIE,'Riego','El canal nace aquí, según OpenStreetMap.'],
['La Punta',[-70.7678,-33.4094],CIE,'Riego','El canal nace junto al río en este sector, según OpenStreetMap.'],
['Las Mercedes',[-70.823,-33.5047],CIE,'Riego','Hay un muro en el río y de ahí sale un canal que sigue hasta Las Mercedes. El mapa no le pone nombre a la toma.'],
['Canal Castillo',[-70.8168,-33.5444],CIE,'Riego','De aquí sale un canal que parece seguir hasta el Castillo. Es una deducción mía a partir del trazado.'],
['Esperanza Alto',[-70.8456,-33.5468],CIE,'Riego','El canal nace aquí, según OpenStreetMap.'],
['Mallarauco',[-70.8944,-33.589],CIE,'Riego','Hay un muro en el río y de ahí sale un canal que llega al Mallarauco. Calza con Peñaflor, donde los canalistas ubican la toma.',['rm3','agro']],
['Toma en Padre Hurtado',[-70.8282,-33.5497],CIE,'Riego','Sale un canal sin nombre en OpenStreetMap.'],
['Toma en Talagante',[-70.9372,-33.6586],CIE,'Riego','Hay un muro en el río y salen dos canales sin nombre en OpenStreetMap.']];
