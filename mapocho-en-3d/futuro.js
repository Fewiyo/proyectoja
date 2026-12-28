// Proyección hasta el 15 de enero, riesgo por día, acciones, compuertas y grupos de cultivos. Depende de datos.js.
Object.assign(F,{
// filtraciones, 28 en la tarde
f28:['BioBío, 28 dic: siguen las filtraciones','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/28/anglo-american-reconoce-que-continuan-las-filtraciones-de-soluciones-industriales-hacia-el-rio-mapocho.shtml'],
df28:['Diario Financiero, 28 dic: el reporte de Anglo American','https://www.df.cl/empresas/actualidad/anglo-american-reconoce-que-persisten-las-filtraciones-de-acido-al-estero'],
bi28:['BBCL Investiga, 28 dic: el dique que duró 16 horas','https://www.biobiochile.cl/especial/bbcl-investiga/noticias/articulos/2026/12/28/parche-de-anglo-american-duro-menos-de-16-horas-acido-volvio-a-filtrarse-a-afluente-del-mapocho.shtml'],
tc28:['The Clinic, 28 dic: el ministro Mas en la comisión','https://www.theclinic.cl/2026/12/28/alrededor-de-un-litro-por-segundo-ministro-mas-reconoce-que-filtraciones-de-remanentes-contaminantes-continuan-cayendo-al-rio-mapocho'],
co28:['Cooperativa, 28 dic: director de Sernageomin','https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/sernageomin-y-crisis-de-los-bronces-ya-no-llegan-contaminantes-al-mapocho/2026-12-28/092933.html'],
em28:['El Mostrador, 28 dic: la comisión investigadora','https://www.elmostrador.cl/noticias/pais/2026/12/28/los-bronces-gobierno-enfrenta-criticas-en-comision-investigadora-y-confirma-nuevas-filtraciones'],
olca:['Interferencia: recurso contra la reapertura del riego','https://interferencia.cl/articulos/olca-presenta-recurso-de-proteccion-contra-el-minsal-y-la-dga-por-reabrir-las-bocatomas'],
// novedades del 27 y el 28 temprano
b70:['BioBío, 27 dic: empieza a vaciarse el tranque','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/27/crisis-del-mapocho-inicia-bombeo-de-tranque-perez-caldera-y-proceso-podria-tardar-70-dias.shtml'],
mn27:['Nuevo Poder, 27 dic: el manganeso en San Enrique','https://www.nuevopoder.cl/mapocho-baja-la-concentracion-de-manganeso-y-cae-el-riesgo-de-racionamiento-de-agua/'],
din27:['El Dínamo, 27 dic: balance del Gobierno','https://www.eldinamo.cl/pais/2026/12/27/los-bronces-gobierno-afirma-que-agua-continua-siendo-segura-y-que-no-hay-nuevas-descargas/'],
cl28:['El Mostrador, 28 dic: riego, protestas y paralización','https://www.elmostrador.cl/noticias/pais/2026/12/28/clicam-los-bronces-seguira-paralizada-y-ministro-mas-baja-el-tono-de-la-disputa-con-boric/'],
com28:['Cámara de Diputadas y Diputados: la comisión investigadora','https://www.camara.cl/cms/2026/12/24/los-bronces-se-constituyo-comision-investigadora-y-definio-primeros-invitados/'],
mar27:['El Mostrador, 27 dic: protesta por el Mapocho','https://www.elmostrador.cl/noticias/pais/2026/12/27/manifestantes-exigen-el-cierre-de-los-bronces-en-nueva-jornada-de-protestas-por-el-mapocho/'],
// novedades del 26 en la noche y el 27
t15:['El Mostrador, 26 dic: el tribunal extiende la paralización','https://www.elmostrador.cl/noticias/pais/2026/12/26/los-bronces-tribunal-ambiental-autoriza-extender-paralizacion-hasta-el-15-de-enero/'],
bom:['Redimin: comienzan las pruebas para vaciar el tranque','https://www.redimin.cl/los-bronces-comienzan-las-pruebas-de-bombeo-de-soluciones-acidas-en-perez-caldera'],
sna26:['Radio U. de Chile, 26 dic: la SNA y las pérdidas','https://radio.uchile.cl/2026/12/26/sna-alerta-por-perdidas-agricolas-pese-a-reapertura-de-bocatomas-del-mapocho/'],
// novedades del 26 en la tarde
lev:['BioBío, 26 dic: levantan la restricción a las lechugas','https://www.biobiochile.cl/noticias/nacional/chile/2026/12/26/emergencia-por-los-bronces-ministro-mas-confirma-que-se-levanta-prohibicion-de-venta-de-lechugas.shtml'],
levm:['El Mostrador, 26 dic: lechugas, manganeso y la mina','https://www.elmostrador.cl/noticias/pais/2026/12/26/mapocho-gobierno-levanta-restriccion-a-lechugas-y-advierte-que-los-bronces-esta-lejos-de-reabrir/'],
pmd:['Pauta, 26 dic: puesto de mando y obras en la mina','https://www.pauta.cl/actualidad/2026/12/26/puesto-de-mando-y-nuevas-medidas-en-los-bronces-ministro-mas-informa-avances-tras-fiscalizacion-a-la-faena.html'],
red87:['Redimin, 26 dic: el tranque está al 87%','https://www.redimin.cl/los-bronces-preparan-extraccion-de-soluciones-acidas-del-tranque-perez-caldera-ocupado-al-87'],
sma30:['CNN Chile: piden 30 días más de paralización','https://www.cnnchile.com/pais/rio-mapocho-sma-solicita-extender-cierre-los-bronces-30-dias-advierte-que-incumplir-seria-delito/'],
// novedades del 25 y el 26 temprano
tod:['BioBío, 25 dic: autorizan abrir todas las compuertas','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/25/mas-y-responsabilidad-de-anglo-american-vamos-a-exigirle-reparacion-hasta-las-ultimas-consecuencias.shtml'],
todt:['T13, 25 dic: la reapertura de las compuertas','https://www.t13.cl/noticia/nacional/anuncian-reaperturas-todas-las-bocatomas-del-rio-mapocho-25-12-2026'],
rp26:['Radio Paulina, 26 dic: compuertas y lechugas','https://radiopaulina.cl/2026/12/26/gobierno-reabre-bocatomas-rio-mapocho-los-bronces'],
prue:['Nuevo Poder, 25 dic: obras y pruebas en el tranque','https://www.nuevopoder.cl/los-bronces-gobierno-anuncia-pruebas-de-extraccion-de-aguas-de-tranque-perez-caldera/'],
ext:['El Dínamo, 25 dic: pedirán 30 días más de paralización','https://www.eldinamo.cl/pais/2026/12/25/ministro-mas-advierte-que-anglo-american-va-a-pagar-lo-que-hizo-y-gobierno-buscara-extender-paralizacion-de-los-bronces/'],
mn25:['Portal Innova, 25 dic: el reporte del Gobierno','https://portalinnova.cl/manganeso-mapocho-baja-reporte-25-diciembre/'],
fas:['Portal Agro Chile, 25 dic: productores de lechuga y pérdidas','https://www.portalagrochile.cl/2026/12/25/bocatoma-canal-mallarauco-reabre-lechugas/'],
qce:['Diario El Centro, 26 dic: querella del Gobierno','https://www.diarioelcentro.cl/2026/12/26/gobierno-presenta-querella-contra-anglo-american-por-los-bronces/'],
dgam:['T13, 25 dic: la DGA y los estudios del río Maipo','https://www.t13.cl/noticia/nacional/dga-responde-estudios-por-contaminacion-del-rio-maipo-advierte-diferencias-hast-25-12-2026'],
// novedades del 24 y el 25 temprano
aper:['BioBío, 24 dic: se abre la primera compuerta','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/24/ministro-mas-anuncia-apertura-gradual-de-bocatomas-de-riego-del-mapocho-tras-crisis-en-los-bronces.shtml'],
lecm:['Ministerio de Salud, 24 dic: lechugas y canal Mallarauco','https://www.minsal.cl/minsal-prohibe-venta-de-lechugas-regadas-con-agua-del-rio-mapocho-como-medida-preventiva-y-autoriza-la-apertura-de-la-bocatoma-mallarauco/'],
lect:['T13, 24 dic: la ministra de Salud y las lechugas','https://www.t13.cl/noticia/nacional/ministra-salud-pide-no-comercializar-lechugas-regadas-surcos-rio-mapocho-24-12-2026'],
orr:['BioBío, 24 dic: el gobernador Orrego y tres canales','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/24/las-hortalizas-estan-en-las-ultimas-orrego-por-agua-en-canales-de-riego-tras-crisis-del-rio-mapocho.shtml'],
mas24:['T13, 24 dic: el ministro Mas en la mina','https://www.t13.cl/noticia/nacional/mas-afirma-no-hay-ninguna-descarga-rio-bronces-no-operara-hasta-cumpla-24-12-2026'],
bbm:['BioBío, 24 dic: lo que falta en la mina y el agua potable','https://www.biobiochile.cl/noticias/nacional/chile/2026/12/24/los-bronces-no-operara-hasta-cumplir-todas-las-exigencias-de-sernageomin-afirma-ministro-daniel-mas.shtml'],
trib:['Radio Paulina, 25 dic: lo que ordenó el Tribunal Ambiental','https://radiopaulina.cl/2026/12/25/los-bronces-tribunal-ambiental-medidas-anglo-american-plan'],
trid:['Duplos, 25 dic: los plazos del Tribunal Ambiental','https://duplos.cl/actualidad/tribunal-ambiental-anglo-american-mapocho-catastro-cultivos-cautelares-plazos-los-bronces/297720/2026/12/25/'],
lse:['24 Horas, 24 dic: querella del Gobierno','https://www.24horas.cl/actualidad/nacional/gobierno-querella-anglo-american-ley-seguridad-estado'],
onu:['Infobae, 24 dic: Chile pide ayuda técnica a la ONU','https://www.infobae.com/america/medio-ambiente/2026/12/24/chile-pidio-ayuda-tecnica-a-la-onu-por-la-contaminacion-acida-del-rio-que-cruza-santiago/'],
// novedades del 23 y el 24 temprano
clau:['BioBío, 23 dic: los detalles de la clausura','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/23/riesgo-persiste-en-tranque-perez-caldera-los-detalles-de-la-clausura-de-operacion-en-los-bronces.shtml'],
exi:['Pura Noticia, 23 dic: lo que falta por cumplir','https://puranoticia.pnt.cl/nacional/sernageomin-ordena-clausura-temporal-de-los-bronces-tras-incumplimiento-de'],
cpm:['Chile País Minero, 24 dic: 15 días hábiles sin producir','https://chilepaisminero.com/los-bronces-seguira-sin-producir-cobre-por-15-dias-habiles/'],
df23:['Diario Financiero, 23 dic: riego, manganeso y paralización','https://www.df.cl/empresas/medio-ambiente/mas-senala-que-anglo-mostro-disposicion-a-reparar-a-agricultores-en-un'],
lt23:['La Tercera, 23 dic: ministro Mas, riego y reparación','https://www.latercera.com/pulso/noticia/mas-le-dijo-al-ceo-de-anglo-american-que-se-perdio-la-confianza-en-la-compania-y-habla-de-un-primer-acuerdo-de-reparacion-para-los-agricultores/'],
coo:['Cooperativa, 23 dic: la declaración en la Fiscalía','https://www.cooperativa.cl/noticias/pais/judicial/casos-emblematicos/derrame-ceo-de-anglo-american-declaro-como-imputado-y-fiscalia-descarto/2026-12-23/153942.html'],
com60:['Radio Paulina, 24 dic: comisión investigadora','https://radiopaulina.cl/2026/12/24/los-bronces-comision-investigara-gobierno-derrames-mapocho'],
rep:['Gobierno de Chile: Reporte Mapocho','https://www.gob.cl/reportemapocho/'],
covid:['Cooperativa, 23 dic: el reporte en línea del Gobierno','https://www.cooperativa.cl/noticias/pais/medioambiente/contaminacion/estilo-covid-el-monitoreo-del-mapocho-en-linea-del-gobierno/2026-12-23/135647.html'],
tre:['BioBío, 23 dic: la recuperación, según el Consejo de Defensa del Estado','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/23/cde-advierte-que-rio-mapocho-tardara-30-anos-en-retomar-normalidad-tras-crisis-en-los-bronces.shtml'],
puc:['T13, 23 dic: medición de la Universidad Católica','https://www.t13.cl/noticia/nacional/los-metales-encontraron-medicion-agua-del-rio-mapocho-23-12-2026'],
colm:['El Dínamo, 23 dic: Colegio Médico','https://www.eldinamo.cl/pais/2026/12/23/ante-dudas-sobre-calidad-del-agua-con-la-que-se-riegan-colegio-medico-llamo-a-consumir-verduras-congeladas/'],
masv:['CNN Chile, 23 dic: el ministro Mas y las hortalizas','https://www.cnnchile.com/pais/ministro-mas-hortalizas-seguras-consumo-contaminacion-mapocho/'],
pau:['Pauta, 23 dic: la SNA','https://www.pauta.cl/actualidad/2026/12/23/sna-advierte-un-terremoto-silencioso-para-mas-de-5-mil-agricultores-por-crisis-del-mapocho.html'],
// novedades del 22 en la tarde y el 23 temprano
bo23:['La Tercera, 22 dic en la noche: el ministro Campos y las bocatomas','https://www.latercera.com/nacional/noticia/los-bronces-ministro-campos-espera-que-este-miercoles-se-reabran-las-19-bocatomas-del-rio-mapocho/'],
rg22:['T13, 22 dic: cultivos regados con agua contaminada','https://t13.cl/noticia/nacional/campos-confirma-cultivos-fueron-regados-agua-contaminada-mapocho-22-12-2026'],
mn22:['Diario Estrategia, 22 dic: el ministro Mas y el manganeso','https://www.diarioestrategia.cl/texto-diario/mostrar/6142792/declaraciones-ministro-mineria-daniel'],
df22:['Diario Financiero, 22 dic: visita del ministro Mas a la mina','https://www.df.cl/empresas/medio-ambiente/ministro-mas-tras-nueva-visita-a-los-bronces-la-emergencia-todavia-no-se'],
gar:['T13, 22 dic: el Gobierno no puede garantizar que no haya más descargas','https://www.t13.cl/noticia/nacional/gobierno-reconoce-no-puede-garantizar-minera-evite-nuevas-descargas-mapocho-22-12-2026'],
reu:['BioBío, 23 dic: la reunión del ministro Mas con el jefe de Anglo American','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/23/hectareas-danadas-confianzas-y-compensaciones-marcan-reunion-entre-mas-y-ceo-global-de-anglo-american.shtml'],
imp:['T13, 22 dic: la Fiscalía cita al jefe de Anglo American','https://www.t13.cl/noticia/nacional/fiscalia-oriente-cita-declarar-como-imputado-ceo-anglo-american-por-emergencia-22-12-2026'],
sen2:['G5 Noticias, 22 dic: lo que aprobó el Senado','https://g5noticias.cl/2026/12/22/senado-exige-responsabilidades-a-angloamerican-y-garantias-para-la-salud-de-la-poblacion-mesa-impulsa-proyecto-para-enfrentar-emergencia-ambiental-de-los-bronces/'],
que:['CNN Chile, 22 dic: querella contra dos gerentes','https://cnnchile.com/pais/cde-se-querella-contra-dos-gerentes-de-los-bronces-y-demanda-a-anglo-american-por-dano-ambiental'],
tra:['Radio Paulina, 23 dic: permisos y tranque Pérez Caldera','https://radiopaulina.cl/2026/12/23/los-bronces-gobierno-fiscalia-posibles-delitos-tranque-perez-caldera'],
du23:['Duplos, 23 dic: Salud y la reapertura del riego','https://duplos.cl/actualidad/crisis-mapocho-tres-sumarios-sanitarios-minsal-bocatomas-riego/297082/2026/12/23/'],
ucw:['Radio U. de Chile, 23 dic: el jefe de Anglo American declara','https://radio.uchile.cl/2026/12/23/ceo-de-anglo-american-declara-como-imputado-ante-la-fiscalia-oriente/'],
ren:['El Mostrador, 23 dic: la Cámara y la ministra de Medio Ambiente','https://www.elmostrador.cl/noticias/pais/2026/12/23/camara-pide-a-kast-la-renuncia-de-la-ministra-francisca-toledo-por-crisis-de-los-bronces/'],
cat:['El Dínamo, 23 dic: la ministra de Salud y el estado de catástrofe','https://www.eldinamo.cl/politica/2026/12/23/no-se-ha-considerado-necesario-may-chomali-tras-solicitud-de-manalich-de-declarar-estado-de-catastrofe'],
ach:['BioBío, 23 dic: plan de contingencia de los alcaldes','https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/23/alcaldes-de-comunas-afectadas-por-contaminacion-del-mapocho-definiran-plan-de-contingencia-conjunto.shtml'],
gol:['El Mostrador, 22 dic: animales muertos en una laguna','https://www.elmostrador.cl/noticias/pais/2026/12/22/club-de-golf-los-leones-investiga-mortandad-de-animales-en-laguna-abastecida-por-el-mapocho/'],
// cuidado de la salud
sis24:['El Mostrador, 22 dic: análisis del agua potable (nota pagada por Aguas Andinas)','https://www.elmostrador.cl/noticias/pais/2026/12/22/a-dias-de-navidad-aguas-andinas-no-preve-cortes-inminentes-en-sector-oriente-de-santiago/'],
uchg:['El Ciudadano, 24 dic: guía de la Universidad de Chile','https://www.elciudadano.com/actualidad/se-puede-tomar-agua-de-la-llave-y-consumir-hortalizas-la-guia-de-la-u-de-chile-tras-el-derrame-de-quimicos-en-el-mapocho/12/24/'],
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
gefs:['NOAA: modelo GEFS, 31 pronósticos del 27 de diciembre, 21 h','https://registry.opendata.aws/noaa-gefs/'],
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
// Modelo GEFS, corrida del 26-dic 00Z (del 22 al 25, de corridas anteriores). Por día: máxima en el valle de riego (percentil 10, mediana, percentil 90), mínima, máxima sobre la mina, litros de agua por m2 que piden los cultivos (Hargreaves)
const PRON=[[27,28,29,14,14,6],[22,23,24,10,11,5.2],[26,27,28,9,13,6.3],[23,23,24,9,11,5.3],[30,31,31,10,17,7.3],[31,32,32,14,18,7.1],[30,31,31,13,17,7],[28,30,30,15,17,6.4],[32,33,34,15,19,7.4],[32,33,34,16,20,7.3],[31,32,33,16,19,7],[30,31,32,15,19,6.7],[30,31,32,14,19,6.8],[30,31,33,15,19,6.8],[29,31,33,14,19,6.9],[29,31,33,13,19,7],[29,31,33,13,19,6.9],[29,30,33,13,18,6.7],[29,31,32,13,18,6.8],[28,30,32,13,18,6.8],[28,30,33,13,18,6.7],
// desde el 12 de enero: corrida larga del 27-dic 00Z (llega a 35 días)
[28,31,33,13,18,6.8],[27,31,34,13,18,6.8],[27,31,33,14,18,6.9],[27,31,34,13,18,6.7]];
// cierre del riego: anunciado el 19 antes de las 13:16, sin hora exacta publicada; se cuenta desde el mediodía
const CIE=h('12-19',12),ABM=h('12-24',13),ABR=h('12-25',21),TB=h('12-26',15);
// Un texto por día, del 22 de diciembre al 15 de enero
const PROY=[
['Venció el plazo para reparar las bombas','Sernageomin exigía cuatro bombas reparadas, respaldo eléctrico y no sumar más líquido al tranque Pérez Caldera. En el campo iban unos tres días sin riego, y una hortaliza aguanta de 2 a 4.',['ser','sna']],
['Clausuran la mina','Sernageomin cierra Los Bronces porque la empresa no completó a tiempo las cuatro exigencias que vencían el 22. En el campo se cumplen unos 4 días sin riego, el máximo que la SNA da para las hortalizas.',['clau','sna']],
['Autorizan abrir la primera compuerta','Es la del canal Mallarauco. En las otras 18 van unos 5 días sin riego. Salud pide no vender lechugas regadas por surcos con agua del Mapocho.',['aper','lecm']],
['Autorizan abrir todas las compuertas','En la noche, Salud da la orden para las 18 que seguían cerradas. Ahí iban unos 6 días sin riego, lo que aguanta el choclo según la SNA.',['tod','sna']],
['Llega el calor','La máxima sube unos 8 grados en un día en el valle, y 6 sobre la mina. Es más deshielo arriba y más sed abajo. Levantan la restricción a las lechugas, y en la mina prueban las bombas para sacar líquido del tranque.',['gefs','lev','pmd']],
['Sigue el calor','Unos 32 grados en el valle y 18 sobre la mina. Empieza el bombeo para vaciar el tranque.',['gefs','b70']],
['El calor pone a prueba a la mina','Con el calor entra más agua a la mina: la planta puede tratar unos 4.500 m³ por hora. Este día vencía la paralización, pero el Tribunal Ambiental la extendió hasta el 15 de enero.',['ter','t15']],
['Un martes de cuidado','El ministro Mas lo considera un día especialmente crítico por el deshielo. La máxima rondaría los 30 grados en el valle y 17 sobre la mina.',['b70','gefs']],
['Vuelve a subir el calor','La máxima llegaría a unos 33 grados en el valle y 19 sobre la mina.',['gefs']],
['La fecha en que el tranque llegaría al borde','Sernageomin había calculado que llegaría al borde este día si nada cambiaba. El 23 de diciembre se dejó de echarle líquido. El 26 estaba al 87%. Habría unos 33 grados en el valle y 20 sobre la mina.',['des','exi','red87','gefs']],
['El calor no afloja','El valle ronda los 32 grados y la mina, los 19.',['gefs']],
['Los cultivos siguen con sed','Con unos 31 grados piden cerca de 6,7 litros de agua por m² al día. El 25 de diciembre pedían 5,3.',['gefs']],
['Podrían llegar los análisis','Talagante estimó unos 15 días para sus resultados. Si se cumple, aparecen a comienzos de enero.',['rad']],
['Sigue el calor sobre la mina','Unos 19 grados de máxima. El deshielo no para, y la planta tiene que tratar esa agua aunque la mina esté detenida.',['gefs','ter']],
['Se mantiene el calor','La máxima del valle podría ir de 29 a 33 grados. En la mina rondaría los 19.',['gefs']],
['Sin alivio en el valle','El valle ronda los 31 grados y la mina, los 19. No aparece un cambio de tiempo claro.',['gefs']],
['Días parecidos','El valle ronda los 31 grados y la mina, los 19.',['gefs']],
['Se acerca el máximo del deshielo','El Gobierno lo espera entre el 10 y el 15 de enero. Sirve mirar si la planta y las bombas están funcionando.',['ter']],
['Mañana empieza el máximo del deshielo','El valle ronda los 31 grados y la mina, los 18. A tantos días, el pronóstico no permite distinguir bien un día de otro.',['gefs','ter']],
['Empieza el máximo del deshielo','El Gobierno lo espera entre hoy y el 15. Si entra más agua de la que la planta puede tratar, unos 4.500 m³ por hora, advierte que puede haber otra descarga.',['ter','mas']],
['Calor en el valle y en la mina','Unos 30 grados abajo y 18 arriba, en pleno período de máximo deshielo.',['gefs','ter']],
['Sigue el período de más deshielo','La máxima del valle podría ir de 28 a 33 grados. Desde este día uso un cálculo más largo de la NOAA, hecho un día antes y menos seguro.',['gefs']],
['Calor parejo en la mina','Lo más probable es que ronde los 18 grados. En uno de cada diez cálculos llega a 21.',['gefs']],
['Sin un cambio claro','El valle ronda los 31 grados y la mina, los 18. Sigue el período de máximo deshielo.',['gefs','ter']],
['Vence la paralización','Es la que autorizó el Tribunal Ambiental. La clausura de Sernageomin va aparte. El Gobierno espera que el deshielo siga hasta fines de enero.',['t15','clau','ter']]];
// Riesgo de otra descarga: criterio propio. Un punto por calor sobre la mina (17° o más) y por el máximo del deshielo (10 a 15 ene).
const RSG=PRON.map((p,i)=>[p[4]>=17&&`Calor sobre la mina: ${p[4]}°`,i>=19&&'Máximo del deshielo'].filter(Boolean));
const NR=['menor','medio','mayor'],nr=i=>Math.min(2,RSG[i].length);
// Quién hace qué. Estados: 0 en curso, 1 por verificar, 2 anunciado, 3 pedido, 4 recomendado
const EA=[['En curso','#8EC9F5'],['Por verificar','#FFB627'],['Anunciado','#FFE08A'],['Pedido','#B9A7F2'],['Recomendado','#7BD8B0']];
const MI=[-70.29,-33.15],CTR=[-70.65,-33.44],LC=[-70.6,-33.415],TAL=[-70.93,-33.66];
const ACCI={
em:['Minera','#FF6B4A',MI,'Reconoce que sigue una filtración. La mina está clausurada: no completó lo exigido.',[
 [1,'Detener la descarga','Sigue una filtración','20 al 27 dic','La empresa dijo que paró el 20 a las 23:51. La Superintendencia del Medio Ambiente midió 10 litros por segundo el 21 en la mañana. El 24, el ministro Mas dijo que no hay ninguna descarga al río. Pero la empresa informó que el 27 a las 14:00 seguía una filtración de 1 litro por segundo de líquido ácido sin tratar al estero San Francisco. Dice que son restos del derrame del 19, y el Gobierno tampoco lo considera un nuevo derrame. La Superintendencia prepara nuevas medidas, según Diario Financiero. El Gobierno no descarta nuevas descargas hasta el 29 de enero, por el deshielo.',['inf','sma3','mas24','f28','df28','gar'],MI],
 [1,'Reparar bombas y tener respaldo eléctrico','Bombas y respaldo','Venció el 22 dic','Cumplió una parte: dejó de echar líquido al tranque Pérez Caldera. Falta sacar el que se acumuló, reparar cuatro bombas con respaldo eléctrico, sumar una segunda línea para los drenajes y arreglar filtraciones en la planta. Por eso Sernageomin clausuró la mina. El 27 empezó el bombeo para vaciar el tranque: partió con 36 litros por segundo. El ministro Mas calcula unos 70 días a la velocidad de diseño, y quiere acortarlo con otro equipo. Sobre las obras listas hay dos cifras: 8 de 17, según Nuevo Poder, y 6 de 17, según Pauta.',['clau','exi','b70','prue','pmd'],[-70.31,-33.19]],
 [2,'Obras de contención y asesores externos','Obras de contención','20 dic','Es el plan que presentó la empresa. La nota que revisé no trae plazos ni montos.',['plan'],[-70.33,-33.23]],
 [0,'Responder ante el Gobierno y la Fiscalía','Jefe mundial en Chile','22 y 23 dic','Duncan Wanblad, director mundial de la empresa, pidió disculpas y se reunió con el ministro Mas, que habla de un compromiso para reparar pronto a los agricultores. El 23 declaró más de cuatro horas como imputado en la Fiscalía Oriente. Eso significa que lo investigan, no que sea culpable. La Fiscalía no pidió medidas cautelares contra él por ahora.',['lt23','coo'],LC]]],
go:['Gobierno y justicia','#8EC9F5',CTR,'La mina seguirá parada al menos hasta el 15 de enero. Las 19 compuertas de riego reabrieron.',[
 [0,'Cerrar la mina','Mina clausurada','Desde el 23 dic','Sernageomin clausuró la producción hasta que la empresa cumpla lo que falta. La empresa informó 15 días hábiles desde el 24, y el plazo puede cambiar. Se permiten los trabajos para manejar el agua y la emergencia. Va aparte de la paralización que autorizó el Tribunal Ambiental. Esa vencía el 28, y el tribunal la extendió hasta el 15 de enero. El ministro Mas dice que la mina está lejos de reabrir.',['clau','cpm','t15','levm'],MI],
 [0,'Abrir las compuertas de riego','Vuelve el riego','Desde el 24 dic','Las 19 se cerraron el 19 de diciembre. El 24 autorizaron la del canal Mallarauco y el 25 en la noche, todas las demás. La ministra de Salud dice que el agua es segura para regar y que se mide dos veces al día en cada una. No encontré publicadas esas cifras. Si hay otro derrame, el Gobierno revisará la medida. El 27, la ministra reconoció que el cobre del agua de riego supera la norma desde hace años, y propuso revisar esa norma.',['tod','todt','cl28'],[-70.86,-33.56]],
 [2,'Levantar la restricción a las lechugas','Lechugas','El 26 dic','Desde el 24, Salud pedía no vender las que se riegan por surcos con agua del Mapocho. El 26 levantó la medida, salvo en un predio de María Pinto. Ahí salió una lechuga con más cobre de lo esperado, y no se sabe si vino del derrame. Falta una segunda muestra. Ese cultivo se eliminará y habrá compensación.',['lecm','lev','levm'],[-70.95,-33.62]],
 [0,'Ordenar medidas a la empresa','Orden del tribunal','24 dic','El Segundo Tribunal Ambiental acogió una parte de lo que pidió el Consejo de Defensa del Estado y sumó medidas propias. La empresa debe tener respaldo eléctrico para sus bombas y cal para 72 horas, avisar en 30 minutos si hay una emergencia, marcar en un mapa las zonas afectadas y medir agua, suelos y campos regados. Tiene 10 días hábiles para presentar su plan. El tribunal todavía no decide si hubo daño ambiental.',['trib','trid'],CTR],
 [0,'Demandar por daño ambiental','Demanda del Estado','21 dic','El Consejo de Defensa del Estado demandó a la empresa. Pide reparar el agua, el cauce, los sedimentos y la vegetación, y compensar lo que no tenga arreglo. Uno de sus abogados dice que el río tardaría al menos 30 años en volver a la normalidad, según cálculos propios que no están publicados.',['cdm','tre'],[-70.72,-33.36]],
 [0,'Investigar a la empresa','Investigaciones','Desde diciembre','La Superintendencia del Medio Ambiente formuló tres cargos y presentó una tercera denuncia por información incorrecta, y la Fiscalía lleva una causa penal. El Consejo de Defensa del Estado se querelló contra dos gerentes. El Gobierno presentó otra querella y anunció que usa la Ley de Seguridad del Estado. Antes envió antecedentes porque, según el ministro Mas, ni el tranque ni las descargas tenían los permisos que corresponden. En la Cámara, una comisión tiene 60 días para revisar lo que hizo el Gobierno y el 28 recibió a los ministros. Ahí el ministro Mas confirmó la filtración. La Cámara aprobó también pedirle al Presidente la renuncia de la ministra del Medio Ambiente. Ese pedido no es obligatorio.',['sma3','em20','que','lse','qce','tra','com60','em28','ren'],LC],
 [3,'Pedir plazos al Gobierno','Pedido del Senado','22 dic','El Senado aprobó por unanimidad 13 peticiones al Presidente. Entre ellas, un informe preliminar del daño en 15 días, publicar los monitoreos y verificar lo que ordenó Sernageomin.',['sen2'],LC],
 [0,'Vigilar el río','Monitoreo del río','Desde el 21 dic','El Ministerio del Medio Ambiente anunció tres meses de mediciones hasta la unión con el Maipo. El Gobierno publica un reporte en línea. El 27 a las 7:00 había 0,470 mg/L de manganeso en San Enrique, contra 47,7 el día 19. El 24, el ministerio pidió ayuda técnica a la ONU.',['mma','rep','mn27','onu'],[-70.8,-33.5]]]],
co:['Comunas y agua potable','#7BD8B0',TAL,'Los alcaldes piden que la mina siga parada. El agua de la llave cambió de fuente.',[
 [3,'Mantener la mina parada','41 alcaldes','21 dic','41 alcaldes y alcaldesas lo piden hasta que se demuestre que no habrá otro episodio. También piden revisar los permisos.',['a41'],CTR],
 [3,'Llevar el caso a la justicia','Recurso de Talagante','Diciembre','El alcalde de Talagante presentó un recurso de protección para frenar las descargas y tener inspecciones independientes.',['em20'],TAL],
 [2,'Acciones legales en conjunto','Querellas','21 dic','Tras reunirse con el ministro Mas, los alcaldes anunciaron querellas. El de Talagante contó que el Gobierno ve probable que haya nuevos derrames por el deshielo y el calor. El 23 se juntan para definir un plan de contingencia común.',['alc','ach'],[-70.72,-33.5]],
 [0,'Cambiar la fuente del agua potable','Agua de otra fuente','Desde el 1 dic','Aguas Andinas lleva agua del Maipo y de pozos a Las Condes, Vitacura y Lo Barnechea. Dice que hoy puede entregar 4,16 m³ por segundo y que se consumen unos 3, pero que con una ola de calor no puede asegurar que no habrá racionamiento. El 24 la oferta subió a 4,25, y el 27 el ministro Mas dijo que el riesgo de racionamiento bajó mucho. Ese día, el Gobierno informó que el manganeso ya permite procesar el agua del Mapocho. No encontré que las plantas hayan vuelto a tomarla.',['cnn','aar','bbm','din27'],[-70.53,-33.385]]]],
po:['Población','#F59CC8',LC,'Hay protestas. A los agricultores les autorizaron volver a regar.',[
 [3,'Parar la mina sin plazo y reparar el río','Protesta','21 dic','Lo pidió la organización No + Zonas de Sacrificio al convocar a una protesta frente a la empresa. También hubo caceroleos. El domingo 27 hubo otra marcha en Santiago para pedir el cierre de la mina, y hay otra convocada para el 28 a las 18:00.',['ruc','mar27','cl28'],LC],
 [0,'Que vuelva el riego y se paguen las pérdidas','Agricultores','Diciembre','El riego volvió, pero la Sociedad Nacional de Agricultura dice que para algunos llegó demasiado tarde. Todavía no se sabe cuánto se perdió. Para calcular las pérdidas, el Ministerio de Agricultura usa una ficha y le enviará los datos a la empresa.',['npo','sna26','fas'],[-70.9,-33.6]],
 [4,'Lo que puedes hacer tú','Evitar el contacto','Vigente','No acercarse al río, no tocar el agua de los canales, no dejar que las mascotas la tomen y lavar bien frutas y verduras.',['cho','sal'],[-70.74,-33.41]]]]};
// Posibilidades: nombre, etiqueta corta, quién, qué lograría, qué falta, fuentes, lugar
const POSI=[
['Bombas de respaldo y electricidad propia','Bombas de respaldo','Lo ordenaron Sernageomin y el Tribunal Ambiental','Que un corte de luz no vuelva a detener las bombas, como el 25 de noviembre.','Que la empresa termine. El plazo de Sernageomin venció el 22 de diciembre y no lo completó.',['clau','trib'],MI],
['Dejar de llenar el tranque y bajar su nivel','Bajar el tranque','Lo ordenó Sernageomin','Alejar el agua del borde. El 14 de diciembre estaba a un metro.','Sacar lo que ya se acumuló. El 23 dejaron de echarle líquido, y el 26 estaba al 87% de su capacidad. El 27 empezó el bombeo. A la velocidad de diseño tardaría unos 70 días.',['bbt','red87','b70'],[-70.33,-33.23]],
['Reserva de cal para 72 horas','Reserva de cal','La ordenó el Tribunal Ambiental el 24 de diciembre','Que la planta siga neutralizando si falla el suministro, como pasó el 19 de diciembre.','Que la empresa cumpla. Tiene 10 días hábiles para presentar su plan.',['trib','dfc'],[-70.31,-33.19]],
['Alerta temprana en el río','Alerta temprana','La ordenó el Tribunal Ambiental el 24 de diciembre','Avisar de inmediato para cerrar tomas de agua y compuertas a tiempo.','Que funcione. La empresa tiene 5 días hábiles para medir de forma continua en el San Francisco, y debe avisar en 30 minutos.',['trib','trid'],[-70.45,-33.37]],
['Mantener la mina parada más tiempo','Extender la paralización','Lo piden 41 alcaldes. El Tribunal Ambiental ya la extendió hasta el 15 de enero, y Sernageomin la clausuró el 23 de diciembre','No sumar los líquidos de la producción mientras se arreglan los equipos. No detiene el deshielo.','Otra autorización del tribunal, si se quiere seguir después del 15. La clausura depende de que la empresa cumpla lo que falta.',['a41','t15','clau'],CTR],
['Declarar estado de catástrofe','Estado de catástrofe','Lo propone el exministro de Salud Jaime Mañalich; el Gobierno no lo descarta','Un solo mando para toda la emergencia y supervisión del Estado sobre las aguas de la mina.','Una decisión del Gobierno. La ministra de Salud dice que por ahora no lo han considerado necesario.',['are','cat'],[-70.66,-33.43]],
['Compensar a los agricultores','Compensaciones','Lo piden los alcaldes; el ministro de Agricultura dice que la empresa debe responder si hay daño','Cubrir lo que se pierda por falta de riego.','Demostrar el daño y definir cómo se paga. El Ministerio de Agricultura está registrando las pérdidas. No hay montos ni fechas.',['a41','cam','fas'],[-70.9,-33.6]]];
// Grupos de cultivos según cuánto los afecta quedarse sin riego y recibir metales
const GRU=[['Más afectadas','Aguantan de 2 a 4 días sin riego. Además tienen la raíz corta, juntan metales en la hoja o son muy sensibles al manganeso.'],['Afectadas','También son hortalizas de 2 a 4 días, pero se come la raíz, el bulbo o el fruto, y las señales sobre metales son menos claras.'],['Aguantan más','El choclo resiste unos 6 días sin riego y los frutales, 7 u 8. Con el calor del 26 pueden durar menos.']];
const CG={lechuga:0,acelga:0,apio:0,poroto:0,frutilla:0,papa:1,betarraga:1,zanahoria:1,tomate:1,cebolla:1,choclo:2,uva:2,limon:2,nectarin:2,nogal:2};
const AGU_=k=>k==='choclo'?[6,6]:CG[k]===2?[7,8]:[2,4];
// estado del margen de riego a la hora x: 0 con margen, 1 al límite, 2 sin margen
const margen=(k,x)=>{const d=(x-CIE)/24,[a,b]=AGU_(k);return x<CIE||x>=ABR||d<a-(a===b?1:0)?0:d<b?1:2};
// Compuertas: nombre corto, punto, hora de cierre, uso, texto sobre la ubicación
const COMP=[
['San Enrique',[-70.495,-33.361],h('12-1',12),'Agua potable','Es la entrada de agua del Mapocho a las plantas de Aguas Andinas. Se cerró el 1 de diciembre. Se toman muestras cada hora para decidir cuándo reabrir. El 27 de diciembre a las 7:00 había 0,470 mg/L de manganeso. El Gobierno dice que con eso el agua ya se puede procesar. La ubicación es aproximada.',['aa','lt21','mn27','din27']],
['El Bollo',[-70.4763,-33.3635],CIE,'Riego','El canal nace aquí, según OpenStreetMap.'],
['La Dehesa',[-70.4887,-33.3625],CIE,'Riego','El canal nace aquí, según OpenStreetMap.'],
['La Punta',[-70.7678,-33.4094],CIE,'Riego','El canal nace junto al río en este sector, según OpenStreetMap.'],
['Las Mercedes',[-70.823,-33.5047],CIE,'Riego','Hay un muro en el río y de ahí sale un canal que sigue hasta Las Mercedes. El mapa no le pone nombre a la toma.'],
['Canal Castillo',[-70.8168,-33.5444],CIE,'Riego','De aquí sale un canal que parece seguir hasta el Castillo. Es una deducción mía a partir del trazado.'],
['Esperanza Alto',[-70.8456,-33.5468],CIE,'Riego','El canal nace aquí, según OpenStreetMap.'],
['Mallarauco',[-70.8944,-33.589],CIE,'Riego','Hay un muro en el río y de ahí sale un canal que llega al Mallarauco. Calza con Peñaflor, donde los canalistas ubican la toma.',['aper','lecm','rm3'],ABM],
['Toma en Padre Hurtado',[-70.8282,-33.5497],CIE,'Riego','Sale un canal sin nombre en OpenStreetMap.'],
['Toma en Talagante',[-70.9372,-33.6586],CIE,'Riego','Hay un muro en el río y salen dos canales sin nombre en OpenStreetMap.']];
