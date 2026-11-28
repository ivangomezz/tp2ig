// ============================================================================
// 1. BASE DE DATOS LOCAL (ARREGLOS DE OBJETOS)
// ============================================================================

// Arreglo principal: almacena los 5 ejes solicitados de Serú Girán.
// Cada objeto alimenta tanto a las tarjetas de la galería como a la ventana modal al hacer clic.
const etapasSeruGiran = [
    {
        anio: "1978",
        etapa: "homonimo", // Debe coincidir exactamente con el atributo data-etapa="homonimo" del botón en el HTML
        etiqueta: "INICIOS Y ÁLBUM DEBUT",
        titulo: "Serú Girán (Homónimo)",
        imagen: "img/serugiran/homonimo.jpg",
        altImagen: "Portada del álbum debut homónimo de Serú Girán (1978)",
        texto: "Tras la disolución de La Máquina de Hacer Pájaros, Charly viajó a Búzios (Brasil) junto a David Lebón, donde comenzaron a gestar el proyecto al que luego se sumaron el prodigioso bajista de 18 años Pedro Aznar y Oscar Moro en batería. Grabado entre San Pablo y Los Ángeles con arreglos orquestales de Daniel Goldberg, el álbum debut ('Seminare', 'Eiti Leda', 'Autos, jets, aviones, barcos') fue inicialmente recibido con frialdad por parte de la prensa local en su presentación en Obras Sanitarias, que no comprendió su sofisticación sonora ni sus letras en idioma inventado.",
        datoDestacado: "La palabra 'Serú Girán' no tiene un significado real: nació de una fonética inventada por Charly para el tema homónimo del disco como una forma de burlar la censura."
    },
    {
        anio: "1979",
        etapa: "grasa",
        etiqueta: "SEGUNDO ÁLBUM",
        titulo: "La Grasa de las Capitales",
        imagen: "img/serugiran/grasa-capitales.jpg",
        altImagen: "Portada del álbum La Grasa de las Capitales de Serú Girán (1979)",
        texto: "Como respuesta directa a las críticas que los tildaban de frívolos o extranjerizantes, la banda entregó un disco crudo, urgente y profundamente porteño. Con canciones emblemáticas como 'Viernes 3 AM', 'Perro andaluz', 'Frecuencia modulada' y el tema que da título al álbum, Serú Girán apuntó contra la frivolidad mediática, el consumismo de la 'plata dulce' y la hipocresía social en plena dictadura, conquistando definitivamente al público masivo.",
        datoDestacado: "Su icónica portada parodió el diseño de la revista Gente —órgano funcional al régimen militar—, mostrando a los cuatro músicos disfrazados de personajes marginales y cotidianos."
    },
    {
        anio: "1980",
        etapa: "bicicleta",
        etiqueta: "TERCER ÁLBUM",
        titulo: "Bicicleta",
        imagen: "img/serugiran/bicicleta.jpg",
        altImagen: "Portada del álbum Bicicleta de Serú Girán (1980)",
        texto: "Considerado uno de los puntos más altos de la madurez compositiva del cuarteto, Bicicleta combinó perfección instrumental con algunas de las metáforas políticas más conmovedoras del rock argentino. Temas como 'Canción de Alicia en el país' —una alegoría directa sobre los desaparecidos, la tortura y el terrorismo de Estado camuflada bajo el cuento de Lewis Carroll—, 'Desarma y sangra' y 'Encuentro con el diablo' convirtieron al disco en un refugio colectivo.",
        datoDestacado: "El título nació porque Charly veía a la banda como una bicicleta perfecta: cada integrante funcionaba como un engranaje indispensable para avanzar."
    },
    {
        anio: "30 DE DICIEMBRE DE 1980",
        etapa: "rural",
        etiqueta: "CONTEXTO POLÍTICO E HITO EN VIVO",
        titulo: "El Show de La Rural",
        imagen: "img/serugiran/show-rural.png",
        altImagen: "Serú Girán en vivo en el recital gratuito de La Rural en diciembre de 1980",
        texto: "En un contexto donde las reuniones juveniles seguían bajo sospecha policial, las razias eran habituales y el régimen militar transitaba el recambio entre Videla y Viola, Serú Girán convocó a más de 60.000 personas en un recital gratuito al aire libre en la Sociedad Rural de Palermo, televisado en directo por Canal 7. Ante una multitud que desafiaba el miedo ocupando el espacio público, Charly tomó el micrófono para dejar una definición política y generacional histórica sobre el sentido de estar allí reunidos.",
        datoDestacado: "Ante las cámaras de la TV estatal, Charly dijo: 'Yo sé que no nos dejan salir mucho a la calle, que está todo muy difícil... pero acá estamos, no nos van a parar. ¡Gracias por venir a festejar que estamos vivos!'."
    },
    {
        anio: "1981",
        etapa: "peperina",
        etiqueta: "CUARTO ÁLBUM DE ESTUDIO",
        titulo: "Peperina",
        imagen: "img/serugiran/peperina.jpg",
        altImagen: "Portada del álbum Peperina de Serú Girán (1981)",
        texto: "Último disco de estudio de la formación clásica antes de la partida de Pedro Aznar al exterior. Peperina exhibe una banda en plenitud técnica y melódica, alternando la ironía mordaz con la melancolía frente a un régimen que comenzaba a resquebrajarse económica y políticamente. Incluye clásicos indiscutidos como 'Peperina' (dedicada a una cronista de rock cordobesa), 'Cinema Verité', 'Esperando nacer', 'En la vereda del sol' y 'José Mercado'.",
        datoDestacado: "La canción 'José Mercado' satirizó sin filtros el colapso económico provocado por el ministro de Economía de la dictadura, José Alfredo Martínez de Hoz."
    }
];

// Arreglo secundario: contiene 3 ejes conceptuales para la sección fija inferior de 3 columnas.
const hitosRapidos = [
    {
        etiqueta: "QUÍMICA MUSICAL",
        titulo: "Cuatro Solistas en Uno",
        descripcion: "La fusión entre García, Lebón, Aznar y Moro logró un equilibrio inédito entre complejidad armónica, virtuosismo y melodías populares."
    },
    {
        etiqueta: "CRÓNICA SOCIAL",
        titulo: "La Voz de una Generación",
        descripcion: "A través de fábulas como 'Alicia' o sátiras como 'La grasa de las capitales', el grupo narró lo que los medios oficiales callaban."
    },
    {
        etiqueta: "FENÓMENO MASIVO",
        titulo: "Conquista del Espacio Público",
        descripcion: "Desde las críticas iniciales en 1978 hasta las 60.000 almas en La Rural de 1980, Serú Girán transformó el recital en un acto de resistencia."
    }
];

// ============================================================================
// 2. REFERENCIAS AL DOM
// ============================================================================

// Contenedores principales, botones de filtrado y contador dinámico
const contenedorTimeline = document.querySelector("#linea-tiempo-serugiran");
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
 * Genera las 3 tarjetas fijas inferiores con los conceptos clave de Serú Girán.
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
            ? etapasSeruGiran
            : etapasSeruGiran.filter((item) => item.etapa === etapaSeleccionada);

        // Vuelve a renderizar la galería únicamente con los elementos filtrados
        renderizarEtapas(etapasFiltradas);
    });
});

// ============================================================================
// 5. INICIALIZACIÓN
// ============================================================================

// Renderizado inicial al cargar la página: muestra todas las etapas y los hitos conceptuales
renderizarEtapas(etapasSeruGiran);
renderizarHitos();