/* =====================================================================
   KARL · AQUÍ SE CAMBIA TODO LO QUE DICE LA PÁGINA
   =====================================================================
   Este es el único archivo que necesitas editar.
   El diseño está en index.html y no hace falta tocarlo.

   CÓMO HACER UN CAMBIO
     1. Abre este archivo con Visual Studio Code (es gratis) o con el Bloc de notas.
     2. Presiona Ctrl + F y escribe la zona que buscas. Ejemplo:  ZONA 04
     3. Cambia solo lo que está "entre comillas".
        No borres comillas, comas, llaves { } ni corchetes [ ].
     4. Guarda, sube este archivo a GitHub y recarga la página.

   ZONAS
     ZONA 01   Tus datos: WhatsApp, Instagram, ciudad, horario y pagos
     ZONA 02   Textos de la página de inicio
     ZONA 03   Colecciones
     ZONA 04   Prendas: nombre, precio, fotos, tallas y colores
     ZONA 05   Prendas destacadas en el inicio
     ZONA 06   Envíos
     ZONA 07   Preguntas frecuentes
     ZONA 08   Reseñas
     ZONA 09   Guía de tallas
     ZONA 10   Cambios y devoluciones, privacidad y condiciones
     ZONA 11   Mensaje que llega a tu WhatsApp

   LO PENDIENTE
     Lo que falta está vacío ("") y marcado con la palabra PENDIENTE.
     Mientras esté vacío, la página muestra un texto neutro; nunca un error.
     Para ver la lista de lo que falta, abre tu página y escribe al final:
         #/pendientes

   LAS FOTOS
     Súbelas a GitHub sueltas, junto a este archivo.
     Usa nombres sin espacios, sin tildes y sin ñ. Ejemplo: blusa-blanca-1.jpg
     Escribe el nombre exactamente igual: Blusa.JPG y blusa.jpg son distintos.
     Formato recomendado: vertical, 900 x 1200 píxeles.

   SI ALGO SALE MAL
     Si falta una coma o una comilla, la página te dirá en qué línea
     de este archivo está el error. Corrígelo y vuelve a subirlo.
   ===================================================================== */


/* =====================================================================
   ZONA 01 · TUS DATOS
   ===================================================================== */
const TIENDA = {
  whatsapp:     "",   // PENDIENTE  Ejemplo: "0991234567"
  instagram:    "",   // PENDIENTE  Ejemplo: "https://www.instagram.com/tu_usuario"
  ciudad:       "",   // PENDIENTE  Ejemplo: "Guayaquil, Ecuador"
  horario:      "",   // PENDIENTE  Ejemplo: "Lunes a sábado, de 9:00 a 18:00"
  formasDePago: "",   // PENDIENTE  Ejemplo: "Transferencia bancaria o efectivo contra entrega."
  notaPrecio:   "",   // PENDIENTE  Ejemplo: "Los precios incluyen IVA."
  tiktok:       "",   // (opcional) Enlace de TikTok. Vacío = no aparece.
  correo:       ""    // (opcional) Correo de contacto. Vacío = no aparece.
};


/* =====================================================================
   ZONA 02 · TEXTOS DE LA PÁGINA DE INICIO
   ===================================================================== */
const INICIO = {
  // Franja negra de arriba. Las frases pasan una tras otra.
  anuncios: [
    "KARL · Nueva colección — Descubre tu estilo",
    "Elige tus prendas y resérvalas por WhatsApp"
  ],

  // Portada
  linea: "Estilo · Esencia · Boutique femina",   // PENDIENTE  Confirma si dirá "Boutique femenina"
  lema:  "Viste tu esencia, con la delicadeza de una rosa.",
  boton: "Explorar colección",
  fotoComputador: "portada.jpg",
  fotoCelular:    "portada-celular.jpg",

  // Franja con los tres íconos
  confianza: ["Reserva por WhatsApp", "Sin pagos en la página", "Atención personal"],

  // Sobre KARL
  nosotrosAntetitulo: "Una forma de vestir",
  nosotrosTitulo:     "Sobre KARL",
  nosotrosTexto:      "KARL es una boutique femenina donde cada prenda es un pétalo escogido con cariño, para acompañar tu camino. Descubre nuestra selección y encuentra tu propio estilo.",

  // Novedades (bloque antes del pie de página)
  novedadesTitulo: "Sé la primera en verlo.",
  novedadesTexto:  "Entérate cuando lleguen prendas nuevas a KARL."
};


