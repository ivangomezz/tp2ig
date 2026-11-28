// ============================================================================
// 1. BASE DE DATOS LOCAL (ARREGLOS DE OBJETOS)
// ============================================================================

// Arreglo principal: almacena la cronología de Sui Generis (Vida, Confesiones de Invierno y Adiós Sui Generis).
// Cada objeto alimenta tanto a las tarjetas de la galería como a la ventana modal al hacer clic.
const etapasSuiGeneris = [
    {
        anio: "1972",
        etapa: "vida", // Debe coincidir exactamente con el atributo data-etapa="vida" del botón en el HTML
        etiqueta: "ÁLBUM DEBUT",
        titulo: "Vida",
        imagen: "img/suigeneris/vida.jpg",
        altImagen: "Portada del álbum Vida de Sui Generis (1972)",
        texto: "Producido por Jorge Álvarez y Billy Bond, el debut discográfico de Sui Generis capturó la esencia acústica del dúo con flauta traversa, piano y guitarras criollas. Con clásicos inmediatos como 'Canción para mi muerte', 'Quizás, porque' y 'Mariel y el capitán', el disco conectó directamente con la juventud estudiante gracias a letras cotidianas, inocentes y cargadas de sensibilidad poética.",
        datoDestacado: "Contó con la participación de músicos de La Pesada del Rock and Roll como Claudio Gabis y Alejandro Medina en las sesiones de grabación."
    },
    {
        anio: "1973",
        etapa: "confesiones",
        etiqueta: "LA CONSAGRACIÓN",
        titulo: "Confesiones de Invierno",
        imagen: "img/suigeneris/confesiones.jpg",
        altImagen: "Portada del álbum Confesiones de Invierno de Sui Generis (1973)",
        texto: "Con mayor presupuesto, mejor calidad de estudio y el ingreso estable de Rinaldo Rafanelli en bajo y Juan Rodríguez en batería, el grupo dio un salto compositivo y sonoro. El álbum mostró a un Charly más maduro, ácido y versátil, alternando baladas intimistas ('Aprendizaje', 'Rasguña las piedras') con ironía teatral ('Mr. Jones') y rock eléctrico ('Bienvenidos al tren').",
        datoDestacado: "Consagró al dúo en los grandes teatros porteños y agotó múltiples funciones en el Teatro Astral."
    },
    {
        anio: "5 de septiembre de 1975",
        etapa: "adios",
        etiqueta: "EL ÚLTIMO RECITAL",
        titulo: "Adiós Sui Generis",
        imagen: "img/suigeneris/adios-sui-generis.jpg",
        altImagen: "Sui Generis en vivo durante su despedida en el Estadio Luna Park",
        texto: "Cansado de las limitaciones del formato acústico y buscando explorar sonoridades más complejas y progresivas, Charly decidió disolver el dúo en la cima de su popularidad. La despedida se realizó con dos funciones históricas en el Estadio Luna Park frente a más de 25.000 personas, marcando un antes y un después en la convocatoria del rock argentino.",
        datoDestacado: "El concierto fue registrado en dos discos en vivo y filmado en 35mm por Bebe Kamin, convirtiéndose en una película documental de culto."
    }
];

// Arreglo secundario: contiene 3 ejes conceptuales para la sección fija inferior de 3 columnas.
const hitosRapidos = [
    {
        etiqueta: "IDENTIDAD SONORA",
        titulo: "Acústico y Cercano",
        descripcion: "La combinación de piano, guitarra acústica y la flauta traversa de Nito Mestre creó un sonido cálido e inédito para la escena local."
    },
    {
        etiqueta: "POÉTICA GENERACIONAL",
        titulo: "Crónica Adolescente",
        descripcion: "Sus letras hablaron por primera vez del amor juvenil, la escuela, la hipocresía adulta y la búsqueda de libertad personal."
    },
    {
        etiqueta: "HITO DE CONVOCATORIA",
        titulo: "El Luna Park de 1975",
        descripcion: "Demostraron que una banda de rock nacional podía llenar un estadio cubierto dos veces en una misma noche."
    }
];

// ============================================================================
// 2. REFERENCIAS AL DOM
// ============================================================================

// Contenedores principales, botones de filtrado y contador dinámico
const contenedorTimeline = document.querySelector("#linea-tiempo-suigeneris");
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
 * Genera las 3 tarjetas fijas inferiores con los conceptos clave de Sui Generis.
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
            ? etapasSuiGeneris
            : etapasSuiGeneris.filter((item) => item.etapa === etapaSeleccionada);

        // Vuelve a renderizar la galería únicamente con los elementos filtrados
        renderizarEtapas(etapasFiltradas);
    });
});

// ============================================================================
// 5. INICIALIZACIÓN
// ============================================================================

// Renderizado inicial al cargar la página: muestra todas las etapas y los hitos conceptuales
renderizarEtapas(etapasSuiGeneris);
renderizarHitos();