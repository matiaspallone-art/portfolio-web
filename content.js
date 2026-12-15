/*
  CONTENIDO DEL SITIO / SITE CONTENT
  Este es el único archivo que tenés que tocar para agregar o cambiar proyectos,
  links, datos de contacto y textos. Todo texto tiene dos versiones: es (español) y en (inglés).

  Reglas simples:
  - Todo texto va entre comillas "así".
  - Cada texto con idioma se escribe así:  { es: "Hola", en: "Hello" }
  - Cada proyecto es un bloque { ... } separado por comas.
  - estado: "online"      -> muestra el botón "Ver sitio" (necesita url)
  - estado: "desarrollo"  -> muestra "Próximamente" (sin botón)
  - Si un dato está vacío ("") esa parte del sitio simplemente no se muestra.
*/
window.CONTENT = {
  sitio: {
    nombre: "Matías Pallone",

    // Portfolio de fotos (ya publicado en matiaspallone.com).
    portfolioFotosUrl: "https://matiaspallone.com",
    portfolioFotosDominio: "matiaspallone.com",

    // Foto de "Sobre mí" (retrato). Para cambiarla, reemplazá el archivo en img/ o cambiá el nombre acá.
    sobreMiFoto: "img/matias-retrato.webp",
    sobreMiFotoPos: "50% 30%",
    sobreMiFotoAlt: { es: "Retrato de Matías Pallone", en: "Portrait of Matías Pallone" },

    // Contacto: completá lo que quieras mostrar; lo vacío no aparece.
    email: "hola@matiaspallone.com",
    // WhatsApp: número completo con código de país, solo números (ej. Argentina celular: 5491112345678).
    // El logo de las "A" se muestra en la esquina inferior derecha al bajar y, al tocarlo, abre el chat.
    whatsapp: "+54 9 11 3101-8816",
    instagram: "https://www.instagram.com/matiaspalloneph/",
    linkedin: "",
    behance: ""
  },

  // Fotos de la sección Fotografía. Con "src" vacío se muestra un recuadro gris.
  // Cuando tengas las fotos, ponelas en la carpeta img/ y escribí: src: "img/mi-foto.jpg"
  // "pos" (opcional) decide qué parte de la foto queda visible cuando se recorta: "50% 20%" = centro, un poco arriba.
  // Carrusel de fotos: se muestran enteras, sin recortes. Salen del portfolio publicado en matiaspallone.com.
  // Para cambiar una foto, poné el nombre de otro archivo de matiaspallone.com/img/.
  fotos: [
    { src: "https://matiaspallone.com/img/foto-22.webp", titulo: { es: "Editorial 2025", en: "Editorial 2025" } },
    { src: "https://matiaspallone.com/img/foto-129.webp", titulo: { es: "Editorial II", en: "Editorial II" } },
    { src: "https://matiaspallone.com/img/foto-143.webp", titulo: { es: "Editorial IV", en: "Editorial IV" } },
    { src: "https://matiaspallone.com/img/foto-148.webp", titulo: { es: "Editorial I", en: "Editorial I" } },
    { src: "https://matiaspallone.com/img/foto-174.webp", titulo: { es: "Editorial III", en: "Editorial III" } },
    { src: "https://matiaspallone.com/img/foto-200.webp", titulo: { es: "Editorial V", en: "Editorial V" } },
    { src: "https://matiaspallone.com/img/foto-115.webp", titulo: { es: "Editorial II", en: "Editorial II" } },
    { src: "https://matiaspallone.com/img/foto-138.webp", titulo: { es: "Editorial IV", en: "Editorial IV" } },
    { src: "https://matiaspallone.com/img/foto-158.webp", titulo: { es: "Editorial I", en: "Editorial I" } },
    { src: "https://matiaspallone.com/img/foto-203.webp", titulo: { es: "Editorial V", en: "Editorial V" } }
  ],

  // Proyectos web. Para sumar uno nuevo: copiá un bloque, pegalo y cambiá los textos.
  proyectos: [
    {
      numero: "01",
      nombre: "Readcycle",
      resumen: {
        es: "Marketplace de compra y venta de libros usados.",
        en: "Marketplace for buying and selling used books."
      },
      detalle: {
        es: "Creación de usuarios, marketplace para publicar y comprar libros, y gestión de envíos. Diseño de interfaz y desarrollo con Next.js, Supabase y Mercado Pago.",
        en: "User accounts, a marketplace to list and buy books, and shipping management. Interface design and development with Next.js, Supabase and Mercado Pago."
      },
      url: "https://readcycle.com.ar",
      estado: "online",
      // Si hay "video", el recuadro muestra el sitio en movimiento (sin sonido, en bucle). "imagen" se usa como portada mientras carga.
      imagen: "img/readcycle-poster-hq.jpg",
      video: "img/readcycle-demo-hq.mp4",
      descripcionVisual: {
        es: "Recorrido animado de Readcycle: portada, sección de juegos, Armá palabras y Mini crucigrama.",
        en: "Animated walkthrough of Readcycle: home, games section, word builder and mini crossword."
      }
    },
    {
      numero: "02",
      nombre: "Andean Condor",
      resumen: {
        es: "Portfolio financiero con TradingView integrado.",
        en: "Financial portfolio with integrated TradingView."
      },
      detalle: {
        es: "Información de cada activo del fondo, cálculo de rendimientos e indicadores financieros. Estética sobria e institucional.",
        en: "Information on each of the fund's assets, return calculations and financial indicators. A sober, institutional look."
      },
      url: "https://condor.matiaspallone.com.ar",
      estado: "online",
      imagen: "img/andean-condor-hq.jpg",
      // fondo y ajuste del recuadro: "contain" muestra la imagen completa sin recortar
      fondo: "#0b1220",
      ajuste: "contain",
      descripcionVisual: {
        es: "Andean Condor: portada, resumen del portfolio y ficha de un activo.",
        en: "Andean Condor: home, portfolio overview and an asset page."
      }
    },
    {
      numero: "03",
      nombre: "Meridiano",
      resumen: {
        es: "Sitio web para un estudio de arquitectura e interiorismo.",
        en: "Website for an architecture and interior design studio."
      },
      detalle: {
        es: "Web institucional con proyectos, servicios, proceso de trabajo y formulario de contacto. Diseño de interfaz con estética sobria y editorial, y desarrollo con Next.js.",
        en: "Institutional website with projects, services, work process and a contact form. Interface design with a sober, editorial look, built with Next.js."
      },
      url: "https://meridiano.matiaspallone.com.ar",
      estado: "online",
      imagen: "img/meridiano-poster-hq.jpg",
      video: "img/meridiano-demo-hq.mp4",
      descripcionVisual: {
        es: "Recorrido animado de Meridiano: portada, proyectos, servicios, proceso de trabajo y contacto.",
        en: "Animated walkthrough of Meridiano: home, projects, services, work process and contact."
      }
    },
    {
      numero: "04",
      nombre: "Retro Arcade",
      resumen: {
        es: "Arcade retro con juegos clásicos estilo Family de los 90.",
        en: "Retro arcade with classic 90s Family-style games."
      },
      detalle: {
        es: "Tetris, tanques estilo Battle City, plataformas y Pong contra la CPU. Ranking de puntajes guardado en la nube y música chiptune generada en el navegador. Desarrollado con HTML, CSS, JavaScript y Supabase.",
        en: "Tetris, Battle City-style tanks, platformer and Pong against the CPU. High-score ranking saved in the cloud and chiptune music generated in the browser. Built with HTML, CSS, JavaScript and Supabase."
      },
      url: "https://arcade.matiaspallone.com.ar",
      estado: "online",
      imagen: "img/arcade-poster-hq.jpg",
      descripcionVisual: {
        es: "Pantalla de inicio del arcade con los cuatro juegos disponibles.",
        en: "Arcade home screen with the four available games."
      }
    }
  ],

  // Curaduría de arte digital con IA (LL-one).
  arte: {
    nombre: "LL-one",
    etiqueta: { es: "Arte digital con IA", en: "AI digital art" },
    descripcion: {
      es: "Curaduría de arte digital creado con inteligencia artificial.",
      en: "Digital art curation made with artificial intelligence."
    },
    url: "https://ll-one.matiaspallone.com.ar",
    // Portada animada del sitio (video en bucle, sin sonido). "imagen" se usa mientras carga.
    video: "img/llone-cover.mp4",
    imagen: "img/llone-poster.jpg",
    descripcionVisual: {
      es: "Portada animada de LL-one Studio: cromo líquido en movimiento.",
      en: "Animated cover of LL-one Studio: moving liquid chrome."
    },
    // Obras: agregá { src: "img/obra.jpg", titulo: {es:"…", en:"…"} }. Las que no tienen src no se muestran.
    obras: [
      { src: "", titulo: { es: "Obra 01", en: "Artwork 01" } },
      { src: "", titulo: { es: "Obra 02", en: "Artwork 02" } },
      { src: "", titulo: { es: "Obra 03", en: "Artwork 03" } }
    ]
  },

  // Textos fijos de la página (menú, títulos, servicios, sobre mí, etc.)
  ui: {
    es: {
      meta_title: "Matías Pallone — Fotógrafo y diseñador web",
      meta_desc: "Portfolio de Matías Pallone: fotografía de moda, branding y diseño web. Buenos Aires.",
      nav_fotografia: "Fotografía", nav_web: "Web", nav_arte: "Arte",
      nav_servicios: "Servicios", nav_contacto: "Contacto",
      lang_label: "Idioma",
      hero_hint_mouse: "Mové el mouse y bajá", hero_hint_touch: "Deslizá hacia abajo", proto_volver: "Volver al sitio", wa_label: "Escribime por WhatsApp", wa_text: "Hola Matías, vi tu portfolio y quería consultarte por ",
            hero_note: "[ Imagen de portada a pantalla completa — tu mejor foto editorial ]",
      subtitulo: "Fotógrafo de moda  I  Diseñador web",
      frase: "Imagen, marca y sitio web como un solo lenguaje. Para marcas de ropa y accesorios, desde el moodboard hasta la pantalla.",
      fotografia_title: "Fotografía",
      fotos_link: "Ver portfolio completo",
      fotos_prev: "Fotos anteriores",
      fotos_next: "Fotos siguientes",
      web_title: "Diseño web", web_sub: "UI / UX · Sistemas visuales",
      proyecto_online: "Proyecto web", proyecto_desarrollo: "Proyecto web · en desarrollo",
      ver_sitio: "Ver sitio", proximamente: "Próximamente", captura_de: "Captura de",
      servicios_title: "Servicios",
      s1: "Fotografía de moda y editorial", s2: "Branding y sistemas visuales", s3: "Videografía",
      s4: "Diseño web · UI / UX",
      about_title: "Sobre mí", tile_retrato: "[ Retrato de Matías ]",
      about_lead: "Fotógrafo y director de arte con estudio propio en Buenos Aires.",
      about_body: "Producción visual, diseño web y gestión comercial. Trabajo con inteligencia artificial, Python y SQL para sumar a mi trabajo creativo y de negocio.",
      about_body2: "Me inspira el arte: la pintura de Caravaggio, Vermeer y Rembrandt, y el impresionismo de Claude Monet. Y la música, algunos de mis favoritos: el jazz de Coltrane, Thundercat, Tool y Allan Holdsworth.",
      contact_eyebrow: "Contacto", contact_big: "Trabajemos juntos",
      legal: "Todas las imágenes, textos y diseños de este sitio son obra de Matías Pallone. Todos los derechos reservados. Prohibida su reproducción, copia o uso sin autorización escrita."
    },
    en: {
      meta_title: "Matías Pallone — Photographer and web designer",
      meta_desc: "Portfolio of Matías Pallone: fashion photography, branding and web design. Buenos Aires.",
      nav_fotografia: "Photography", nav_web: "Web", nav_arte: "Art",
      nav_servicios: "Services", nav_contacto: "Contact",
      lang_label: "Language",
      hero_hint_mouse: "Move your mouse and scroll", hero_hint_touch: "Swipe down", proto_volver: "Back to site", wa_label: "Message me on WhatsApp", wa_text: "Hi Matías, I saw your portfolio and wanted to ask about ",
            hero_note: "[ Full-screen cover image — your best editorial photo ]",
      subtitulo: "Fashion Photographer  I  Web Designer",
      frase: "Image, brand and website as a single language. For clothing and accessories brands, from moodboard to screen.",
      fotografia_title: "Photography",
      fotos_link: "View full portfolio",
      fotos_prev: "Previous photos",
      fotos_next: "Next photos",
      web_title: "Web design", web_sub: "UI / UX · Visual systems",
      proyecto_online: "Web project", proyecto_desarrollo: "Web project · in development",
      ver_sitio: "Visit site", proximamente: "Coming soon", captura_de: "Screenshot of",
      servicios_title: "Services",
      s1: "Fashion and editorial photography", s2: "Branding and visual systems", s3: "Videography",
      s4: "Web design · UI / UX",
      about_title: "About me", tile_retrato: "[ Portrait of Matías ]",
      about_lead: "Photographer and art director with my own studio in Buenos Aires.",
      about_body: "Visual production, web design and business management. I work with artificial intelligence, Python and SQL to add to my creative and business work.",
      about_body2: "I'm inspired by art: the paintings of Caravaggio, Vermeer and Rembrandt, and the impressionism of Claude Monet. And in music, some of my favorites: the jazz of Coltrane, Thundercat, Tool and Allan Holdsworth.",
      contact_eyebrow: "Contact", contact_big: "Let's work together",
      legal: "All images, texts and designs on this site are the work of Matías Pallone. All rights reserved. Reproduction, copying or use without written permission is prohibited."
    }
  }
};
