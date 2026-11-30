// =====================================
// CONFIGURACIÓN DE PROYECTOS Y API
// =====================================

// Define un arreglo constante con las 4 etapas musicales de Charly García a consultar
const PROYECTOS = [
    // Abre el primer objeto de configuración (Sui Generis)
    {
        // Nombre legible que se mostrará en pantalla y en las opciones
        nombre: "Sui Generis",
        // Texto sin tildes que se enviará como parámetro de búsqueda a la API
        terminoBusqueda: "Sui Generis",
        // Texto en minúsculas para validar que el artista devuelto coincida
        artistaEsperado: "sui generis"
    // Cierra el primer objeto y lo separa con una coma
    },
    // Abre el segundo objeto de configuración (La Máquina de Hacer Pájaros)
    {
        // Nombre oficial de la banda para mostrar al usuario
        nombre: "La Máquina de Hacer Pájaros",
        // Término limpio de caracteres especiales para la URL de consulta
        terminoBusqueda: "La Maquina de Hacer Pajaros",
        // Subcadena esperada dentro del nombre del artista en la respuesta JSON
        artistaEsperado: "máquina de hacer pájaros"
    // Cierra el segundo objeto
    },
    // Abre el tercer objeto de configuración (Serú Girán)
    {
        // Nombre oficial de la banda
        nombre: "Serú Girán",
        // Término de búsqueda sin tildes para la petición HTTP
        terminoBusqueda: "Seru Giran",
        // Texto esperado para filtrar coincidencias reales de Serú Girán
        artistaEsperado: "serú girán"
    // Cierra el tercer objeto
    },
    // Abre el cuarto objeto de configuración (etapa solista)
    {
        // Nombre del artista solista
        nombre: "Charly García",
        // Término de búsqueda sin tilde para la API
        terminoBusqueda: "Charly Garcia",
        // Texto esperado para validar la autoría de las canciones
        artistaEsperado: "charly garcía"
    // Cierra el cuarto objeto
    }
// Cierra el arreglo PROYECTOS
];

// Establece en 10 la cantidad fija de preguntas por partida
const TOTAL_PREGUNTAS = 10;
// Define el tiempo límite de espera (8000 milisegundos = 8 segundos) para abortar la API
const TIMEOUT_API_MS = 8000;


// =====================================
// ELEMENTOS DEL DOM
// =====================================

// Captura el contenedor de la pantalla inicial de bienvenida
const pantallaInicio = document.querySelector("#trivia-inicio");
// Captura el contenedor principal donde se desarrolla el juego
const pantallaJuego = document.querySelector("#trivia-juego");
// Captura el contenedor de la pantalla final de resultados
const pantallaResultado = document.querySelector("#trivia-resultado");

// Captura el botón que dispara la carga de la API y comienza la partida
const btnIniciar = document.querySelector("#btn-iniciar");
// Captura el elemento de texto donde se informan estados de carga o errores
const estadoApi = document.querySelector("#estado-api");

// Captura el indicador textual del número de pregunta actual (ej. "PREGUNTA 1 / 10")
const textoProgreso = document.querySelector("#trivia-progreso");
// Captura el indicador textual del puntaje acumulado del jugador
const textoPuntaje = document.querySelector("#trivia-puntaje");
// Captura la barra visual interna que crece según el avance de la trivia
const barraRelleno = document.querySelector("#trivia-barra-relleno");

// Captura la etiqueta que muestra la categoría de la pregunta (ej. "AUDIO", "ÁLBUMES")
const etiquetaCategoria = document.querySelector("#pregunta-categoria");
// Captura el encabezado o párrafo donde se escribe el enunciado de la pregunta
const textoPregunta = document.querySelector("#pregunta-texto");
// Captura el bloque contenedor del reproductor de audio (para mostrarlo u ocultarlo)
const contenedorAudio = document.querySelector("#pregunta-audio-contenedor");
// Captura la etiqueta HTML <audio> encargada de reproducir los fragmentos de iTunes
const reproductorAudio = document.querySelector("#pregunta-audio");
// Captura el contenedor donde se inyectarán dinámicamente los 4 botones de respuesta
const contenedorOpciones = document.querySelector("#trivia-opciones");

