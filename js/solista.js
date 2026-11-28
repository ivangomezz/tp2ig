
// ============================================================================
// 1. BASE DE DATOS LOCAL (ARREGLOS DE OBJETOS)
// ============================================================================

// Arreglo principal: almacena los 7 ejes solicitados de la etapa solista de Charly García.
// Cada objeto alimenta tanto a las tarjetas de la galería como a la ventana modal al hacer clic.
const etapasSolista = [
    {
        anio: "1982",
        etapa: "debut", // Debe coincidir exactamente con el atributo data-etapa="debut" del botón en el HTML
        etiqueta: "DEBUT SOLISTA / ÁLBUM DOBLE",
        titulo: "Pubis Angelical / Yendo de la Cama al Living",
        imagen: "img/solista/yendo-cama-living.jpg",
        altImagen: "Portada del álbum doble Pubis Angelical / Yendo de la Cama al Living (1982)",
        texto: "Tras la separación de Serú Girán y en pleno desenlace de la Guerra de Malvinas, Charly debutó como solista con un álbum doble histórico. Por un lado, 'Pubis Angelical' reunió la banda sonora instrumental y experimental compuesta para la película homónima de Raúl de la Torre; por otro, 'Yendo de la Cama al Living' inauguró su nueva etapa eléctrica con himnos generacionales como 'No bombardeen Buenos Aires', 'Inconsciente colectivo' y 'Yo no quiero volverme tan loco'.",
        datoDestacado: "Fue grabado casi íntegramente por Charly tocando todos los instrumentos en los estudios Ion, acompañado por Willy Iturri en batería y Pedro Aznar y León Gieco como invitados."
    },
    {
        anio: "26 DE DICIEMBRE DE 1982",
        etapa: "ferro",
        etiqueta: "PRIMER ESTADIO COMO SOLISTA",
        titulo: "El Primer Show en Ferro",
        imagen: "img/solista/ferro-1982.jpg",
        altImagen: "Charly García en vivo en el estadio de Ferro Carril Oeste en diciembre de 1982",
        texto: "Apenas meses después de lanzar su debut solista, Charly se convirtió en el primer artista de rock argentino en llenar un estadio de fútbol en solitario, convocando a más de 25.000 personas en Ferro Carril Oeste. Con una escenografía monumental diseñada por Renata Schussheim que simulaba una ciudad de cartón, el recital cerró con el bombardeo simbólico de Buenos Aires mientras caían fuegos artificiales y la escenografía se destruía en escena.",
        datoDestacado: "El concierto marcó el debut en vivo de su legendaria banda de apoyo integrada por los jóvenes músicos de Los Abuelos de la Nada: Andrés Calamaro, Gustavo Bazterrica, Cachorro López y Willy Iturri."
    },
    {
        anio: "1983",
        etapa: "clics",
        etiqueta: "REVOLUCIÓN SONORA",
        titulo: "Clics Modernos",
        imagen: "img/solista/clics-modernos.jpg",
        altImagen: "Portada del álbum Clics Modernos de Charly García (1983)",
        texto: "Grabado en los estudios Electric Lady de Nueva York junto al ingeniero Joe Blaney, 'Clics Modernos' rompió todos los moldes del rock nacional al incorporar cajas de ritmos Roland TR-808, samplers, funk, new wave y música bailable. Mientras Argentina celebraba el retorno de la democracia, Charly entregó un disco luminoso y desgarrador a la vez, con clásicos eternos como 'Nos siguen pegando abajo', 'Los dinosaurios', 'Demoliendo hoteles' y 'Ojos de videotape'.",
        datoDestacado: "Inicialmente iba a llamarse 'Nuevos Trapos', pero Charly cambió el título al ver en una pared de Manhattan la silueta pintada por el artista Richard Hambleton junto al grafiti 'Modern Clix'."
    },
    {
        anio: "1984",
        etapa: "pianobar",
        etiqueta: "URGENCIA Y ROCK CRUDO",
        titulo: "Piano Bar",
        imagen: "img/solista/piano-bar.jpg",
        altImagen: "Portada del álbum Piano Bar de Charly García (1984)",
        texto: "Luego de la sofisticación tecnológica de 'Clics Modernos', Charly apostó por la electricidad cruda y la grabación en vivo en estudio junto a su nueva banda (Fito Páez, Pablo Guyot, Alfredo Toth y Willy Iturri). 'Piano Bar' captura una intensidad visceral única en canciones como 'Demoliendo hoteles', 'Promesas sobre el bidet', 'Raros peinados nuevos' y 'Cerca de la revolución', consolidando un sonido directo, urgente y sin concesiones.",
        datoDestacado: "Casi todas las pistas instrumentales del disco fueron registradas en primeras o segundas tomas tocando todos juntos en vivo dentro de los estudios Ion de Buenos Aires."
    },
    {
        anio: "1987",
        etapa: "religion",
        etiqueta: "PERFECCIÓN POP Y SÍNTESIS",
        titulo: "Parte de la Religión",
        imagen: "img/solista/parte-religion.jpg",
        altImagen: "Portada del álbum Parte de la Religión de Charly García (1987)",
        texto: "Considerado por la crítica y por el propio Charly como uno de sus discos más redondos y equilibrados, 'Parte de la Religión' sintetiza toda su paleta musical: melodías pop cristalinas, arreglos sofisticados, pulso rockero y letras introspectivas. Grabado entre Buenos Aires, Río de Janeiro y Nueva York, incluye joyas como 'Necesito tu amor', 'Buscando un símbolo de paz', 'No voy en tren', 'Rezo por vos' y 'La ruta del tentempié'.",
        datoDestacado: "En este álbum Charly tocó prácticamente todos los instrumentos (guitarras, bajos, teclados y programación rítmica), sumando participaciones estelares de David Lebón, Os Paralamas do Sucesso y Paula Toller."
    },
    {
        anio: "3 DE MARZO DE 2000",
        etapa: "salto",
        etiqueta: "MITO Y RADICALIDAD ARTÍSTICA",
        titulo: "El Salto del 9° Piso en Mendoza",
        imagen: "img/solista/salto.gif",
        altImagen: "Charly García en Mendoza en marzo de 2000",
        texto: "En plena etapa 'Say No More' y tras ofrecer un show en Mendoza, Charly se arrojó desde el balcón de su habitación en el noveno piso del Hotel Aconcagua directamente hacia la pileta de natación, cayendo ileso ante las cámaras de televisión. Lejos de ser un impulso suicida, el propio músico explicó que fue un acto calculado de liberación y desafío frente a la persecución policial, el acoso mediático y la hipocresía moral de la época.",
        datoDestacado: "Al salir del agua completamente ileso, Charly sintetizó el sentido performático y existencial de su acto con una frase que pasó a la historia: 'Esta fue la primera cosa deportiva que realmente disfruté en mi vida'."
    },
    {
        anio: "1982 — ACTUALIDAD",
        etapa: "legado",
        etiqueta: "IMPACTO CULTURAL",
        titulo: "Legado e Influencias en la Música",
        imagen: "img/solista/legado-charly.jpg",
        altImagen: "Charly García en escena representando su legado musical",
        texto: "Charly García es el arquitecto fundamental del rock en español y la música popular latinoamericana moderna. Su capacidad para cruzar la formación académica clásica con The Beatles, el rock progresivo, el tango, el folclore, la new wave y la vanguardia electrónica moldeó a generaciones enteras: desde Fito Páez, Andrés Calamaro y Gustavo Cerati hasta el indie contemporáneo y la música urbana argentina actual.",
        datoDestacado: "Su obra funciona como la memoria emocional de la Argentina: sus canciones acompañaron la dictadura, la vuelta de la democracia, las crisis económicas y siguen siendo himnos intergeneracionales."
    }
];

