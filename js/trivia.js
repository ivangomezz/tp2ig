/**
 * ============================================================================
 * INTEGRACIÓN CON API PÚBLICA: iTunes Search API (Apple)
 * ============================================================================
 * - Endpoint base: https://itunes.apple.com/search
 * - Método HTTP: GET (asíncrono mediante fetch con async/await)
 * - Formato de respuesta: JSON
 * - Parámetros utilizados:
 *     * term: Nombre del proyecto musical (Sui Generis, La Máquina, Serú Girán, Charly García).
 *     * entity=song: Restringe la búsqueda exclusivamente a canciones.
 *     * country=AR: Prioriza el catálogo y fechas de lanzamiento de Argentina.
 *     * limit=25: Cantidad máxima de resultados por consulta.
 * - Datos extraídos y transformados del objeto JSON (datos.results):
 *     * artistName -> Validación para filtrar artistas homónimos o covers.
 *     * trackName -> Limpieza de etiquetas de remasterización para enunciados/opciones.
 *     * collectionName -> Nombre del álbum para preguntas de discografía.
 *     * releaseDate -> Conversión a objeto Date para extraer el año de publicación.
 *     * previewUrl -> Fragmento de audio MP3/M4A de 30s para preguntas auditivas.
 * ============================================================================
 */

// =====================================
// CONFIGURACIÓN DE PROYECTOS Y API
// =====================================

const PROYECTOS = [
    {
        nombre: "Sui Generis",
        terminoBusqueda: "Sui Generis",
        artistaEsperado: "sui generis"
    },
    {
        nombre: "La Máquina de Hacer Pájaros",
        terminoBusqueda: "La Maquina de Hacer Pajaros",
        artistaEsperado: "máquina de hacer pájaros"
    },
    {
        nombre: "Serú Girán",
        terminoBusqueda: "Seru Giran",
        artistaEsperado: "serú girán"
    },
    {
        nombre: "Charly García",
        terminoBusqueda: "Charly Garcia",
        artistaEsperado: "charly garcía"
    }
];

const TOTAL_PREGUNTAS = 10;
const TIMEOUT_API_MS = 8000; // Tiempo máximo de espera ante falta de respuesta (8 segundos)


// =====================================
// ELEMENTOS DEL DOM
// =====================================

const pantallaInicio = document.querySelector("#trivia-inicio");
const pantallaJuego = document.querySelector("#trivia-juego");
const pantallaResultado = document.querySelector("#trivia-resultado");

const btnIniciar = document.querySelector("#btn-iniciar");
const estadoApi = document.querySelector("#estado-api");

const textoProgreso = document.querySelector("#trivia-progreso");
const textoPuntaje = document.querySelector("#trivia-puntaje");
const barraRelleno = document.querySelector("#trivia-barra-relleno");

const etiquetaCategoria = document.querySelector("#pregunta-categoria");
const textoPregunta = document.querySelector("#pregunta-texto");
const contenedorAudio = document.querySelector("#pregunta-audio-contenedor");
const reproductorAudio = document.querySelector("#pregunta-audio");
const contenedorOpciones = document.querySelector("#trivia-opciones");

const contenedorFeedback = document.querySelector("#trivia-feedback");
const textoFeedback = document.querySelector("#feedback-texto");
const btnSiguiente = document.querySelector("#btn-siguiente");

const tituloResultado = document.querySelector("#resultado-titulo");
const puntajeFinal = document.querySelector("#resultado-puntaje");
const mensajeResultado = document.querySelector("#resultado-mensaje");
const btnReiniciar = document.querySelector("#btn-reiniciar");


// =====================================
// ESTADO DE LA TRIVIA
// =====================================

let preguntas = [];
let indiceActual = 0;
let puntaje = 0;


// =====================================
// CONSULTA A LA API DE ITUNES
// =====================================

/**
 * Realiza una petición fetch con control de tiempo de espera (timeout)
 * para contemplar escenarios donde el servidor externo no responde.
 * @param {string} url - Endpoint completo a consultar.
 * @returns {Promise<Response>} Respuesta HTTP de la API.
 */
async function fetchConTimeout(url) {
    const controlador = new AbortController();
    const temporizador = setTimeout(function () {
        controlador.abort();
    }, TIMEOUT_API_MS);

    try {
        const respuesta = await fetch(url, { signal: controlador.signal });
        return respuesta;
    } finally {
        clearTimeout(temporizador);
    }
}

/**
 * Consulta de forma asíncrona la API pública de iTunes para cada etapa de Charly,
 * procesa el JSON recibido y devuelve un catálogo limpio y sin duplicados.
 * @returns {Promise<Array<Object>>} Catálogo procesado de canciones.
 */