// Captura el bloque que muestra si la respuesta fue correcta o incorrecta
const contenedorFeedback = document.querySelector("#trivia-feedback");
// Captura el texto específico del mensaje de devolución tras responder
const textoFeedback = document.querySelector("#feedback-texto");
// Captura el botón para avanzar a la siguiente pregunta
const btnSiguiente = document.querySelector("#btn-siguiente");

// Captura el título de rango obtenido al finalizar (ej. "SAY NO MORE.")
const tituloResultado = document.querySelector("#resultado-titulo");
// Captura el elemento donde se muestra el puntaje final numérico
const puntajeFinal = document.querySelector("#resultado-puntaje");
// Captura el párrafo descriptivo que acompaña el resultado final
const mensajeResultado = document.querySelector("#resultado-mensaje");
// Captura el botón para volver al inicio y jugar otra vez
const btnReiniciar = document.querySelector("#btn-reiniciar");


// =====================================
// ESTADO DE LA TRIVIA
// =====================================

// Inicializa un arreglo vacío que almacenará las 10 preguntas generadas
let preguntas = [];
// Lleva la cuenta de en qué posición del arreglo de preguntas está el usuario (empieza en 0)
let indiceActual = 0;
// Almacena los puntos acumulados durante la partida (empieza en 0)
let puntaje = 0;


// =====================================
// CONSULTA A LA API DE ITUNES
// =====================================

// Declara una función asíncrona que ejecuta un fetch con límite de tiempo
async function fetchConTimeout(url) {
    // Crea una instancia de AbortController para poder cancelar la petición si tarda mucho
    const controlador = new AbortController();
    // Programa un temporizador que ejecutará controlador.abort() al cumplirse los 8 segundos
    const temporizador = setTimeout(function () {
        // Interrumpe forzadamente la solicitud de red asociada a este controlador
        controlador.abort();
    // Indica el tiempo de espera en milisegundos y cierra el setTimeout
    }, TIMEOUT_API_MS);

    // Inicia un bloque try para intentar realizar la petición HTTP
    try {
        // Espera la respuesta de fetch vinculando la señal de cancelación del controlador
        const respuesta = await fetch(url, { signal: controlador.signal });
        // Devuelve el objeto Response si la petición terminó antes del timeout
        return respuesta;
    // El bloque finally se ejecuta siempre, tanto si la petición tuvo éxito como si falló
    } finally {
        // Limpia y cancela el temporizador para liberar memoria y evitar ejecuciones residuales
        clearTimeout(temporizador);
    // Cierra el bloque finally
    }
// Cierra la función fetchConTimeout
}

