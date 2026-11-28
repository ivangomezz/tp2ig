// ============================================================================
// 1. BASE DE DATOS LOCAL (ARREGLOS DE OBJETOS)
// ============================================================================

// Arreglo principal: almacena los 3 ejes solicitados (Censura y postura política, Disco homónimo y Películas).
// Cada objeto alimenta tanto a las tarjetas de la galería como a la ventana modal al hacer clic.
const etapasLaMaquina = [
    {
        anio: "1976 — 1977",
        etapa: "censura", // Debe coincidir exactamente con el atributo data-etapa="censura" del botón en el HTML
        etiqueta: "CONTEXTO Y POSTURA POLÍTICA",
        titulo: "Censura y Resistencia",
        imagen: "img/lamaquina/censura-dictadura.jpg",
        altImagen: "La Máquina de Hacer Pájaros en vivo durante la dictadura militar",
        texto: "El nacimiento de la banda coincidió con el golpe de Estado de marzo de 1976 y el inicio de la censura sistemática sobre el rock nacional. Lejos del panfleto explícito —que habría significado la prohibición inmediata o el exilio—, Charly adoptó una postura de resistencia estética e intelectual: utilizó letras crípticas, ironía surrealista y desarrollos instrumentales extensos para denunciar el miedo, la vigilancia y la asfixia social sin ser detectado por los censores.",
        datoDestacado: "El nombre del grupo surgió de una historieta de Crist, aludiendo a una máquina absurda que fabricaba pájaros en un país donde la libertad comenzaba a ser perseguida."
    },
    {
        anio: "1976",
        etapa: "homonimo",
        etiqueta: "ÁLBUM DEBUT",
        titulo: "La Máquina de Hacer Pájaros",
        imagen: "img/lamaquina/homonimo.jpg",
        altImagen: "Portada del álbum homónimo La Máquina de Hacer Pájaros (1976)",
        texto: "Con Carlos Cutaia en teclados, Gustavo Bazterrica en guitarra, José Luis Fernández en bajo y Oscar Moro en batería, Charly abandonó la canción acústica para abrazar el rock progresivo y sinfónico. El disco equilibra pasajes instrumentales complejos ('Boletos, pases y abonos', 'Ah, te vi entre las luces') con retratos ácidos de la paranoia cotidiana bajo el régimen ('Cómo mata el viento norte', 'Bubulina').",
        datoDestacado: "La incorporación de dos tecladistas simultáneos (García y Cutaia) definió un sonido orquestal y vanguardista inédito en la escena argentina."
    },
    {
        anio: "1977",
        etapa: "peliculas",
        etiqueta: "SEGUNDO ÁLBUM",
        titulo: "Películas",
        imagen: "img/lamaquina/peliculas.jpg",
        altImagen: "Portada del álbum Películas de La Máquina de Hacer Pájaros (1977)",
        texto: "Obra conceptual que funciona como una sátira política sobre la manipulación mediática, la evasión y el autoritarismo. Con joyas como 'Hipercandombe', 'Qué se puede hacer salvo ver películas' y 'Ruta perdedora', el álbum profundizó la fusión entre rock sinfónico, candombe y tango, reflejando el desencanto de una juventud encerrada ante la imposibilidad de actuar libremente en el espacio público.",
        datoDestacado: "Su portada original, donde la banda aparece saliendo de un cine mientras una figura militar observa desde afuera, sufrió recortes y censura en su arte de tapa."
    }
];

// Arreglo secundario: contiene 3 ejes conceptuales para la sección fija inferior de 3 columnas.
const hitosRapidos = [
    {
        etiqueta: "POSTURA ARTÍSTICA",
        titulo: "El Lenguaje Cifrado",
        descripcion: "Frente a las listas negras y la vigilancia militar, Charly convirtió la metáfora y la complejidad musical en herramientas de supervivencia y crítica."
    },
    {
        etiqueta: "IDENTIDAD SONORA",
        titulo: "Doble Teclado Sinfónico",
        descripcion: "La sociedad entre Charly García y Carlos Cutaia elevó el estándar técnico del rock argentino con arreglos cercanos a Genesis y Yes."
    },
    {
        etiqueta: "OBRA CUMBRE",
        titulo: "Películas y la Evasión",
        descripcion: "El segundo disco sintetizó el clima de época: mirar películas como único refugio posible frente a una realidad censurada."
    }
];

// ============================================================================
// 2. REFERENCIAS AL DOM
// ============================================================================

// Contenedores principales, botones de filtrado y contador dinámico
const contenedorTimeline = document.querySelector("#linea-tiempo-lamaquina");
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
 * Genera las 3 tarjetas fijas inferiores con los conceptos clave de La Máquina de Hacer Pájaros.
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
            ? etapasLaMaquina
            : etapasLaMaquina.filter((item) => item.etapa === etapaSeleccionada);

        // Vuelve a renderizar la galería únicamente con los elementos filtrados
        renderizarEtapas(etapasFiltradas);
    });
});

// ============================================================================
// 5. INICIALIZACIÓN
// ============================================================================

// Renderizado inicial al cargar la página: muestra todas las etapas y los hitos conceptuales
renderizarEtapas(etapasLaMaquina);
renderizarHitos();