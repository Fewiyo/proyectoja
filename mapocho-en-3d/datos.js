// Datos del simulador. Las horas van en hora de Chile; h('12-19',7,44) = horas desde el 25 de noviembre a las 00:00.
const h=(md,H=0,M=0)=>{const [m,d]=md.split('-').map(Number);return ((m===11?d-25:m===12?d+5:d+36)*24)+H+M/60};
const F={
cnn:['CNN Chile: comunas y origen del agua','https://www.cnnchile.com/pais/contaminacion-rio-mapocho-los-bronces-comunas-afectadas-agua-potable/'],
cr2:['CR2, U. de Chile: origen del agua potable (2022)','https://www.cr2.cl/wp-content/uploads/2022/06/Infografia_UsoAgua_062022.pdf'],
sma2:['BioBío, 17 dic: SMA y Achipia sobre los alimentos','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/17/sma-asegura-que-no-hay-riesgo-de-consumo-de-agua-potable-y-alimentos-ante-contaminacion-de-rio-mapocho.shtml'],
smapa:['BioBío, 18 dic: SMAPA','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/18/smapa-afirma-que-contaminacion-en-el-rio-mapocho-no-afecta-el-agua-potable-que-distribuye-en-la-rm.shtml'],
lib:['Libre Pecado: recomendaciones y canales','https://librepecado.cl/contaminacion-rio-mapocho-los-bronces-efectos-salud-que-hacer/'],
sal:['BioBío, 19 dic: Seremi de Salud y Agricultura','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/19/gobierno-decreta-emergencia-agricola-y-cursa-tercer-sumario-sanitario-a-los-bronces-por-derrames.shtml'],
dga:['DGA, Sistema Hidrométrico en Línea (Los Almendros)','https://snia.mop.gob.cl/dgasat/pages/dgasat_main/dgasat_main.htm'],
sma:['SMA, formulación de cargos D-310-2026','https://snifa.sma.gob.cl/General/Descargar/2060100101657'],
mt:['Minería Transparente, con datos de la estación DGA','https://mineriatransparente.cl/casopiloto1mapocho.html'],
bbi:['BioBío Investiga, 8 dic','https://www.biobiochile.cl/especial/bbcl-investiga/noticias/articulos/2026/12/08/manganeso-12-veces-sobre-lo-tratable-y-acido-al-rio-como-los-bronces-termino-contaminando-el-mapocho.shtml'],
int:['Interferencia','https://interferencia.cl/articulos/el-dano-ambiental-que-dejo-los-bronces-en-el-mapocho-tres-episodios-de-contaminacion-con'],
aus:['Austerra, 14 dic','https://austerra.org/articulos/crisis-mapocho-tercera-descarga-anglo-american-fiscalia-investigacion-penal/'],
em15:['El Mostrador, 15 dic: estudio del Gobierno de Santiago','https://www.elmostrador.cl/noticias/pais/2026/12/15/crisis-del-mapocho-manganeso-alcanzo-casi-94-veces-el-limite-para-riego-y-contraloria-interviene/'],
emol:['Emol, 16 dic: cifras de Anglo American','https://www.emol.com/noticias/Economia/2026/12/16/1220206/anglo-american-calidad-agua-mapocho.html'],
aa:['El Mostrador, 1 dic: comunicado de Aguas Andinas','https://www.elmostrador.cl/noticias/2026/12/01/aguas-andinas-comunica-paralizacion-de-plantas-de-produccion-de-agua-potable-en-cuenca-del-mapocho/'],
amo:['AmoSantiago, cronología','https://amosantiago.cl/cronologia-de-un-desastre-ambiental-el-derrame-de-material-contaminante-de-anglo-american-en-el-rio-mapocho/'],
bbc:['BioBío, 21 dic: cronología','https://www.biobiochile.cl/noticias/nacional/chile/2026/12/21/la-cronologia-del-desastre-ambiental-de-anglo-american-en-el-mapocho-y-que-kast-abordo-26-dias-despues.shtml'],
em19:['El Mostrador, 19 dic: orden de la SMA','https://www.elmostrador.cl/noticias/pais/2026/12/19/anglo-american-no-logra-frenar-derrames-al-mapocho-sma-ordena-paralizar-los-bronces-por-10-dias/'],
t13b:['T13, 19 dic: los mensajes entre la empresa y la SMA','https://www.t13.cl/noticia/reportajes-teletrece/exclusivo-rebaso-al-rio-whatsapp-cronologia-del-desastre-ambiental-termino-para-19-12-2026'],
t13c:['T13, 21 dic: las 47 horas del derrame','https://www.t13.cl/noticia/reportajes-teletrece/bomba-averiada-filtraciones-muro-superado-relaves-obstruidos-asi-fue-emergencia'],
emc:['Emol, 19 dic, 13:16: orden de cerrar las bocatomas','https://www.emol.com/noticias/Nacional/2026/12/19/1220459/los-bronces-paralizacion-anglo-american.html'],
agro:['Portal Agro Chile, 20 dic','https://www.portalagrochile.cl/2026/12/20/emergencia-agricola-region-metropolitana-los-bronces/'],
col:['BioBío, 21 dic: agricultores (Colliers, SNA y Gobierno)','https://www.biobiochile.cl/noticias/economia/actualidad-economica/2026/12/21/contaminacion-del-rio-mapocho-golpea-a-agricultores-podrian-perder-hasta-us350-millones.shtml'],
t13a:['T13, 21 dic: agricultores','https://www.t13.cl/noticia/nacional/ya-estamos-asumiendo-perdidas-dramatico-relato-agricultores-tras-contaminacion-21-12-2026'],
t13f:['T13, 21 dic: fauna','https://www.t13.cl/noticia/nacional/no-necesario-beba-del-rio-para-exista-riesgo-peligros-enfrenta-fauna-mapocho-21-12-2026'],
dup:['Duplos, 19 dic: fauna y llegada al mar','https://duplos.cl/actualidad/derrame-mapocho-fauna-contaminacion-rio-maipo-desembocadura-mar/295930/2026/12/19/'],
df:['Diario Financiero, 21 dic: litoral','https://www.df.cl/regiones/valparaiso/aguas-de-color-verde-llegan-al-litora-y-encienden-preocupacion-por-los'],
sma3:['El Mostrador, 22 dic: la SMA desmiente a la empresa','https://www.elmostrador.cl/noticias/pais/2026/12/22/sma-desmiente-a-anglo-american-por-derrames-en-los-bronces-y-presenta-tercera-denuncia-a-fiscalia'],
min22:['La Tercera, 22 dic: ministro Mas y los once proyectos','https://www.latercera.com/pulso/noticia/ministro-mas-tras-llegada-de-maximo-ejecutivo-de-anglo-american-hemos-pedido-soluciones-no-explicaciones/'],
cdm:['Meganoticias, 22 dic: demanda del Consejo de Defensa del Estado','https://www.meganoticias.cl/nacional/539219-los-bronces-cde-anglo-american-demanda-rio-mapocho-contaminacion-mega-investiga-22-12-2026.html'],
aar:['T13, 22 dic: Aguas Andinas y un posible racionamiento','https://www.t13.cl/noticia/nacional/aguas-andinas-por-contaminacion-del-rio-mapocho-nadie-puede-asegurar-no-vamos-22-12-2026'],
cho:['T13, 22 dic: la ministra de Salud y el contacto con el río','https://t13.cl/noticia/nacional/ministra-chomali-dice-no-seguro-acercarse-al-rio-mapocho-tras-denuncias-por-rea-22-12-2026'],
chc:['The Clinic, 22 dic: la ministra de Salud en el Senado','https://www.theclinic.cl/2026/12/22/no-sabemos-cuales-son-los-efectos-en-el-largo-plazo-que-esto-puede-producir-ministra-de-salud-advierte-por-la-consecuencias-sanitarias-de-crisis-del-mapocho'],
are:['T13, 22 dic: el vocero y el estado de catástrofe','https://www.t13.cl/noticia/politica/ministro-arenas-no-descarta-declarar-estado-catastrofe-mapocho-10-22-12-2026'],
agu:['Portal Agro Chile, 22 dic: análisis pendientes','https://www.portalagrochile.cl/2026/12/22/agricultores-analisis-del-mapocho-canal-por-canal/'],
inf:['Infobae, 21 dic: declaración de la empresa','https://www.infobae.com/america/agencias/2026/12/21/minera-britanica-asegura-que-detuvo-por-completo-los-vertidos-contaminantes-a-rio-mapocho/']
};
// Hitos: hora, título, texto, fuente, tipo de respaldo, vista de cámara
const HITOS=[
[h('11-25',2,24),'Falla eléctrica en Los Bronces','Se detienen las bombas de la Planta de Cátodos. La solución ácida (pH 2 a 3) rebalsa entre las 3:40 y las 6:50 y llega al estero San Francisco.','sma','Investigado por la SMA','mina','mina:1'],
[h('11-27',22),'Segunda descarga','Por roturas en la planta de neutralización, sale solución tratada hacia el estero. El 1 de diciembre la SMA constata cerca de 150 litros por segundo.','sma','Investigado por la SMA','mina','mina:3'],
[h('12-1',12),'Se detienen 6 de 8 plantas de agua potable','Aguas Andinas corta la captación del Mapocho. Las Condes, Vitacura y Lo Barnechea siguen abastecidas con agua del Maipo e interconexiones.','aa','Informado por Aguas Andinas','plantas','agua:5'],
[h('12-2',12),'La SMA ordena medidas urgentes','La empresa debe reducir las descargas y medir el agua todos los días.','bbc','Publicado en prensa','mina'],
[h('12-3',11,22),'Piscinas al 97% y río fuera de rango','La mina guarda 83.183 m³ de solución; lo normal son 17.310. En Los Almendros hay 15,13 mg/L de manganeso.','bbi','Muestreo publicado','plantas','mina:3'],
[h('12-4',12),'94 veces el límite de riego','El estudio del Gobierno de Santiago mide 18,77 mg/L en El Arrayán y 14,45 en el Parque de la Familia.','em15','Medido por el Gobierno de Santiago','ciudad'],
[h('12-5',12),'El manganeso se dispara','Los Almendros marca 36,35 mg/L de manganeso y 28,37 de cobre, con pH 4,6.','aus','Tabla de laboratorio citada en prensa','plantas'],
[h('12-8',12),'El río se vuelve menos ácido','El pH vuelve a neutro y la conductividad baja a su nivel normal.','mt','Datos preliminares de la DGA','plantas'],
[h('12-11',21),'Otra caída brusca del pH','La estación baja hasta 4,67 y se recupera en la madrugada del 12. Austerra informa que la SMA detectó ese día una tercera descarga.','dga','Datos preliminares de la DGA','plantas'],
[h('12-14',10),'El manganeso vuelve a subir','Hay 16,93 mg/L en el San Francisco y 8,28 en la captación de Aguas Andinas. Se detectan nuevas descargas entre el 13 y el 14.','int','Publicado en prensa','plantas'],
[h('12-16',18),'El río casi vuelve a servir','El manganeso en la bocatoma de San Enrique lleva un día y medio cerca de 1 mg/L. Para volver a captar debe bajar a entre 0,6 y 0,8.','siss','Dicho por la Superintendencia de Servicios Sanitarios','plantas','agua:6'],
[h('12-17',12),'La SMA formula tres cargos','Uno es gravísimo. También pide paralizar la faena.','amo','Publicado en prensa','mina'],
[h('12-19',0,15),'El vertido verde','Falla la bomba que lleva la cal y empieza a salir líquido sin neutralizar. Los diques lo contienen unas dos horas. Tiene pH 3,6: 215 veces más hierro, 32 veces más cobre y 16 veces más arsénico que la solución tratada.','t13c','Hora informada por la empresa; composición, por la SMA','mina','mina:4'],
[h('12-19',7,44),'El verde llega a Los Almendros','En media hora la conductividad sube de 368 a 1.271 µS/cm y el pH cae de 7,26 a 4,58. Luego el río se ve verde en El Arrayán y Providencia.','mt','Datos preliminares de la DGA','plantas'],
[h('12-19',12),'Orden de cerrar el riego','El Gobierno anuncia el cierre de 19 bocatomas. A las 13:16 ya estaba publicado. No encontré la hora exacta en que se cerraron.','emc','Informado por el Gobierno','riego','riego'],
[h('12-19',21),'Emergencia agrícola y alerta sanitaria','Se anuncian durante la noche. Los Bronces queda paralizada por 10 días. El Gobierno estima unas 12 mil hectáreas; la SNA, 35 mil.','agro','Informado por el Gobierno','riego','riego'],
[h('12-20',23,51),'La empresa dice que detuvo las descargas','Anglo American fija el término a las 23:51. Al día siguiente, la Superintendencia del Medio Ambiente encontró que seguía saliendo líquido.','inf','Informado por la empresa','mina','mina:5'],
[h('12-21',7),'Agua verde en la desembocadura','El Maipo amanece verde al llegar al mar. La Armada tomó muestras el 20, y los resultados estaban pendientes.','df','Color observado, sin análisis','mar'],
[h('12-21',9),'La descarga seguía','La Superintendencia del Medio Ambiente fiscaliza en la mañana y encuentra 10 litros por segundo de solución ácida. Dice que la empresa entregó información incorrecta y presenta una tercera denuncia. La hora exacta no está publicada.','sma3','Constatado por la SMA','mina','mina:5'],
[h('12-21',13),'El Gobierno dice que no está contenida','El ministro Mas advierte que puede haber otro derrame si el deshielo supera los 4.500 m³ por hora que la mina puede tratar. Espera el máximo entre el 10 y el 15 de enero.','ter','Informado por el Gobierno','mina','fut'],
[h('12-21',16),'El Gobierno anuncia una fuerza de tarea','El Presidente Kast convoca a mineras, académicos y expertos, y pide al Consejo de Defensa del Estado evaluar acciones judiciales.','bbc','Publicado en prensa','todo'],
[h('12-21',21,44),'Los Almendros vuelve a pH neutro','El pH pasa de 4,34 a medianoche a 7,07, y la conductividad baja de 1.298 a 317 µS/cm. Es una señal de que la descarga se cortó, pero estos sensores no miden metales.','dga','Datos preliminares de la DGA','plantas'],
[h('12-22',14),'El Senado pide plazos al Gobierno','Aprueba por unanimidad 13 peticiones al Presidente, como un informe preliminar del daño en 15 días.','sen2','Publicado en prensa','todo'],
[h('12-23',14),'Sernageomin clausura Los Bronces','La empresa no completó las cuatro exigencias que vencían el 22. La producción queda cerrada hasta que cumpla. La hora es aproximada.','clau','Ordenado por Sernageomin','mina'],
[h('12-24',13),'Autorizan abrir la primera compuerta','Es la del canal Mallarauco. Las otras 18 siguen cerradas. Salud pide no vender lechugas regadas por surcos con agua del Mapocho. La hora es aproximada.','aper','Informado por el Gobierno','riego','riego'],
[h('12-24',17),'El Tribunal Ambiental ordena medidas','La empresa debe asegurar bombas, cal y avisos rápidos, y medir agua, suelos y campos. La hora es aproximada.','trib','Publicado en prensa','mina'],
[h('12-25',21),'Autorizan abrir todas las compuertas','Salud ordena abrir las 18 que seguían cerradas. Dice que el agua es segura para regar. Si hay otro derrame, revisarán la medida. La hora es aproximada.','tod','Informado por el Gobierno','riego','riego'],
[h('12-26',12),'Levantan la restricción a las lechugas','Se pueden vender de nuevo, salvo las de un predio de María Pinto. La hora es aproximada.','lev','Informado por el Gobierno','riego','riego'],
[h('12-26',19),'Extienden la paralización hasta el 15 de enero','La autorizó el Segundo Tribunal Ambiental. Vencía el 28. La hora es aproximada.','t15','Publicado en prensa','mina'],
[h('12-27',7),'El manganeso baja a 0,470 en San Enrique','El Gobierno dice que con ese nivel el agua ya se puede procesar en las plantas.','mn27','Medido por la SISS','plantas'],
[h('12-27',12),'Empieza a vaciarse el tranque','El bombeo parte con 36 litros por segundo. Podría tardar unos 70 días. La hora es aproximada.','b70','Informado por el Gobierno','mina'],
[h('12-27',14),'Sigue una filtración de ácido','La empresa informa 1 litro por segundo de líquido sin tratar hacia el estero San Francisco. Dice que son restos del derrame del 19.','df28','Informado por la empresa','mina'],
[h('12-28',7),'El manganeso baja a 0,391 en San Enrique','Es la primera vez que baja de 0,4 desde los derrames. Sigue sobre el límite de riego, que es 0,2.','mn28','Medido por la SISS','plantas'],
[h('12-28',20),'La SMA cuenta al menos 17 derrames','Ordena sacar en cinco días el líquido que queda en los diques e impermeabilizarlos. La hora es aproximada.','sm17','Resolución de la SMA','mina'],
[h('12-29',7),'El manganeso sube a 0,582 en San Enrique','El deshielo superó un desvío y pasó por donde quedaban restos de ácido, según el ministro Mas.','aa29','Informado por el Gobierno','plantas'],
[h('12-29',17),'El Gobierno dice que la filtración paró','El ministro Mas visitó la mina y no vio filtraciones al estero. La hora es aproximada.','ce29','Informado por el Gobierno','mina'],
[h('12-30',7),'El manganeso baja a 0,485 en San Enrique','Sigue bajo los 0,6 que se piden para tratar el agua, pero sobre el límite de riego.','mg30','Informado por el Gobierno','plantas'],
[h('12-30',12),'Anuncian un fondo de US$100 millones','Es de Anglo American, para agricultores, empresas y personas afectadas. La hora es aproximada.','fo30','Informado por la empresa','riego']
];
// Mediciones de manganeso disuelto o total, mg/L: lugar, [lon,lat], hora, valor, quién, fuente, nota
const MED=[
['Salida de la planta',[-70.324,-33.162],h('12-3',9,22),1371,'Muestreo en la fiscalización de la SMA','sma','Efluente, antes de mezclarse con el estero. Ubicación aproximada. pH 4,995 y cobre 602 mg/L.'],
['San Francisco alto',[-70.3426,-33.215],h('12-3',11),165,'Muestreo publicado por BioBío','bbi','Trampa de piedras del túnel Ortiga. Ubicación aproximada y fecha probable.'],
['San Francisco',[-70.365,-33.335],h('12-14',10),16.93,'Citado por Interferencia','int','Lugar exacto no publicado. Ubicación aproximada.'],
['Los Almendros',[-70.4553,-33.3693],h('12-3',11,22),15.13,'Muestreo publicado por BioBío','bbi','Cobre: 12,71 mg/L.'],
['Los Almendros',[-70.4553,-33.3693],h('12-5',12),36.35,'Tabla de laboratorio acreditado, según Austerra','aus','Cobre 28,37, hierro 40,36 y cadmio 0,06 mg/L. pH 4,6. Hora exacta no publicada.'],
['Captación Aguas Andinas',[-70.495,-33.361],h('12-1',12),7.012,'SMA','sma','Manganeso disuelto. La planta San Enrique trata entre 0,7 y 1,2 mg/L. Ubicación aproximada.'],
['Captación Aguas Andinas',[-70.495,-33.361],h('12-14',10),8.28,'Aguas Andinas','mt','Para volver a captar, el río debe bajar de 0,6 mg/L. Ubicación aproximada.'],
['El Arrayán',[-70.475,-33.3615],h('12-4',12),18.772,'Estudio del Gobierno de Santiago','em15','94 veces el límite de riego. Hora exacta no publicada.'],
['Puente Ñilhue',[-70.432,-33.371],h('12-16',18),0.8,'Anglo American','emol','La empresa informó un promedio de 1,9 entre el 8 y el 16 de diciembre, con un máximo de 2,8. Ubicación aproximada.'],
['Parque de la Familia',[-70.684,-33.4255],h('12-4',12),14.446,'Estudio del Gobierno de Santiago','em15','72 veces el límite de riego. Hora exacta no publicada.'],
['San Enrique',[-70.495,-33.361],h('12-19',13),47.7,'Consejo de Defensa del Estado, en su demanda','cdm','Manganeso disuelto, 238 veces el límite de riego. Es la cifra más alta que encontré en el Mapocho. Hora exacta no publicada. Ubicación aproximada.'],
['Los Almendros',[-70.4553,-33.3693],h('12-20',10,6),32.85,'Centro de Ecología Aplicada, citado por T13','t13c','Manganeso disuelto, 164 veces el límite de riego. La descarga seguía en curso.']
];
// Señal estimada para la primera semana, cuando la DGA aún no publicaba pH ni conductividad: hora, intensidad 0-1, verde 0-1.
const SENAL=[[0,0,0],[h('11-25',3,40),0,0],[h('11-25',4),.9,0],[h('11-25',6,50),.9,0],[h('11-25',12),.2,0],[h('11-27',21),.12,0],[h('11-27',23),.55,0],[h('12-1'),.6,0],[h('12-3'),.7,0]];
// Riego: comuna, centro, % de la superficie comprometida (Colliers)
const RIEGO=[['Pudahuel',[-70.835,-33.44],8],['Maipú',[-70.835,-33.525],10],['Padre Hurtado',[-70.885,-33.555],9],['Peñaflor',[-70.905,-33.60],14],['Talagante',[-70.935,-33.655],18],['El Monte',[-71.015,-33.675],21]];
const VIDA=[
['Santuario Yerba Loca',[-70.325,-33.28],'El río San Francisco es su límite. La SMA advierte un riesgo potencial para la flora y la fauna.','sma'],
['Humedal urbano del Mapocho',[-70.72,-33.424],'Unas 647 hectáreas en 13 comunas, con 83 especies de fauna registradas. No hay estudios publicados del daño.','aus'],
['Humedal del río Maipo',[-71.625,-33.622],'Alimentación y nidos de aves como el pilpilén. No se ha publicado una medición que vincule la descarga con daño a su fauna.','dup'],
['Laguna del Club de Golf Los Leones',[-70.594,-33.408],'Murieron cisnes, patos y peces. La laguna recibía agua del Mapocho hasta el 1 de diciembre. No está confirmada la causa: los análisis se esperan a fines de diciembre. Ubicación aproximada.','gol']];
const AGUA=[
['San Enrique y otras',[-70.503,-33.352],'Aguas Cordillera detuvo 6 de sus 8 plantas. Abastecen Las Condes, Vitacura y Lo Barnechea.','aa',1],
['Las Vizcachas',[-70.525,-33.598],'Toma agua del Maipo, antes de que reciba al Mapocho. El 7 de diciembre, el Maipo aportaba el 60% del suministro y los pozos el 40%.','bbi',0],
['Esval San Juan',[-71.592,-33.662],'Usa agua del Maipo, después de que recibe al Mapocho. Esval informó 0,06 mg/L de manganeso en el agua potable; el límite es 0,1. Ubicación aproximada.','df',0]];
const LUGARES=[['Mina Los Bronces',[-70.29,-33.15],9],['Santiago centro',[-70.65,-33.445],8],['Río Maipo',[-70.62,-33.645],6],['El Mapocho entra al Maipo',[-71.03,-33.715],7],['Océano Pacífico',[-71.665,-33.56],7],['Melipilla',[-71.215,-33.69],4],['Providencia',[-70.61,-33.423],4]];