// Declara la función asíncrona principal que recopila y limpia las canciones desde iTunes
async function obtenerCancionesDesdeAPI() {
    // Muestra un mensaje de espera en la interfaz mientras se descargan los datos
    estadoApi.textContent = "CARGANDO DISCOGRAFÍA DESDE LA API...";
    // Deshabilita el botón de inicio para evitar que el usuario haga múltiples clics seguidos
    btnIniciar.disabled = true;

    // Crea un arreglo vacío donde se irán acumulando todas las canciones válidas
    let catalogo = [];

    // Recorre uno por uno cada objeto definido en la constante PROYECTOS
    for (const proyecto of PROYECTOS) {
        // Construye la URL de búsqueda en la tienda de Argentina (country=AR) pidiendo hasta 25 canciones
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(proyecto.terminoBusqueda)}&entity=song&country=AR&limit=25`;
        // Llama a fetchConTimeout y espera la respuesta del servidor de Apple
        const respuesta = await fetchConTimeout(url);

        // Comprueba si el código de estado HTTP NO está en el rango exitoso (200-299)
        if (!respuesta.ok) {
            // Lanza un error manual con el código HTTP para que sea capturado por el try/catch principal
            throw new Error(`Error HTTP ${respuesta.status} al consultar ${proyecto.nombre}`);
        // Cierra la validación de respuesta HTTP
        }

        // Convierte el cuerpo de la respuesta de texto JSON a un objeto manipulable de JavaScript
        const datos = await respuesta.json();

        // Verifica si la respuesta está vacía, si results no es un arreglo o si tiene 0 elementos
        if (!datos || !Array.isArray(datos.results) || datos.results.length === 0) {
            // Salta a la siguiente iteración del bucle for sin procesar este proyecto
            continue;
        // Cierra la validación de estructura de datos
        }

        // Filtra el arreglo results para quedarse únicamente con canciones legítimas del proyecto
        const cancionesValidas = datos.results.filter(function (item) {
            // Obtiene el nombre del artista en minúsculas (o cadena vacía si es null/undefined)
            const artista = (item.artistName || "").toLowerCase();
            // Comprueba si el artista contiene el nombre esperado (con o sin tildes)
            const coincideArtista =
                artista.includes(proyecto.artistaEsperado) ||
                artista.includes(proyecto.terminoBusqueda.toLowerCase());

            // Devuelve true solo si coincide el artista y además existen título, álbum y fecha
            return coincideArtista && item.trackName && item.collectionName && item.releaseDate;
        // Cierra el método filter
        });

        // Recorre cada canción validada para adaptarla al formato interno de la trivia
        cancionesValidas.forEach(function (item) {
            // Extrae el año numérico (4 dígitos) a partir de la fecha ISO de lanzamiento
            const anioLanzamiento = new Date(item.releaseDate).getFullYear();

            // Verifica que el año extraído sea un número válido (descarta fechas corruptas)
            if (!isNaN(anioLanzamiento)) {
                // Agrega un nuevo objeto normalizado al arreglo catalogo
                catalogo.push({
                    // Guarda el nombre de la canción limpio de etiquetas extra
                    cancion: limpiarTitulo(item.trackName),
                    // Guarda el nombre del álbum limpio de etiquetas extra
                    disco: limpiarTitulo(item.collectionName),
                    // Guarda el año de lanzamiento como número entero
                    anio: anioLanzamiento,
                    // Guarda el nombre de la etapa musical correspondiente al bucle actual
                    etapa: proyecto.nombre,
                    // Guarda la URL del adelanto de audio de 30 segundos o null si no tiene
                    audio: item.previewUrl || null
                // Cierra el objeto insertado en push
                });
            // Cierra la validación de año numérico
            }
        // Cierra el bucle forEach
        });
    // Cierra el bucle for...of de PROYECTOS
    }

    // Crea un conjunto (Set) para registrar títulos de canciones ya agregados y evitar repetidos
    const vistos = new Set();
    // Reasigna catalogo filtrando las canciones cuyo título ya exista en el Set
    catalogo = catalogo.filter(function (item) {
        // Convierte el título de la canción a minúsculas para comparar sin distinguir mayúsculas
        const clave = item.cancion.toLowerCase();
        // Si el título ya fue registrado previamente, descarta este elemento devolviendo false
        if (vistos.has(clave)) return false;
        // Si es nuevo, lo registra en el Set de vistos
        vistos.add(clave);
        // Mantiene la canción en el catálogo final devolviendo true
        return true;
    // Cierra el filter de deduplicación
    });

    // Vuelve a habilitar el botón de inicio una vez finalizada la carga
    btnIniciar.disabled = false;
    // Borra el mensaje de "CARGANDO DISCOGRAFÍA..." de la pantalla
    estadoApi.textContent = "";
    // Devuelve el catálogo completo, limpio y sin duplicados
    return catalogo;
// Cierra la función obtenerCancionesDesdeAPI
}

// Declara una función auxiliar que limpia textos adicionales en nombres de temas y discos
function limpiarTitulo(texto) {
    // Usa una expresión regular para borrar "(Remasterizado...)" o "[En Vivo]" y recorta espacios
    return texto.replace(/\s*\(Remasterizado.*?\)|\s*\[.*?\]/gi, "").trim();
// Cierra la función limpiarTitulo
}


// =====================================
// GENERADOR DE PREGUNTAS DINÁMICAS
// =====================================

// Declara una función que desordena aleatoriamente un arreglo sin modificar el original
function mezclar(array) {
    // Crea una copia superficial del arreglo recibido usando el operador spread (...)
    const copia = [...array];
    // Recorre el arreglo desde el último elemento hasta el segundo (algoritmo Fisher-Yates)
    for (let i = copia.length - 1; i > 0; i--) {
        // Genera un índice aleatorio entero entre 0 e i (inclusive)
        const j = Math.floor(Math.random() * (i + 1));
        // Intercambia de posición el elemento en i con el elemento en j mediante desestructuración
        [copia[i], copia[j]] = [copia[j], copia[i]];
    // Cierra el bucle for
    }
    // Devuelve la copia ya mezclada al azar
    return copia;
// Cierra la función mezclar
}

// Declara la función que fabrica las 10 preguntas variadas usando el catálogo de la API
function generarPreguntas(catalogo) {
    // Mezcla todo el catálogo y toma solo los primeros 10 elementos (TOTAL_PREGUNTAS)
    const muestra = mezclar(catalogo).slice(0, TOTAL_PREGUNTAS);
    // Extrae una lista de nombres únicos de todos los discos disponibles en el catálogo
    const todosLosDiscos = [...new Set(catalogo.map(function (c) { return c.disco; }))];
    // Extrae una lista de nombres únicos de todas las canciones disponibles en el catálogo
    const todasLasCanciones = [...new Set(catalogo.map(function (c) { return c.cancion; }))];
    // Obtiene un arreglo con los 4 nombres de proyectos/bandas configurados
    const todasLasEtapas = PROYECTOS.map(function (p) { return p.nombre; });

    // Transforma cada una de las 10 canciones seleccionadas en un objeto de pregunta
    return muestra.map(function (item, idx) {
        // Calcula el resto de dividir el índice entre 4 (da 0, 1, 2 o 3) para alternar formatos
        const tipo = idx % 4;

        // Si toca tipo 0, la canción tiene enlace de audio y hay al menos 4 canciones distintas:
        if (tipo === 0 && item.audio && todasLasCanciones.length >= 4) {
            // Filtra canciones distintas a la correcta, las mezcla y toma 3 opciones falsas
            const distractores = mezclar(
                todasLasCanciones.filter(function (c) { return c !== item.cancion; })
            ).slice(0, 3);

            // Devuelve el objeto de pregunta de tipo reconocimiento auditivo
            return {
                // Arma la etiqueta de categoría con el nombre de la banda en mayúsculas
                categoria: `${item.etapa.toUpperCase()} · AUDIO`,
                // Define el enunciado de la consigna
                pregunta: "¿Qué canción de Charly está sonando?",
                // Incluye la URL del fragmento MP3 para reproducir
                audio: item.audio,
                // Define cuál es el título correcto
                correcta: item.cancion,
                // Mezcla la respuesta correcta junto con los 3 distractores
                opciones: mezclar([item.cancion, ...distractores])
            // Cierra el objeto devuelto para tipo 0
            };
        // Cierra el bloque if de tipo 0
        }

        // Si toca tipo 1 (o cayó aquí porque tipo 0 no tenía audio) y hay al menos 4 álbumes:
        if (tipo === 1 && todosLosDiscos.length >= 4) {
            // Filtra álbumes distintos al correcto, los mezcla y elige 3 opciones falsas
            const distractores = mezclar(
                todosLosDiscos.filter(function (d) { return d !== item.disco; })
            ).slice(0, 3);

            // Devuelve el objeto de pregunta sobre pertenencia a un disco
            return {
                // Arma la etiqueta de categoría indicando que es sobre álbumes
                categoria: `${item.etapa.toUpperCase()} · ÁLBUMES`,
                // Inserta el nombre de la canción en la pregunta
                pregunta: `¿En qué álbum aparece la canción "${item.cancion}"?`,
                // Establece audio en null porque es una pregunta puramente textual
                audio: null,
                // Define el nombre del disco correcto
                correcta: item.disco,
                // Mezcla el disco correcto con los 3 discos distractores
                opciones: mezclar([item.disco, ...distractores])
            // Cierra el objeto devuelto para tipo 1
            };
        // Cierra el bloque if de tipo 1
        }

        // Si toca tipo 2, genera una pregunta sobre a qué banda o etapa pertenece el tema
        if (tipo === 2) {
            // Devuelve el objeto de pregunta de etapas musicales
            return {
                // Etiqueta fija de categoría
                categoria: "ETAPAS MUSICALES",
                // Consigna preguntando por el proyecto musical
                pregunta: `¿A qué proyecto de Charly García pertenece "${item.cancion}"?`,
                // Sin pista de audio
                audio: null,
                // La respuesta correcta es la etapa asociada a esa canción
                correcta: item.etapa,
                // Mezcla los 4 proyectos (Sui Generis, La Máquina, Serú Girán, Charly García)
                opciones: mezclar(todasLasEtapas)
            // Cierra el objeto devuelto para tipo 2
            };
        // Cierra el bloque if de tipo 2
        }

        // Si llega aquí (tipo 3 o respaldo), genera una pregunta cronológica sobre el año
        // Crea un Set vacío para guardar 3 años incorrectos sin que se repitan
        const aniosFalsos = new Set();
        // Repite el bucle hasta conseguir exactamente 3 años distractores distintos
        while (aniosFalsos.size < 3) {
            // Genera un número entero aleatorio entre -4 y +4 años de diferencia
            const variacion = Math.floor(Math.random() * 9) - 4;
            // Suma la variación al año real de la canción para crear un año candidato
            const candidato = item.anio + variacion;
            // Valida que no sea igual al año real y que esté dentro del rango histórico (1972-2024)
            if (candidato !== item.anio && candidato >= 1972 && candidato <= 2024) {
                // Convierte el año candidato a texto y lo agrega al Set
                aniosFalsos.add(String(candidato));
            // Cierra la validación del año candidato
            }
        // Cierra el bucle while
        }

        // Devuelve el objeto de pregunta de tipo cronología
        return {
            // Etiqueta de categoría con la etapa y "CRONOLOGÍA"
            categoria: `${item.etapa.toUpperCase()} · CRONOLOGÍA`,
            // Enunciado mencionando la canción y su álbum
            pregunta: `¿En qué año se publicó "${item.cancion}" (del álbum ${item.disco})?`,
            // Sin audio
            audio: null,
            // Convierte el año correcto a cadena de texto para compararlo luego con el botón
            correcta: String(item.anio),
            // Mezcla el año correcto con los 3 años falsos generados
            opciones: mezclar([String(item.anio), ...aniosFalsos])
        // Cierra el objeto devuelto para tipo 3
        };
    // Cierra la función map
    });
// Cierra la función generarPreguntas
}


// =====================================
// FLUJO DEL JUEGO
// =====================================

// Escucha el evento clic en el botón "Iniciar" y ejecuta una función asíncrona
btnIniciar.addEventListener("click", async function () {
    // Abre un bloque try para controlar posibles fallos de red o de datos de la API
    try {
        // Llama a la API y espera a recibir el catálogo procesado de canciones
        const catalogo = await obtenerCancionesDesdeAPI();

        // Verifica si se obtuvieron menos de 6 canciones (insuficientes para armar opciones)
        if (catalogo.length < 6) {
            // Informa al usuario en pantalla que no hubo datos suficientes
            estadoApi.textContent = "La API no devolvió suficientes canciones para armar la trivia. Intentá de nuevo en unos segundos.";
            // Detiene la ejecución de la función para no iniciar una partida rota
            return;
        // Cierra la validación de cantidad mínima
        }

        // Genera el arreglo con las 10 preguntas de la partida
        preguntas = generarPreguntas(catalogo);
        // Reinicia el contador de pregunta actual a la primera (índice 0)
        indiceActual = 0;
        // Reinicia el puntaje del jugador a 0
        puntaje = 0;

        // Oculta la pantalla de bienvenida
        pantallaInicio.style.display = "none";
        // Oculta la pantalla de resultados (por si venía de una partida anterior)
        pantallaResultado.style.display = "none";
        // Muestra la pantalla principal de juego
        pantallaJuego.style.display = "block";

        // Dibuja la primera pregunta en pantalla
        mostrarPregunta();
    // Captura cualquier error lanzado durante la consulta o generación
    } catch (error) {
        // Comprueba si el error fue causado por el AbortController al vencer los 8 segundos
        if (error.name === "AbortError") {
            // Muestra un mensaje específico indicando que el servidor tardó demasiado
            estadoApi.textContent = "La API tardó demasiado en responder. Verificá tu conexión e intentá nuevamente.";
        // Si fue otro tipo de error (sin internet, bloqueo CORS, fallo HTTP, etc.):
        } else {
            // Muestra un mensaje general de error de conexión
            estadoApi.textContent = "Error al conectar con la API de iTunes. Verificá tu conexión o abrí el proyecto con un servidor local.";
        // Cierra el bloque if/else de errores
        }
        // Rehabilita el botón de inicio para que el usuario pueda reintentar
        btnIniciar.disabled = false;
    // Cierra el bloque catch
    }
// Cierra el listener de btnIniciar
});

// Declara la función encargada de renderizar en el DOM la pregunta actual
function mostrarPregunta() {
    // Obtiene el objeto de la pregunta correspondiente al índice actual
    const actual = preguntas[indiceActual];

    // Actualiza el texto de progreso (sumando 1 porque los índices empiezan en 0)
    textoProgreso.textContent = `PREGUNTA ${indiceActual + 1} / ${preguntas.length}`;
    // Actualiza el marcador de puntaje en pantalla
    textoPuntaje.textContent = `PUNTAJE: ${puntaje}`;
    // Calcula el porcentaje de avance y ajusta el ancho de la barra de progreso
    barraRelleno.style.width = `${((indiceActual + 1) / preguntas.length) * 100}%`;

    // Muestra la categoría de la pregunta actual
    etiquetaCategoria.textContent = actual.categoria;
    // Muestra el texto de la pregunta actual
    textoPregunta.textContent = actual.pregunta;

    // Detiene cualquier audio que haya quedado reproduciéndose de la pregunta anterior
    reproductorAudio.pause();
    // Comprueba si la pregunta actual incluye una URL de fragmento musical
    if (actual.audio) {
        // Asigna la URL del MP3 al reproductor de audio
        reproductorAudio.src = actual.audio;
        // Hace visible el contenedor del reproductor en la interfaz
        contenedorAudio.style.display = "block";
        // Define qué hacer si el archivo de audio falla al cargarse desde los servidores de Apple
        reproductorAudio.onerror = function () {
            // Oculta el reproductor roto para no entorpecer la interfaz
            contenedorAudio.style.display = "none";
        // Cierra el manejador onerror
        };
    // Si la pregunta no lleva audio:
    } else {
        // Elimina el atributo src para descargar el audio previo de memoria
        reproductorAudio.removeAttribute("src");
        // Oculta el contenedor del reproductor
        contenedorAudio.style.display = "none";
    // Cierra el bloque if/else de audio
    }

    // Vacía los botones de opciones de la pregunta anterior
    contenedorOpciones.innerHTML = "";
    // Oculta el cartel de feedback hasta que el usuario elija una respuesta
    contenedorFeedback.style.display = "none";

    // Recorre las 4 opciones mezcladas de la pregunta actual
    actual.opciones.forEach(function (opcion) {
        // Crea un nuevo elemento <button> en memoria
        const boton = document.createElement("button");
        // Le asigna type="button" para evitar envíos accidentales si estuviera en un formulario
        boton.type = "button";
        // Le agrega la clase CSS "opcion-btn" para darle estilo
        boton.classList.add("opcion-btn");
        // Escribe el texto de la opción dentro del botón
        boton.textContent = opcion;

        // Agrega un evento clic al botón que evaluará si esa opción es la correcta
        boton.addEventListener("click", function () {
            // Llama a evaluarRespuesta pasando el botón pulsado, su texto y la respuesta correcta
            evaluarRespuesta(boton, opcion, actual.correcta);
        // Cierra el listener del botón de opción
        });

        // Inserta el botón ya configurado dentro del contenedor en el HTML
        contenedorOpciones.appendChild(boton);
    // Cierra el bucle forEach de opciones
    });
// Cierra la función mostrarPregunta
}

// Declara la función que verifica la elección del usuario, bloquea botones y suma puntos
function evaluarRespuesta(botonElegido, respuestaUsuario, respuestaCorrecta) {
    // Selecciona todos los botones de opción presentes en pantalla
    const todosLosBotones = contenedorOpciones.querySelectorAll(".opcion-btn");
    // Recorre cada botón para deshabilitarlo y revelar cuál era el correcto
    todosLosBotones.forEach(function (b) {
        // Desactiva el botón para impedir que el usuario cambie su respuesta
        b.disabled = true;
        // Si el texto de este botón coincide con la respuesta correcta:
        if (b.textContent === respuestaCorrecta) {
            // Le añade la clase CSS "correcta" para resaltarlo en verde
            b.classList.add("correcta");
        // Cierra el if
        }
    // Cierra el bucle forEach
    });

    // Compara si la opción elegida por el jugador es igual a la respuesta correcta
    if (respuestaUsuario === respuestaCorrecta) {
        // Suma 100 puntos al marcador
        puntaje += 100;
        // Actualiza inmediatamente el puntaje visible en pantalla
        textoPuntaje.textContent = `PUNTAJE: ${puntaje}`;
        // Establece el mensaje de acierto
        textoFeedback.textContent = "¡CORRECTO! Seguís en sintonía.";
        // Pinta el texto de devolución en tono verde claro
        textoFeedback.style.color = "#8bd69b";
    // Si el jugador se equivocó:
    } else {
        // Le añade la clase CSS "incorrecta" al botón que presionó para marcarlo en rojo
        botonElegido.classList.add("incorrecta");
        // Muestra un mensaje indicando cuál era la opción correcta
        textoFeedback.textContent = `INCORRECTO. La respuesta era: ${respuestaCorrecta}.`;
        // Pinta el texto de devolución en tono rojo claro
        textoFeedback.style.color = "#ff7770";
    // Cierra el bloque if/else de evaluación
    }

    // Hace visible el contenedor con el feedback y el botón "Siguiente"
    contenedorFeedback.style.display = "flex";
// Cierra la función evaluarRespuesta
}

// Escucha el evento clic en el botón "Siguiente" para avanzar en la trivia
btnSiguiente.addEventListener("click", function () {
    // Pausa el audio por si seguía sonando al pasar de pregunta
    reproductorAudio.pause();
    // Incrementa en 1 el índice de la pregunta actual
    indiceActual++;

    // Comprueba si todavía quedan preguntas por responder en el arreglo
    if (indiceActual < preguntas.length) {
        // Muestra la siguiente pregunta
        mostrarPregunta();
    // Si ya se respondieron todas las preguntas:
    } else {
        // Muestra la pantalla con el puntaje y diagnóstico final
        mostrarResultadoFinal();
    // Cierra el bloque if/else
    }
// Cierra el listener de btnSiguiente
});

// Declara la función que oculta el juego y presenta el resumen final al terminar
function mostrarResultadoFinal() {
    // Oculta la pantalla de preguntas
    pantallaJuego.style.display = "none";
    // Muestra la pantalla de resultado final
    pantallaResultado.style.display = "block";

    // Calcula el puntaje máximo posible multiplicando el total de preguntas por 100
    const maximo = preguntas.length * 100;
    // Escribe el puntaje obtenido sobre el máximo posible (ej. "800 / 1000 PTS")
    puntajeFinal.textContent = `${puntaje} / ${maximo} PTS`;

    // Evalúa el desempeño si obtuvo 800 puntos o más (8 o más aciertos)
    if (puntaje >= 800) {
        // Asigna el título de máximo nivel
        tituloResultado.textContent = "SAY NO MORE.";
        // Asigna el mensaje de felicitación correspondiente
        mensajeResultado.textContent = "Conocés cada etapa, disco y acorde de la obra de Charly García.";
    // Evalúa el desempeño si obtuvo entre 500 y 700 puntos
    } else if (puntaje >= 500) {
        // Asigna el título de nivel intermedio
        tituloResultado.textContent = "BUEN OÍDO ROCKERO.";
        // Asigna el mensaje intermedio
        mensajeResultado.textContent = "Tenés un gran recorrido por sus bandas y discos, pero todavía quedan joyas por descubrir.";
    // Si obtuvo menos de 500 puntos:
    } else {
        // Asigna el título de nivel inicial
        tituloResultado.textContent = "A REPASAR LOS DISCOS.";
        // Invita al usuario a revisar la sección de discografía del sitio
        mensajeResultado.textContent = "Date una vuelta por la sección de Discografía y volvé a intentarlo.";
    // Cierra la evaluación de rangos de puntaje
    }
// Cierra la función mostrarResultadoFinal
}

// Escucha el evento clic en el botón "Reiniciar" de la pantalla final
btnReiniciar.addEventListener("click", function () {
    // Asegura que el reproductor de audio quede detenido
    reproductorAudio.pause();
    // Oculta la pantalla de resultados
    pantallaResultado.style.display = "none";
    // Vuelve a mostrar la pantalla de inicio para comenzar una nueva partida
    pantallaInicio.style.display = "block";
// Cierra el listener de btnReiniciar
});