async function obtenerCancionesDesdeAPI() {
    estadoApi.textContent = "CARGANDO DISCOGRAFÍA DESDE LA API...";
    btnIniciar.disabled = true;

    let catalogo = [];

    for (const proyecto of PROYECTOS) {
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(proyecto.terminoBusqueda)}&entity=song&country=AR&limit=25`;
        const respuesta = await fetchConTimeout(url);

        // Verifica que el servidor haya respondido con un código HTTP exitoso (200-299)
        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status} al consultar ${proyecto.nombre}`);
        }

        // Procesa el cuerpo de la respuesta en formato JSON
        const datos = await respuesta.json();

        // Contempla ausencia o formato inesperado de datos en el JSON recibido
        if (!datos || !Array.isArray(datos.results) || datos.results.length === 0) {
            continue;
        }

        // Filtra resultados válidos pertenecientes realmente a los proyectos de Charly
        const cancionesValidas = datos.results.filter(function (item) {
            const artista = (item.artistName || "").toLowerCase();
            const coincideArtista =
                artista.includes(proyecto.artistaEsperado) ||
                artista.includes(proyecto.terminoBusqueda.toLowerCase());

            return coincideArtista && item.trackName && item.collectionName && item.releaseDate;
        });

        // Transforma cada objeto crudo de la API en la estructura que consume la trivia
        cancionesValidas.forEach(function (item) {
            const anioLanzamiento = new Date(item.releaseDate).getFullYear();

            // Descarta fechas inválidas en caso de datos corruptos
            if (!isNaN(anioLanzamiento)) {
                catalogo.push({
                    cancion: limpiarTitulo(item.trackName),
                    disco: limpiarTitulo(item.collectionName),
                    anio: anioLanzamiento,
                    etapa: proyecto.nombre,
                    audio: item.previewUrl || null
                });
            }
        });
    }

    // Elimina canciones duplicadas por título
    const vistos = new Set();
    catalogo = catalogo.filter(function (item) {
        const clave = item.cancion.toLowerCase();
        if (vistos.has(clave)) return false;
        vistos.add(clave);
        return true;
    });

    btnIniciar.disabled = false;
    estadoApi.textContent = "";
    return catalogo;
}

// Limpia etiquetas adicionales de los títulos de iTunes como "(Remasterizado)" o "[En Vivo]"
function limpiarTitulo(texto) {
    return texto.replace(/\s*\(Remasterizado.*?\)|\s*\[.*?\]/gi, "").trim();
}


// =====================================
// GENERADOR DE PREGUNTAS DINÁMICAS
// =====================================