/* =====================================================================
   ZONA 03 · COLECCIONES
   Salen en este orden en el inicio, en el menú y en el catálogo.
   Si una colección no tiene prendas, muestra "Muy pronto".

     nombre     Nombre de la colección
     detalle    Frase corta debajo del nombre
     foto       Foto para el inicio.  "" = muestra la rosa dorada
     cuidados   Cómo lavar y cuidar las prendas de esa colección
   ===================================================================== */
const COLECCIONES = [
  { nombre: "Pijamas",  detalle: "Satinadas · Hilo",      foto: "coleccion-pijamas.jpg",   cuidados: "" },   // PENDIENTE  cuidados
  { nombre: "Carteras", detalle: "Selene · Arena · Vick", foto: "coleccion-carteras.jpg",  cuidados: "" },   // PENDIENTE  cuidados
  { nombre: "Jeans",    detalle: "Baggy a la cadera",     foto: "baggy-jean-cadera-2.jpg", cuidados: "" },   // PENDIENTE  cuidados
  { nombre: "Charms",   detalle: "Para tus carteras",     foto: "charms-1.jpg",            cuidados: "" },   // PENDIENTE  cuidados
  { nombre: "Blusas",   detalle: "Muy pronto",            foto: "",                        cuidados: "" }    // PENDIENTE  prendas, foto y cuidados
];


/* =====================================================================
   ZONA 04 · PRENDAS
   Cada prenda es un bloque que empieza con {  y termina con  },
   El orden de la lista es el orden en que salen en el catálogo.

   PARA CAMBIAR UN PRECIO:    modifica  precio: "26"
   PARA QUITAR UNA PRENDA:    borra su bloque completo, desde {  hasta  },
   PARA AGREGAR UNA PRENDA:   copia un bloque, pégalo debajo y cambia los datos.

   QUÉ ES CADA DATO
     nombre          Nombre de la prenda
     coleccion       Escrita igual que en la ZONA 03
     precio          "26"  o  "29,50"
     fotos           La primera es la portada
     descripcion     Texto corto
     detalles        Ficha: "Dato": "valor"
     tallas          ["S", "M", "L"]        [] = no pregunta talla
     colores         ["Negro", "Beige"]     [] = no pregunta color

   DATOS OPCIONALES (agrégalos solo si los necesitas)
     nota            Texto junto al precio:  "c/u"
     precioAntes     Precio anterior, para mostrar una oferta:  "32"
     etiqueta        Etiqueta sobre la foto:  "Nuevo"
     fotoPorColor    Número de foto que aparece al elegir cada color
     nombreColor     Cambia la palabra "Color" por otra:  "Diseño"
     tallasAgotadas  Tallas que se terminaron:  ["S"]
     agotado         true = ya no se puede reservar
   ===================================================================== */