// Arreglo secundario: contiene 3 ejes conceptuales para la sección fija inferior de 3 columnas.
const hitosRapidos = [
    {
        etiqueta: "VANGUARDIA SONORA",
        titulo: "El Inventor del Rock Moderno",
        descripcion: "Con 'Clics Modernos' y 'Piano Bar' introdujo la tecnología, el ritmo bailable y la crudeza post-punk en el rock en español."
    },
    {
        etiqueta: "SAY NO MORE",
        titulo: "Vida y Obra Sin Fronteras",
        descripcion: "Convertido en mito viviente, transformó cada aparición pública y cada escenario en una performance radical de libertad absoluta."
    },
    {
        etiqueta: "FAROLA CULTURAL",
        titulo: "Escuela para Todas las Generaciones",
        descripcion: "De Cerati y Páez hasta los artistas urbanos actuales, toda la música argentina dialoga directa o indirectamente con su genio."
    }
];

// ============================================================================
// 2. REFERENCIAS AL DOM
// ============================================================================

// Contenedores principales, botones de filtrado y contador dinámico
const contenedorTimeline = document.querySelector("#linea-tiempo-solista");
const contenedorHitos = document.querySelector("#contenedor-hitos");
const botonesFiltro = document.querySelectorAll(".filtro");
const contadorEtapas = document.querySelector("#cantidad-etapas");

// Nodos internos del modal único de Bootstrap (se cachean una sola vez para no buscarlos en cada clic)
const modalElemento = document.querySelector("#modalEtapa");
const modalTitulo = document.querySelector("#modalEtapaTitulo");
const modalSubtitulo = document.querySelector("#modal-etapa-subtitulo");
const modalAnio = document.querySelector("#modal-etapa-anio");
const modalTexto = document.querySelector("#modal-etapa-texto");
const modalDato = document.querySelector("#modal-etapa-dato");
const modalImagen = document.querySelector("#modal-etapa-img");

// ============================================================================
// 3. FUNCIONES DE RENDERIZADO
// ============================================================================

/**
 * Construye e inserta en el DOM las tarjetas de la línea de tiempo.
 * @param {Array} lista - Arreglo completo o filtrado según el botón seleccionado.
 */
