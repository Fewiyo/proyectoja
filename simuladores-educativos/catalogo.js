/* Catálogo de simuladores educativos de Proyecto Ja.
   Lo leen el buscador (simuladores-educativos/) y el inicio del sitio.

   Para sumar un simulador:
   1. Sube su página a /<id>/index.html y su portada a /img/<id>.webp (960×720).
   2. Agrega aquí un objeto con el mismo id. No hay que tocar nada más.

   asig y eje van escritos igual que en los demás, porque son los filtros.
   curso: 'N° básico' (1 a 8) o 'N° medio' (1 a 4).
   claves: palabras que escribiría un profesor y que no están en los otros textos.
   ic: ícono en grilla de 24×24, con los modos de JAI: 's' trazo, 'f' relleno de acento, 'c' coral, 'w' crema, 'k' tinta. */
window.SIMULADORES=[
 {id:'dia-noche-y-estaciones',t:'Día, noche y estaciones',
  d:'Giras la Tierra, recorres el año y comparas las horas de luz en Arica, Santiago y Punta Arenas.',
  asig:'Ciencias Naturales',curso:'3° básico',eje:'Ciencias de la Tierra y el Universo',oa:12,
  oaTexto:'Explicar, por medio de modelos, los movimientos de rotación y traslación, considerando sus efectos en la Tierra.',
  oaUrl:'https://www.curriculumnacional.cl/sites/default/files/newtenberg/614/articles-218290_recurso_pdf.pdf',
  temas:['Rotación','Traslación','Estaciones del año'],
  claves:'sol planeta tierra globo solsticio equinoccio verano invierno otoño primavera eje inclinación órbita astronomía sistema solar',
  ic:[['M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17z','f'],['M12 3.500a8.500 8.500 0 0 1 0 17z','k'],['M8.500 1.500l7 21','s']],
  fecha:'2026-12-26'},
 {id:'zonas-naturales-de-chile',t:'Zonas naturales de Chile',
  d:'Recorres el relieve del mar a los Andes en las cinco zonas del país y ves cómo cambia la lluvia mes a mes.',
  asig:'Historia, Geografía y Ciencias Sociales',curso:'5° básico',eje:'Geografía',oa:9,
  oaTexto:'Caracterizar las grandes zonas naturales de Chile y sus paisajes, considerando ubicación, clima, relieve, hidrografía, población y recursos naturales.',
  oaUrl:'https://www.curriculumnacional.cl/614/articles-218670_recurso_pdf.pdf',
  temas:['Relieve','Clima','Paisajes de Chile'],
  claves:'norte grande norte chico zona central zona sur zona austral cordillera andes costa desierto depresión intermedia valles agua ríos lago lluvia nieve mapa',
  ic:[['M2.500 18l6-9 4 5 3-4 6 8z','f'],['M8.500 9l-2 3h4z','w'],['M3 21.500h18','s']],
  fecha:'2026-12-26'},
 {id:'el-volumen-del-cono',t:'El volumen del cono',
  d:'Llenas un cilindro con tres conos, cambias el radio y la altura, y abres el cono en su red plana.',
  asig:'Matemática',curso:'1° medio',eje:'Geometría',oa:7,
  oaTexto:'Desarrollar las fórmulas para encontrar el área de la superficie y el volumen del cono, desplegando su red, experimentando la relación entre el cilindro y el cono, y aplicándolas a problemas.',
  oaUrl:'https://www.curriculumnacional.cl/614/articles-132036_recurso_2.pdf',
  temas:['Volumen','Área','Cono y cilindro'],
  claves:'cuerpos geométricos 3d figuras fórmula radio altura generatriz manto pi superficie red plana capacidad',
  ic:[['M12 3L4 18.500c0 1.400 3.600 2.500 8 2.500s8-1.100 8-2.500z','f'],['M4 18.500C4 17.100 7.600 16 12 16s8 1.100 8 2.500','s']],
  fecha:'2026-12-26'},
 {id:'sismos-en-3d',t:'Sismos en 3D',
  d:'Mueves el hipocentro de un sismo bajo Chile, eliges su magnitud y ves cómo las ondas llegan a la costa, el valle y la cordillera.',
  asig:'Ciencias Naturales',curso:'1° medio',eje:'Física',oa:13,
  oaTexto:'Describir el origen y la propagación de la energía de un sismo con el modelo ondulatorio, sus parámetros, tipos de ondas, registro y consecuencias.',
  oaUrl:'https://www.curriculumnacional.cl/node/6030',
  temas:['Ondas sísmicas','Placas tectónicas','Magnitud e intensidad'],
  claves:'terremoto temblor tsunami maremoto epicentro hipocentro subducción nazca sismograma sismógrafo richter mercalli falla',
  ic:[['M3 19h18v2H3z','c'],['M10 13a2 2 0 1 0 4 0 2 2 0 1 0-4 0z','f'],['M7.500 13a4.500 4.500 0 0 1 9 0','s'],['M4 13a8 8 0 0 1 16 0','s']],
  fecha:'2026-12-26'}
];