// Mezcla aleatoriamente un arreglo mediante el algoritmo Fisher-Yates
function mezclar(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

// Genera 10 preguntas variadas a partir del catálogo transformado de la API
function generarPreguntas(catalogo) {
    const muestra = mezclar(catalogo).slice(0, TOTAL_PREGUNTAS);
    const todosLosDiscos = [...new Set(catalogo.map(function (c) { return c.disco; }))];
    const todasLasCanciones = [...new Set(catalogo.map(function (c) { return c.cancion; }))];
    const todasLasEtapas = PROYECTOS.map(function (p) { return p.nombre; });

    return muestra.map(function (item, idx) {
        const tipo = idx % 4;

        // Tipo 0: Adivinar la canción escuchando el fragmento de audio de la API
        if (tipo === 0 && item.audio && todasLasCanciones.length >= 4) {
            const distractores = mezclar(
                todasLasCanciones.filter(function (c) { return c !== item.cancion; })
            ).slice(0, 3);

            return {
                categoria: `${item.etapa.toUpperCase()} · AUDIO`,
                pregunta: "¿Qué canción de Charly está sonando?",
                audio: item.audio,
                correcta: item.cancion,
                opciones: mezclar([item.cancion, ...distractores])
            };
        }

        // Tipo 1: Adivinar a qué álbum pertenece la canción
        if (tipo === 1 && todosLosDiscos.length >= 4) {
            const distractores = mezclar(
                todosLosDiscos.filter(function (d) { return d !== item.disco; })
            ).slice(0, 3);

            return {
                categoria: `${item.etapa.toUpperCase()} · ÁLBUMES`,
                pregunta: `¿En qué álbum aparece la canción "${item.cancion}"?`,
                audio: null,
                correcta: item.disco,
                opciones: mezclar([item.disco, ...distractores])
            };
        }

        // Tipo 2: Adivinar a qué proyecto/banda pertenece
        if (tipo === 2) {
            return {
                categoria: "ETAPAS MUSICALES",
                pregunta: `¿A qué proyecto de Charly García pertenece "${item.cancion}"?`,
                audio: null,
                correcta: item.etapa,
                opciones: mezclar(todasLasEtapas)
            };
        }

        // Tipo 3: Adivinar el año de lanzamiento
        const aniosFalsos = new Set();
        while (aniosFalsos.size < 3) {
            const variacion = Math.floor(Math.random() * 9) - 4;
            const candidato = item.anio + variacion;
            if (candidato !== item.anio && candidato >= 1972 && candidato <= 2024) {
                aniosFalsos.add(String(candidato));
            }
        }

        return {
            categoria: `${item.etapa.toUpperCase()} · CRONOLOGÍA`,
            pregunta: `¿En qué año se publicó "${item.cancion}" (del álbum ${item.disco})?`,
            audio: null,
            correcta: String(item.anio),
            opciones: mezclar([String(item.anio), ...aniosFalsos])
        };
    });
}


// =====================================
// FLUJO DEL JUEGO
// =====================================

btnIniciar.addEventListener("click", async function () {
    try {
        const catalogo = await obtenerCancionesDesdeAPI();

        // Manejo explícito de ausencia de datos suficientes para jugar
        if (catalogo.length < 6) {
            estadoApi.textContent = "La API no devolvió suficientes canciones para armar la trivia. Intentá de nuevo en unos segundos.";
            return;
        }

        preguntas = generarPreguntas(catalogo);
        indiceActual = 0;
        puntaje = 0;

        pantallaInicio.style.display = "none";
        pantallaResultado.style.display = "none";
        pantallaJuego.style.display = "block";

        mostrarPregunta();
    } catch (error) {
        // Diferencia entre falta de respuesta por timeout y otros errores de conexión/API
        if (error.name === "AbortError") {
            estadoApi.textContent = "La API tardó demasiado en responder. Verificá tu conexión e intentá nuevamente.";
        } else {
            estadoApi.textContent = "Error al conectar con la API de iTunes. Verificá tu conexión o abrí el proyecto con un servidor local.";
        }
        btnIniciar.disabled = false;
    }
});

function mostrarPregunta() {
    const actual = preguntas[indiceActual];

    textoProgreso.textContent = `PREGUNTA ${indiceActual + 1} / ${preguntas.length}`;
    textoPuntaje.textContent = `PUNTAJE: ${puntaje}`;
    barraRelleno.style.width = `${((indiceActual + 1) / preguntas.length) * 100}%`;

    etiquetaCategoria.textContent = actual.categoria;
    textoPregunta.textContent = actual.pregunta;

    // Manejo de audio y error si el enlace MP3 de la API falla al reproducirse
    reproductorAudio.pause();
    if (actual.audio) {
        reproductorAudio.src = actual.audio;
        contenedorAudio.style.display = "block";
        reproductorAudio.onerror = function () {
            contenedorAudio.style.display = "none";
        };
    } else {
        reproductorAudio.removeAttribute("src");
        contenedorAudio.style.display = "none";
    }

    contenedorOpciones.innerHTML = "";
    contenedorFeedback.style.display = "none";

    actual.opciones.forEach(function (opcion) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.classList.add("opcion-btn");
        boton.textContent = opcion;

        boton.addEventListener("click", function () {
            evaluarRespuesta(boton, opcion, actual.correcta);
        });

        contenedorOpciones.appendChild(boton);
    });
}

function evaluarRespuesta(botonElegido, respuestaUsuario, respuestaCorrecta) {
    const todosLosBotones = contenedorOpciones.querySelectorAll(".opcion-btn");
    todosLosBotones.forEach(function (b) {
        b.disabled = true;
        if (b.textContent === respuestaCorrecta) {
            b.classList.add("correcta");
        }
    });

    if (respuestaUsuario === respuestaCorrecta) {
        puntaje += 100;
        textoPuntaje.textContent = `PUNTAJE: ${puntaje}`;
        textoFeedback.textContent = "¡CORRECTO! Seguís en sintonía.";
        textoFeedback.style.color = "#8bd69b";
    } else {
        botonElegido.classList.add("incorrecta");
        textoFeedback.textContent = `INCORRECTO. La respuesta era: ${respuestaCorrecta}.`;
        textoFeedback.style.color = "#ff7770";
    }

    contenedorFeedback.style.display = "flex";
}

btnSiguiente.addEventListener("click", function () {
    reproductorAudio.pause();
    indiceActual++;

    if (indiceActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultadoFinal();
    }
});

function mostrarResultadoFinal() {
    pantallaJuego.style.display = "none";
    pantallaResultado.style.display = "block";

    const maximo = preguntas.length * 100;
    puntajeFinal.textContent = `${puntaje} / ${maximo} PTS`;

    if (puntaje >= 800) {
        tituloResultado.textContent = "SAY NO MORE.";
        mensajeResultado.textContent = "Conocés cada etapa, disco y acorde de la obra de Charly García.";
    } else if (puntaje >= 500) {
        tituloResultado.textContent = "BUEN OÍDO ROCKERO.";
        mensajeResultado.textContent = "Tenés un gran recorrido por sus bandas y discos, pero todavía quedan joyas por descubrir.";
    } else {
        tituloResultado.textContent = "A REPASAR LOS DISCOS.";
        mensajeResultado.textContent = "Date una vuelta por la sección de Discografía y volvé a intentarlo.";
    }
}

btnReiniciar.addEventListener("click", function () {
    reproductorAudio.pause();
    pantallaResultado.style.display = "none";
    pantallaInicio.style.display = "block";
});