function renderizarEtapas(lista) {
    // Cláusula de guarda: evita errores si el script se carga en otra página sin este contenedor
    if (!contenedorTimeline) return;

    // Limpia el contenido anterior antes de dibujar (indispensable al cambiar de filtro)
    contenedorTimeline.innerHTML = "";

    // Actualiza el texto superior con la cantidad de resultados en singular o plural
    if (contadorEtapas) {
        const textoContador = lista.length === 1 ? " ETAPA ENCONTRADA" : " ETAPAS ENCONTRADAS";
        contadorEtapas.textContent = lista.length + textoContador;
    }

    // Fragmento en memoria: permite armar todas las tarjetas fuera del DOM y volcarlas en una sola operación
    const fragmento = document.createDocumentFragment();

    lista.forEach((item) => {
        // Se usa <button> en lugar de <div> para garantizar navegación accesible por teclado (Tab + Enter)
        const tarjeta = document.createElement("button");
        tarjeta.type = "button";
        tarjeta.classList.add("disco-card");

        // Inyecta la estructura visual de la tarjeta (loading="lazy" optimiza la carga de imágenes)
        tarjeta.innerHTML = `
            <div class="disco-imagen">
                <img src="${item.imagen}" alt="${item.altImagen}" loading="lazy">
            </div>
            <span class="disco-etapa">${item.etiqueta}</span>
            <h3>${item.titulo}</h3>
            <p class="disco-anio">${item.anio}</p>
        `;

        // Abre el modal enviando el objeto completo correspondiente a esta tarjeta
        tarjeta.addEventListener("click", () => abrirModalEtapa(item));

        // Respaldo visual: si la imagen aún no existe o falla su ruta, oculta el ícono roto
        // y activa la clase CSS .sin-portada usando el título como texto alternativo
        const imagen = tarjeta.querySelector("img");
        imagen.onerror = () => {
            imagen.style.display = "none";
            imagen.parentElement.classList.add("sin-portada");
            imagen.parentElement.setAttribute("data-titulo", item.titulo);
        };

        fragmento.appendChild(tarjeta);
    });

    // Inserta todas las tarjetas acumuladas en el contenedor real de una sola vez
    contenedorTimeline.appendChild(fragmento);
}

/**
 * Rellena el modal único de Bootstrap con los datos de la etapa clickeada y lo muestra.
 * @param {Object} item - Objeto con la información detallada de la etapa.
 */
function abrirModalEtapa(item) {
    if (!modalElemento) return;

    // Asigna los textos del objeto seleccionado a cada elemento del modal
    modalTitulo.textContent = item.titulo;
    modalSubtitulo.textContent = item.etiqueta;
    modalAnio.textContent = `PERÍODO: ${item.anio}`;
    modalTexto.textContent = item.texto;
    modalDato.textContent = item.datoDestacado;

    // Restaura la visibilidad de la imagen (por si falló en una apertura previa) y actualiza su ruta
    modalImagen.style.display = "block";
    modalImagen.src = item.imagen;
    modalImagen.alt = item.altImagen;

    // Oculta la etiqueta <img> limpiamente si la imagen falla dentro del modal
    modalImagen.onerror = () => {
        modalImagen.style.display = "none";
    };

    // Recupera o inicializa la instancia de Bootstrap y despliega la ventana modal
    const modalInstancia = bootstrap.Modal.getOrCreateInstance(modalElemento);
    modalInstancia.show();
}

/**
 * Genera las 3 tarjetas fijas inferiores con los conceptos clave de la etapa solista.
 */
function renderizarHitos() {
    if (!contenedorHitos) return;

    contenedorHitos.innerHTML = "";
    const fragmento = document.createDocumentFragment();

    hitosRapidos.forEach((hito) => {
        // Crea una columna de 4/12 en pantallas medianas y grandes (grilla de Bootstrap)
        const col = document.createElement("div");
        col.className = "col-md-4";

        col.innerHTML = `
            <article class="p-4 border rounded-0 h-100">
                <p class="etiqueta mb-2">${hito.etiqueta}</p>
                <h3 class="h5 mb-2">${hito.titulo}</h3>
                <p class="mb-0 text-secondary">${hito.descripcion}</p>
            </article>
        `;

        fragmento.appendChild(col);
    });

    contenedorHitos.appendChild(fragmento);
}

// ============================================================================
// 4. EVENTOS DE FILTRADO
// ============================================================================

botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
        // Obtiene el identificador desde el atributo data-etapa del botón presionado
        const etapaSeleccionada = boton.dataset.etapa;

        // Actualiza la clase .activo para marcar visualmente el filtro seleccionado
        botonesFiltro.forEach((btn) => btn.classList.remove("activo"));
        boton.classList.add("activo");

        // Filtra el arreglo principal según la categoría elegida (o devuelve todo si es "todos")
        const etapasFiltradas = etapaSeleccionada === "todos"
            ? etapasSolista
            : etapasSolista.filter((item) => item.etapa === etapaSeleccionada);

        // Vuelve a renderizar la galería únicamente con los elementos filtrados
        renderizarEtapas(etapasFiltradas);
    });
});

// ============================================================================
// 5. INICIALIZACIÓN
// ============================================================================

// Renderizado inicial al cargar la página: muestra todas las etapas y los hitos conceptuales
renderizarEtapas(etapasSolista);
renderizarHitos();