// Quién informó cada cifra del Mapocho: actor, hora, valor, lugar, vista
const ACT={emp:['Anglo American','#FF6B4A'],aa:['Aguas Andinas','#8EC9F5'],sma:['SMA','#FFB627'],gs:['Gobierno de Santiago','#B9A7F2'],pre:['Muestreos citados en prensa','#FFF4DD']};
const DICE=[['sma',h('12-1',12),7.012,'captación'],['pre',h('12-3',11,22),15.13,'Los Almendros'],['gs',h('12-4',12),18.772,'El Arrayán'],['gs',h('12-4',12),14.446,'Parque de la Familia'],['pre',h('12-5',12),36.35,'Los Almendros'],['aa',h('12-14',10),8.28,'captación'],['emp',h('12-16',18),.8,'Puente Ñilhue']];
const COMPARA=[
['Manganeso a mediados de diciembre',['Anglo American','Máximo de 2,8 mg/L','En Puente Ñilhue, entre el 8 y el 16.','emol'],['Aguas Andinas','8,28 mg/L','En su captación, el día 14.','mt'],'El sensor de la DGA marcó ese día un salto de conductividad, hasta 847 µS/cm a las 8:44, con pH normal.'],
['Cuánto salió el 25 de noviembre',['Anglo American, primero','5.600 m³','Estimación citada en prensa.','bbi'],['Anglo American, ante la SMA','6.500 a 8.500 m³','Dos métodos de cálculo.','sma'],'No hay una medición directa: el rebalse no tenía medidor, según Interferencia.'],
['Cuánto salía el 19 de diciembre',['Anglo American, por mensaje','340 litros por segundo','Lo dijo a las 6:31 del día 19.','t13b'],['Anglo American, en su informe','608 litros por segundo','Promedio estimado.','t13c'],'No hay un medidor en ese punto. T13 cruzó los balances de la empresa y calcula 71,6 millones de litros en 38 horas, 93% sin neutralizar.'],
['Si la descarga terminó',['Anglo American','Sí, el 20 a las 23:51','Declaración del 21 de diciembre.','inf'],['Superintendencia del Medio Ambiente','No, el lunes 21 seguía','Midió 10 litros por segundo en la mañana.','sma3'],'El sensor de la DGA marcó pH 7,07 esa noche. El 22, el ministro Mas dijo que la gran filtración se detuvo y que sale agua neutralizada en mucha menor cantidad.'],
['Si todavía llega ácido al estero',['Anglo American','Sí, el 27 a las 14:00 seguía','Estima 1 litro por segundo. El ministro Mas lo confirmó.','df28'],['Sernageomin','No desde el último derrame','Lo dijo su director el 28 en la mañana. No descarta aportes bajo la tierra.','co28'],'La empresa y el Gobierno hablan de restos del derrame del 19, no de uno nuevo. El 29 en la tarde, el ministro Mas dijo que la filtración paró.'],
['Cuánto riego está expuesto',['Gobierno','12 mil hectáreas','Las que cubren los 19 canales cerrados.','col'],['SNA','35 mil hectáreas','Proyección del gremio agrícola.','col'],'T13 publicó una tercera cifra: 30.600 hectáreas de regantes del Mapocho.']
];

// Hitos urbanos para ubicarse
const URBE=[['Costanera Center',[-70.6064,-33.4172]],['Cerro San Cristóbal',[-70.6344,-33.4253]],['La Moneda',[-70.6537,-33.4429]],['Estadio Nacional',[-70.6106,-33.4644]],['Aeropuerto',[-70.7943,-33.393]]];
// Origen del agua potable por comuna, solo donde hay fuente
const ORIENTE=['Las Condes','Vitacura','Lo Barnechea'];
const MERCEDES=['Maipú','Curacaví','María Pinto'];
const PARES=[['18 y 19 dic',h('12-18',16),h('12-19',16)],['2 y 8 dic',h('12-2',18),h('12-8',12)],['20 y 21 dic',h('12-20',16),h('12-21',21)]];