const PRENDAS = [

  /* ---------- PIJAMAS ---------- */
  {
    nombre: "Pijama Pois",
    coleccion: "Pijamas",
    precio: "22",
    fotos: ["pijama-pois-1.jpg", "pijama-pois-2.jpg"],
    descripcion: "Lunares negros sobre rosa, con camisa de manga corta y un short que se ajusta con un pequeño lazo.",
    detalles: { "Tela": "Satinada", "Incluye": "Camisa y short", "Manga": "Corta", "Color": "Rosa con lunares negros" },
    tallas: ["M"],
    colores: []
  },
  {
    nombre: "Pijama Cherry",
    coleccion: "Pijamas",
    precio: "26",
    fotos: ["pijama-cherry-1.jpg", "pijama-cherry-2.jpg"],
    descripcion: "Rojo intenso con ribete blanco: camisa de manga larga con botones y pantalón largo.",
    detalles: { "Tela": "Satinada", "Incluye": "Camisa y pantalón", "Manga": "Larga", "Color": "Rojo con ribete blanco" },
    tallas: ["M"],
    colores: []
  },
  {
    nombre: "Pijama Leopart Noir",
    coleccion: "Pijamas",
    precio: "26",
    fotos: ["pijama-leopart-noir-1.jpg", "pijama-leopart-noir-2.jpg"],
    descripcion: "Animal print en negro sobre negro: camisa de manga larga con botones y pantalón largo.",
    detalles: { "Tela": "Satinada", "Incluye": "Camisa y pantalón", "Manga": "Larga", "Estampado": "Animal print negro" },
    tallas: ["M"],
    colores: []
  },
  {
    nombre: "Pijama Lazz",
    coleccion: "Pijamas",
    precio: "26",
    fotos: ["pijama-lazz-1.jpg", "pijama-lazz-2.jpg"],
    descripcion: "Cuadros celestes con lazos azules: camisa de manga larga con botones y pantalón largo.",
    detalles: { "Tela": "Satinada", "Incluye": "Camisa y pantalón", "Manga": "Larga", "Estampado": "Cuadros celestes con lazos" },
    tallas: ["M"],
    colores: []
  },
  {
    nombre: "Pijama Love",
    coleccion: "Pijamas",
    precio: "26",
    fotos: ["pijama-love-1.jpg", "pijama-love-2.jpg"],
    descripcion: "Corazones rojos sobre crema: camisa de manga larga con botones y pantalón largo.",
    detalles: { "Tela": "Hilo", "Incluye": "Camisa y pantalón", "Manga": "Larga", "Estampado": "Corazones rojos sobre crema" },
    tallas: ["M"],
    colores: []
  },
  {
    nombre: "Pijama Sol",
    coleccion: "Pijamas",
    precio: "26",
    fotos: ["pijama-sol-1.jpg", "pijama-sol-2.jpg"],
    descripcion: "Amarillo pastel con ribete negro: camisa de manga larga con botones y pantalón largo.",
    detalles: { "Tela": "Hilo", "Incluye": "Camisa y pantalón", "Manga": "Larga", "Color": "Amarillo pastel con ribete negro" },
    tallas: ["M"],
    colores: []
  },

  /* ---------- CHARMS ---------- */
  {
    nombre: "Charms",
    coleccion: "Charms",
    precio: "5",
    nota: "c/u",
    fotos: ["charms-1.jpg", "charms-lazo.jpg", "charms-sueter-rojo.jpg"],
    descripcion: "Conejitos de peluche con llavero. Ideales para personalizar tus carteras. El precio es por unidad.",
    detalles: { "Tipo": "Llavero de peluche", "Precio": "Por unidad", "Diseños": "Con lazo o con suéter rojo" },
    tallas: [],
    colores: ["Con lazo", "Con suéter rojo"],
    fotoPorColor: { "Con lazo": 2, "Con suéter rojo": 3 },
    nombreColor: "Diseño"
  },

  /* ---------- CARTERAS ---------- */
  {
    nombre: "Cartera Selene",
    coleccion: "Carteras",
    precio: "19",
    fotos: ["cartera-selene-1.jpg", "cartera-selene-cafe-claro.jpg", "cartera-selene-beige.jpg", "cartera-selene-puesta.jpg"],
    descripcion: "Cartera de media luna, con una correa corta para el hombro y otra larga que se ajusta.",
    detalles: { "Forma": "Media luna", "Correas": "Corta y larga ajustable", "Tonos": "Café claro y beige" },
    tallas: [],
    colores: ["Café claro", "Beige"],
    fotoPorColor: { "Café claro": 2, "Beige": 3 }
  },
  {
    nombre: "Cartera Arena",
    coleccion: "Carteras",
    precio: "18",
    fotos: ["cartera-arena-1.jpg", "cartera-arena-cafe.jpg", "cartera-arena-negro.jpg", "cartera-arena-cafe-puesta.jpg", "cartera-arena-negro-puesta.jpg"],
    descripcion: "Cartera de hombro con textura moteada, broche metálico y correa larga ajustable.",
    detalles: { "Textura": "Moteada", "Cierre": "Broche metálico", "Correas": "Corta y larga ajustable", "Tonos": "Café y negro" },
    tallas: [],
    colores: ["Café", "Negro"],
    fotoPorColor: { "Café": 2, "Negro": 3 }
  },
  {
    nombre: "Cartera Vick",
    coleccion: "Carteras",
    precio: "29,50",
    fotos: ["cartera-vick-1.jpg", "cartera-vick-2.jpg"],
    descripcion: "Un juego de cuatro piezas para combinar: bolso grande, cartera mediana, cartera pequeña y tarjetero.",
    detalles: { "Incluye": "4 piezas", "Extra": "Strap largo" },
    tallas: [],
    colores: []
  },

  /* ---------- JEANS ---------- */
  {
    nombre: "Baggy Jean Cadera",
    coleccion: "Jeans",
    precio: "30",
    fotos: ["baggy-jean-cadera-1.jpg", "baggy-jean-cadera-2.jpg", "baggy-jean-cadera-colores.jpg"],
    descripcion: "Jean de corte baggy a la cadera, con pierna amplia.",
    detalles: { "Corte": "Baggy a la cadera", "Tallas": "6, 8, 10 y 12", "Colores": "Azul medio y azul fuerte" },
    tallas: ["6", "8", "10", "12"],
    colores: ["Azul medio", "Azul fuerte"],
    fotoPorColor: { "Azul medio": 1, "Azul fuerte": 3 }
  },

  /* ---------- BLUSAS   (PENDIENTE) ----------
     Cuando tengas las blusas:
       1. Copia el bloque de ejemplo de abajo, desde {  hasta  },
       2. Pégalo debajo de la línea que dice PEGA AQUÍ TUS BLUSAS.
       3. Cambia los datos y guarda. El aviso "Muy pronto" se quita solo.

  {
    nombre: "Nombre de la blusa",
    coleccion: "Blusas",
    precio: "0,00",
    etiqueta: "Nuevo",
    fotos: ["blusa-1.jpg", "blusa-2.jpg"],
    descripcion: "Texto corto sobre la blusa.",
    detalles: { "Tela": "Escribe la tela", "Manga": "Corta o larga" },
    tallas: ["S", "M", "L"],
    colores: ["Blanco", "Negro"]
  },

  ------------------------------------------ */
  /* PEGA AQUÍ TUS BLUSAS */

];


