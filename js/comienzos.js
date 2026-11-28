// ============================================================================
// 1. BASE DE DATOS LOCAL (ARREGLOS DE OBJETOS)
// ============================================================================

// Arreglo principal: contiene toda la información biográfica dividida por etapas.
// Sirve tanto para generar las tarjetas visuales como para rellenar el modal al hacer clic.
const etapasComienzos = [
    {
        anio: "1951 — 1963",
        etapa: "infancia", // Identificador clave que debe coincidir exactamente con el atributo 'data-etapa' del botón de filtro en HTML
        etiqueta: "INFANCIA Y CONSERVATORIO",
        titulo: "El niño del oído absoluto",
        imagen: "img/comienzos/nino-charly-piano.png",
        altImagen: "Charly García de niño tocando el piano",
        texto: "Nacido el 23 de octubre de 1951 en Buenos Aires en el seno de una familia acomodada de Caballito, Carlos Alberto García Moreno demostró un talento musical fuera de lo común desde muy pequeño. A los 4 años comenzó a tocar de oído un piano de juguete y sorprendió a su profesora Julieta Sandoval al detectar que una cuerda del instrumento estaba desafinada: poseía oído absoluto.",
        datoDestacado: "A los 12 años se recibió de Profesor de Teoría y Solfeo en el Conservatorio Thibaud-Piazzini, interpretando obras de Chopin, Mozart y Bach."
    },
    {
        anio: "1964 — 1967",
        etapa: "ruptura",
        etiqueta: "EL QUIEBRE MUSICAL",
        titulo: "De la música clásica a la revolución Beatle",
        imagen: "img/comienzos/charly-adolescente.jpg",
        altImagen: "Charly García adolescente en la época de descubrimiento del rock",
        texto: "Durante su adolescencia, mientras cursaba el secundario en el Instituto Social Militar Dr. Dámaso Centeno, ocurrió el evento que cambió su vida para siempre: escuchó 'There's a Place' de The Beatles. Fascinado por la frescura armónica y la rebeldía del cuarteto de Liverpool —a quienes definió como 'música clásica hecha por jóvenes'—, abandonó el rigor exclusivo del conservatorio para sumergirse en el rock y el folk.",
        datoDestacado: "En 1967 formó sus primeras bandas colegiales, como 'To Walk Spanish', donde mezclaba covers de The Byrds, Bob Dylan y The Rolling Stones."
    },
    {
        anio: "1968 — 1971",
        etapa: "pre-sui",
        etiqueta: "ORIGEN DEL DÚO",
        titulo: "El encuentro con Nito Mestre",
        imagen: "img/comienzos/encuentro-nito.jpg",
        altImagen: "Charly García y Nito Mestre en sus comienzos",
        texto: "En los pasillos del colegio Dámaso Centeno conoció a Carlos Alberto 'Nito' Mestre, quien tenía una banda llamada 'The Century Indignation'. Tras fusionar sus proyectos musicales en 1969, nació Sui Generis. Inicialmente concebida como un sexteto de rock psicodélico y progresivo, el grupo fue decantando hasta quedar reducido a un dúo acústico antes de un show clave en Mar del Plata en 1971.",
        datoDestacado: "Incluso durante el Servicio Militar Obligatorio en 1971, Charly compuso 'Canción para mi muerte' tras simular un cuadro cardíaco para ser internado en el hospital militar."
    }
];

// Arreglo secundario: almacena 3 conceptos resumidos para la sección de tarjetas fijas inferiores.
const hitosRapidos = [
    {
        etiqueta: "CAPACIDAD INNATA",
        titulo: "Oído Absoluto",
        descripcion: "Habilidad para identificar y reproducir cualquier nota musical sin necesidad de una referencia previa."
    },
    {
        etiqueta: "EL PUNTO DE ENCUENTRO",
        titulo: "Dámaso Centeno",
        descripcion: "El colegio secundario donde conoció a Nito Mestre y gestó las primeras canciones que marcarían al rock nacional."
    },
    {
        etiqueta: "EL DIFERENCIAL",
        titulo: "Formación Académica",
        descripcion: "Su base en armonía clásica le permitió crear arreglos complejos que diferenciaron al rock argentino desde sus inicios."
    }
];

// ============================================================================
// 2. REFERENCIAS AL DOM
// ============================================================================

// Selecciona los contenedores principales, los botones de filtro y el texto del contador
const contenedorTimeline = document.querySelector("#linea-tiempo-comienzos");
const contenedorHitos = document.querySelector("#contenedor-hitos");
const botonesFiltro = document.querySelectorAll(".filtro"); // Devuelve un NodeList con todos los botones que tengan la clase .filtro
const contadorEtapas = document.querySelector("#cantidad-etapas");

// Captura en memoria todos los nodos internos de la ventana emergente (Modal) de Bootstrap.
// Al guardarlos aquí, evitamos buscarlos en el HTML cada vez que el usuario hace clic en una tarjeta.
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
 * Construye e inserta en el HTML las tarjetas correspondientes al arreglo recibido.
 * @param {Array} lista - Puede ser el arreglo completo o una versión filtrada.
 */