/* =====================================================================
   ZONA 05 · PRENDAS DESTACADAS EN EL INICIO
   Escribe el nombre igual que en la ZONA 04. Lo ideal son dos.
   ===================================================================== */
const DESTACADAS = ["Pijama Cherry", "Cartera Vick"];


/* =====================================================================
   ZONA 06 · ENVÍOS                                        (PENDIENTE)
   Mientras no haya ciudades, la consulta de envío lleva a tu WhatsApp.

   Ejemplo de ciudades:
     { ciudad: "Guayaquil", costo: "3",  tiempo: "1 a 2 días" },
     { ciudad: "Quito",     costo: "5",  tiempo: "2 a 3 días" },
   ===================================================================== */
const ENVIOS = {
  gratisDesde: "",   // (opcional) Ejemplo: "60". El carrito mostrará cuánto falta para el envío gratis.
  ciudades: [

  ]
};


/* =====================================================================
   ZONA 07 · PREGUNTAS FRECUENTES
   Las respuestas vacías muestran: "Estamos confirmando esta información".
   Para poner un enlace:  [texto que se lee](#/tallas)
   ===================================================================== */
const PREGUNTAS = [
  {
    pregunta: "¿Cómo hago una reserva?",
    respuesta: "Agrega al carrito todo lo que te guste, escribe tu nombre y tu ciudad, y presiona «Enviar reserva por WhatsApp». Se abrirá un mensaje con todo lo que elegiste, listo para enviar."
  },
  {
    pregunta: "¿Tengo que pagar en la página?",
    respuesta: "No. Aquí solo reservas. El pago y la entrega se coordinan por WhatsApp, cuando confirmamos que tus prendas están disponibles."
  },
  {
    pregunta: "¿Cuánto tarda en llegar mi pedido?",
    respuesta: ""   // PENDIENTE
  },
  {
    pregunta: "¿Puedo cambiar o devolver una prenda?",
    respuesta: ""   // PENDIENTE  (mira la ZONA 10 antes de escribirla)
  },
  {
    pregunta: "¿Cómo encuentro mi talla?",
    respuesta: "En cada prenda verás las tallas disponibles. Para comparar medidas, revisa la [guía de tallas](#/tallas)."
  },
  {
    pregunta: "¿Cuánto tiempo me guardan las prendas?",
    respuesta: ""   // PENDIENTE
  }
];


/* =====================================================================
   ZONA 08 · RESEÑAS                                       (PENDIENTE)
   Publica solo reseñas reales de tus clientas y con su permiso.
   Mientras esté vacío, la página las invita a contar su experiencia.

   Ejemplo (cópialo dentro de los corchetes y cambia los datos):
     { nombre: "Nombre de la clienta", estrellas: 5, texto: "Lo que escribió.", prenda: "Pijama Love", foto: "" },
   ===================================================================== */
const RESENAS = [

];


/* =====================================================================
   ZONA 09 · GUÍA DE TALLAS                                (PENDIENTE)
   Escribe las medidas en centímetros, en el mismo orden de las tallas.
   Ejemplo:  "Cintura": ["72", "76", "80", "84"]
   Busto, cintura y cadera van como contorno completo: pon la prenda extendida,
   mide de lado a lado y multiplica por dos.
   ===================================================================== */
const GUIA_TALLAS = [
  {
    coleccion: "Pijamas",
    tallas: ["M"],
    medidas: {
      "Busto":            [""],
      "Cintura":          [""],
      "Cadera":           [""],
      "Largo de camisa":  [""],
      "Largo de pantalón": [""]
    }
  },
  {
    coleccion: "Jeans",
    tallas: ["6", "8", "10", "12"],
    medidas: {
      "Cintura": ["", "", "", ""],
      "Cadera":  ["", "", "", ""],
      "Tiro":    ["", "", "", ""],
      "Largo":   ["", "", "", ""]
    }
  }
];


/* =====================================================================
   ZONA 10 · PÁGINAS DE AYUDA
   Escribe el texto entre los acentos invertidos ` `.
   Deja una línea en blanco para separar párrafos.
   ===================================================================== */
const PAGINAS = {

  /* PENDIENTE · CAMBIOS Y DEVOLUCIONES
     Antes de escribir tu política, ten en cuenta la ley de Ecuador.
     Art. 45 de la Ley Orgánica de Defensa del Consumidor (reforma de febrero de 2022):
       · La clienta puede cambiar o devolver el bien dentro del término de 15 días
         desde que lo recibe, si está en el mismo estado en que lo recibió
         y la naturaleza del producto lo permite.
       · No se puede reemplazar el valor pagado con notas de crédito
         ni con otros bienes o servicios.
     Texto oficial:
     https://www.produccion.gob.ec/wp-content/uploads/2025/03/LEY-ORGANICA-DE-DEFENSA-DEL-CONSUMIDOR_2022_02_11.pdf */
  cambios: ``,

  privacidad: `Esta página no pide crear una cuenta ni guarda tus datos en un servidor. Las prendas de tu carrito, tu nombre y tu ciudad se guardan solo en tu navegador, para que no tengas que escribirlos otra vez.

Cuando envías una reserva se abre WhatsApp con un mensaje que tú decides enviar. KARL usa los datos de ese mensaje para confirmar tu pedido y coordinar la entrega.

Las letras de la página se cargan desde Google Fonts, que recibe datos técnicos de la conexión, como la dirección IP.`,

  condiciones: `Enviar una reserva no es un pago. KARL confirma por WhatsApp la disponibilidad, el valor final y la entrega.

Los precios están en dólares de los Estados Unidos. El total del carrito es referencial y no incluye el envío.

Los colores pueden verse un poco distintos según la pantalla.`
};


/* =====================================================================
   ZONA 11 · MENSAJE QUE LLEGA A TU WHATSAPP
   La lista de prendas, el total y los datos de la clienta se llenan solos.
   ===================================================================== */
const MENSAJE = {
  saludo:    "¡Hola! Quiero reservar estas prendas de KARL:",
  despedida: "Por favor, confirmen disponibilidad y detalles de entrega. ¡Gracias!"
};