function renderizarEtapas(lista) {
    // Cláusula de guarda: si el contenedor no existe en la página actual, detiene la ejecución para evitar errores
    if (!contenedorTimeline) return;

    // Vacía el contenido previo del contenedor antes de dibujar las nuevas tarjetas (clave cuando se aplican filtros)
    contenedorTimeline.innerHTML = "";

    // Actualiza el texto superior que indica cuántos resultados se muestran
    if (contadorEtapas) {
        // Operador ternario: decide si usar singular ("ETAPA") o plural ("ETAPAS") según la cantidad de elementos
        const textoContador = lista.length === 1 ? " ETAPA ENCONTRADA" : " ETAPAS ENCONTRADAS";
        contadorEtapas.textContent = lista.length + textoContador;
    }

    // Crea un contenedor virtual en memoria (no forma parte del DOM visible todavía).
    // Esto optimiza el rendimiento porque todo se inserta en el HTML en una sola operación al final del bucle.
    const fragmento = document.createDocumentFragment();

    // Recorre cada objeto de la lista recibida
    lista.forEach((item) => {
        // Crea un elemento <button> para que la tarjeta sea accesible mediante teclado (Tab / Enter)
        const tarjeta = document.createElement("button");
        tarjeta.type = "button"; // Evita que actúe como botón de envío de formulario (submit)
        tarjeta.classList.add("disco-card"); // Asigna la clase CSS que le da estilos de tarjeta

        // Inyecta la estructura interna de la tarjeta usando Template Literals (` `) para interpolar variables
        // loading="lazy" retrasa la descarga de la imagen hasta que el usuario hace scroll cerca de ella
        tarjeta.innerHTML = `
            <div class="disco-imagen">
                <img src="${item.imagen}" alt="${item.altImagen}" loading="lazy">
            </div>
            <span class="disco-etapa">${item.etiqueta}</span>
            <h3>${item.titulo}</h3>
            <p class="disco-anio">${item.anio}</p>
        `;

        // Asocia un evento clic a esta tarjeta específica pasando su objeto 'item' completo a la función del modal
        tarjeta.addEventListener("click", () => abrirModalEtapa(item));

        // Selecciona la etiqueta <img> recién creada dentro de esta tarjeta para vigilar si falla su carga
        const imagen = tarjeta.querySelector("img");
        imagen.addEventListener("error", () => {
            imagen.style.display = "none"; // Oculta el ícono de imagen rota del navegador
            imagen.parentElement.classList.add("sin-portada"); // Añade una clase al div padre para mostrar un fondo alternativo por CSS
            imagen.parentElement.setAttribute("data-titulo", item.titulo); // Pasa el título como atributo para poder mostrarlo con CSS (content: attr(data-titulo))
        });

        // Añade la tarjeta terminada al fragmento virtual
        fragmento.appendChild(tarjeta);
    });

    // Vuelca todas las tarjetas acumuladas en el fragmento dentro del contenedor real del DOM de una sola vez
    contenedorTimeline.appendChild(fragmento);
}

/**
 * Inyecta los datos de la etapa seleccionada en el modal único de Bootstrap y lo despliega.
 * @param {Object} item - Objeto con los detalles de la etapa clickeada.
 */
function abrirModalEtapa(item) {
    if (!modalElemento) return;

    // Rellena cada campo de texto del modal con las propiedades del objeto
    modalTitulo.textContent = item.titulo;
    modalSubtitulo.textContent = item.etiqueta;
    modalAnio.textContent = `PERÍODO: ${item.anio}`;
    modalTexto.textContent = item.texto;
    modalDato.textContent = item.datoDestacado;

    // Vuelve a hacer visible la imagen (por si en un modal anterior falló y quedó oculta con display: none)
    modalImagen.style.display = "block";
    modalImagen.src = item.imagen;
    modalImagen.alt = item.altImagen;

    // Si la ruta de la imagen falla dentro del modal, la oculta limpiamente.
    // (Se usa .onerror en lugar de addEventListener para sobrescribir el manejador anterior y no acumular eventos)
    modalImagen.onerror = () => {
        modalImagen.style.display = "none";
    };

    // Obtiene la instancia de Bootstrap vinculada al elemento HTML del modal (o la crea si es la primera vez) y lo abre
    const modalInstancia = bootstrap.Modal.getOrCreateInstance(modalElemento);
    modalInstancia.show();
}

/**
 * Renderiza la sección inferior de 3 columnas con los hitos conceptuales.
 */
function renderizarHitos() {
    if (!contenedorHitos) return;

    contenedorHitos.innerHTML = "";
    const fragmento = document.createDocumentFragment();

    hitosRapidos.forEach((hito) => {
        // Crea el contenedor de columna usando el sistema de grilla de Bootstrap (4 de 12 columnas en pantallas medianas/grandes)
        const col = document.createElement("div");
        col.className = "col-md-4";

        // Crea la tarjeta interna utilizando clases utilitarias de Bootstrap (padding, borde, esquinas rectas y altura completa)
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

// Recorre todos los botones de filtro encontrados en el HTML
botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
        // Lee el valor del atributo HTML 'data-etapa' del botón presionado (ej: "todos", "infancia", "ruptura")
        const etapaSeleccionada = boton.dataset.etapa;

        // Actualiza el estado visual de los botones: apaga todos y enciende solo el clickeado
        botonesFiltro.forEach((btn) => btn.classList.remove("activo"));
        boton.classList.add("activo");

        // Filtra los datos: si eligió "todos", usa el arreglo original completo;
        // de lo contrario, crea un nuevo arreglo solo con los objetos cuya propiedad 'etapa' coincida con el botón
        const etapasFiltradas = etapaSeleccionada === "todos"
            ? etapasComienzos
            : etapasComienzos.filter((item) => item.etapa === etapaSeleccionada);

        // Vuelve a dibujar la línea de tiempo únicamente con los resultados filtrados
        renderizarEtapas(etapasFiltradas);
    });
});

// ============================================================================
// 5. INICIALIZACIÓN
// ============================================================================

// Ejecución inicial al cargar el script: dibuja todas las etapas sin filtrar y los 3 hitos inferiores
renderizarEtapas(etapasComienzos);
renderizarHitos();