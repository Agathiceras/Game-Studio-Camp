/* =====================================================================
   GAME STUDIO CAMP IA [2321] · TUTOR TRAINING — CONTENT (Español · LatAm)
   Engine: ../assets/engine.js (Mini-courses Training v2 engine + maxTries)
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Module checks: the tutor answers ALL the questions, then checks. Only the score is
     shown (right / wrong counts), never which answer is right. 70% to pass, 3 tries.
   - Each step has three parts: exp (Explicación) · ex (Ejemplo) · you (Tu turno).
     Each step opens only when the step before is solved (checks passed, notes ticked).
   - Lesson 1 (M1L1) is studied here but evaluated in the LMS, not in this training.
   ===================================================================== */
(function(){
  // Video note, the same in every example lesson
  var VNOTE = "<b>Lee esta nota antes de ver el video.</b> Esta lección se grabó en un <b>formato diferente</b>: el tutor trabajaba con varios estudiantes al mismo tiempo, cada uno en una sala separada (breakout room). Por eso verás pausas mientras el tutor pasa de una sala a otra.<br><br>Aun así, es una muy buena guía para ver <b>cómo presentar las actividades</b> a los estudiantes, <b>cómo se ve un proyecto de ejemplo</b> y <b>cómo cerrar la lección</b>. No necesitas ver toda la grabación: mira las partes que te sirvan y toma ideas para tu propia lección.";
  var VTICK = "Leí la nota: el video es de un formato diferente y lo uso como guía para presentar las actividades, ver el proyecto de ejemplo y cerrar la lección.";
  var VHINT = "Marca la nota para abrir el siguiente paso.";
  function example(module, href, video){
    return [
      { t: "html", html: "<p>Abre la <b>primera lección de " + module + "</b> en el BO y revísala tarjeta por tarjeta, tal como la verán tus estudiantes.</p><div class=\"bolink\"><a class=\"bigbtn\" href=\"" + href + "\" target=\"_blank\" rel=\"noopener\">Abrir la Lección 1 de " + module + " en el BO ↗</a></div>" },
      { t: "html", html: "<p><b>Una lección de ejemplo</b></p>" },
      { t: "callout", kind: "warn", e: "⚠️", html: VNOTE },
      { t: "checks", items: [VTICK], hint: VHINT },
      { t: "video", src: video, title: "Lección de ejemplo · " + module }
    ];
  }

window.EM2 = {
  id: "game-studio-camp",             // LMS training id
  lang: "es",
  title: "Game Studio Camp IA · Entrenamiento de tutores",
  chip: "Entrenamiento de tutores · Game Studio Camp",
  footer: "kodland · Entrenamiento de tutores · Game Studio Camp IA",
  passPct: 70,
  maxTries: 3,
  // Final survey → Google Sheet (same Apps Script as the other trainings; it creates the tab named in "tab")
  surveyUrl: "https://script.google.com/macros/s/AKfycbyz59venGaOX2Vh-XcC67yHGAOTv4VoUZIMEXjo1tC5uQGt8fkSJR4ieuwUJbIU5gXpcQ/exec",

  // One version only (LatAm). An empty badge hides the version chip.
  regions: {
    latam: { badge: "", name: "LatAm" }
  },

  ui: {
    stepOf: "Paso {n} de {total}",
    nextUp: "Lo que sigue",
    finish: "Terminar el entrenamiento",
    back: "← Atrás",
    next: "Continuar →",
    start: "Empecemos →",
    welcome: "Bienvenida",
    done: "Listo",
    menu: "Menú",
    menuHide: "Ocultar el menú: el contenido usa toda la pantalla",
    menuShow: "Mostrar el menú",
    reviewMode: "Modo revisión",
    reviewTip: "Todos los pasos están abiertos y todas las comprobaciones ya están completas, para que revises el contenido con libertad. No se guarda nada ni se envía al LMS.",
    keyTakeaway: "Idea clave:",
    howTitle: "Todos los pasos funcionan igual",
    outcomesTitle: "Al terminar podrás:",
    secs: {
      exp: ["💡", "Explicación", "Lo que necesitas saber"],
      ex:  ["👀", "Ejemplo", "Míralo en el curso real"],
      you: ["✍️", "Tu turno", "Pruébalo tú"]
    },
    regionLine: "{badge} · {name}",
    changeVersion: "Cambiar versión",
    viewTutor: "👩‍🏫 Lo que ves tú",
    viewStudent: "🧒 Lo que ve el estudiante",
    tnLabel: "Notas del profesor",
    cardN: "Tarjeta {n}",
    lessonN: "Lección {n}",
    bonus: "Lección bonus",
    timelineHint: "Toca una lección para ver de qué se trata, su objetivo y con qué se queda cada estudiante.",
    happens: "De qué se trata",
    goal: "Objetivo de la lección",
    result: "Cada estudiante se queda con",
    openProject: "Abrir el proyecto",
    fileBox: "Suelta un archivo aquí o haz clic para subirlo",
    choose: "Elegir…",
    openBo: "Abrir {name} en el BO · curso {id}",
    idSoon: "ID pendiente",
    boRegion: "ID del curso: {id}. Compáralo con el ID del curso de tu grupo.",
    idsTitle: "El video muestra un curso de ejemplo.",
    idsText: "En tus lecciones reales, usa el ID del curso:",
    idsNote: "🔎 Compáralo siempre con el ID del curso de tu grupo antes de estudiar una lección.",
    videoSoon: "Video próximamente: el enlace se agregará aquí.",
    quizRight: "✅ ¡Correcto! ",
    quizWrong: "❌ Incorrecto. Revisa el contenido de arriba e inténtalo de nuevo.",
    wrongMark: "❌ Incorrecto",
    checkAnswers: "Revisar mis respuestas",
    answered: "{n}/{total} respondidas",
    retry: "↺ Intentar de nuevo",
    checkPass: "✅ {right} correctas · {wrong} incorrectas. ¡Muy bien, aprobaste!",
    checkFail: "❌ {right} correctas · {wrong} incorrectas. Necesitas el {pct}%. Revisa el contenido de arriba.",
    triesLeft: "Intentos restantes: {n}.",
    noTries: "🔒 Usaste tus 3 intentos. Escríbele a tu coordinador para que pueda revisar tu caso.",
    checkLocked: "🔒 Primero completa el paso de arriba.",
    checksHint: "Marca cada línea para continuar.",
    surveyTag: "Tu opinión · no hay respuestas incorrectas",
    practiceDone: "✅ {right} de {total} bien clasificadas. Arriba ves en verde lo que sí haces en cada lección y en rosa lo que elegiste y no corresponde. Repasa la lista: esta es tu rutina de calidad.",
    surveySend: "Enviar mis respuestas",
    surveyThanks: "✅ <b>¡Gracias!</b> Tus respuestas se enviaron.",
    surveyMissing: "Responde todas las preguntas marcadas para enviar.",
    surveyMulti: "Puedes elegir varias opciones.",
    surveyWrite: "Escribe tu respuesta…",
    surveyOptional: "opcional",
    surveyEmail: "Tu correo corporativo de Kodland",
    surveyEmailPh: "nombre.apellido@kodland.org",
    surveyEmailError: "Escribe tu correo corporativo de Kodland (termina en @kodland…).",
    surveyRegion: "Tu región",
    surveyRegionPh: "Elige tu región…",
    surveyRegionError: "Elige tu región.",
    lockRule: "Cada paso se abre cuando completas el paso anterior.",
    lockedNext: "Completa este paso para abrir el siguiente.",
    lockedStep: "🔒 Este paso se abre cuando completas el paso anterior.",
    startLocked: "",
    finalTitle: "¡Completaste esta parte del entrenamiento! 🎉",
    finalText: "Ahora vuelve al <b>LMS</b> para completar el entrenamiento: te espera un test corto y una parte práctica en la que estudias la Lección 1 del Módulo 1 (M1L1). ¡Muchos éxitos!",
    close: "Cerrar",
    videoOpen: "Abrir en una pestaña nueva ↗",
    zoom: "Ampliar",
    devLink: "🛠 Desarrollador",
    devAll: "Marcar todo como hecho"
  },

  intro: {
    kicker: "Curso de vacaciones · 10–14 años",
    title: "Prepárate para enseñar Game Studio Camp IA",
    lead: "Ya sabes cómo funciona una lección en el BO y cómo funciona Kodland Sparks: lo aprendiste en el entrenamiento EM core. Aquí vas a conocer el <b>Game Studio Camp</b> lección por lección. Son tres módulos y en cada uno tus estudiantes crean una parte de su propio videojuego: <b>el código, los gráficos y el sonido</b>.",
    meta: ["⏱ Unos 45 min", "6 pasos", "4 comprobaciones + 1 práctica", "1 encuesta final", "Después del entrenamiento EM core"],
    outcomes: [
      "Saber qué crean tus estudiantes en cada módulo y cómo se une todo en un solo juego",
      "Conocer las 9 lecciones: de qué se trata cada una y con qué se quedan tus estudiantes",
      "Haber revisado la primera lección de cada módulo en el BO y una lección de ejemplo",
      "Tener clara tu rutina de calidad para cada lección"
    ]
  },

  /* ================= THE COURSE: one entry per module (timelines) + the course itself ================= */
  courses: {
    camp: { icon: "🎮", name: "Game Studio Camp", bo: { latam: "2321" }, lessons: [] },
    lab: {
      icon: "🤖", name: "Kodland Lab", bo: { latam: "2321" },
      lessons: [
        { n: "1", label: "Lección 1", title: "First Launch: vibe coding con IA",
          happens: "En esta primera lección tus estudiantes descubren de qué se trata el vibe coding y qué hace un ingeniero de IA. Aprenden a escribir prompts efectivos y a convertir un pedido general, como el que haría un cliente, en un prompt detallado con el que la IA crea su primer juego de runner.",
          goal: "Escribir un buen prompt y publicar el primer juego creado con IA.",
          result: "La primera versión de su juego (V1), publicada en Kodland Sparks, con el enlace enviado en el chat de la tarea." },
        { n: "2", label: "Lección 2", title: "AI Engineering: plan, pasos y errores",
          happens: "En esta lección tus estudiantes aprenden a pensar como un ingeniero de IA. Antes de pedir código, le piden a la IA un plan y definen el MVP: la versión más simple del juego que ya funciona. Luego avanzan paso a paso, prueban cada cambio y aprenden a encontrar y corregir errores con ayuda de la IA. Así mejoran su juego y crean la segunda versión.",
          goal: "Planificar con la IA, avanzar paso a paso y corregir errores.",
          result: "La segunda versión del juego (V2), con 2 o 3 mejoras que eligió el estudiante, guardada en la ranura 2 de Kodland Sparks. La V1 sigue intacta en la ranura 1." },
        { n: "3", label: "Lección 3", title: "Lanzamiento del producto",
          happens: "En la última lección del módulo tus estudiantes descubren cómo está hecho su juego por dentro: el HTML arma la estructura, el CSS le da el estilo y el JavaScript hace que funcione. Practican con una calculadora y luego le dan a su juego una cara propia, con un héroe, un fondo y un obstáculo creados con IA.",
          goal: "Entender qué hacen HTML, CSS y JavaScript y darle al juego gráficos propios.",
          result: "Una calculadora y la tercera versión del juego (V3), con sus propias imágenes y un estilo nuevo, publicada en Kodland Sparks." }
      ]
    },
    pixel: {
      icon: "👾", name: "PixelArt Lab", bo: { latam: "2321" },
      lessons: [
        { n: "4", label: "Lección 4", title: "Moneda de recompensa",
          happens: "En esta lección tus estudiantes pasan a la parte creativa de diseño. Practican en un lienzo de 16×16 cómo crear figuras, darles color y estilizarlas al estilo Pixel Art. La primera figura que crean para su videojuego es una moneda, y al final le dan vida con un brillo animado.",
          goal: "Dibujar un objeto en Pixel Art y crear su primera animación.",
          result: "Una moneda dorada con un brillo animado, descargada como GIF y publicada en Kodland Sparks." },
        { n: "5", label: "Lección 5", title: "Personaje principal",
          happens: "Ahora tus estudiantes crean al protagonista de su juego. Imaginan quién es su héroe, qué hace y qué lo hace único, y lo dibujan en un lienzo más grande, de 64×64. Paso a paso le dan forma, color, luces y sombras, hasta tener un personaje original y fácil de reconocer.",
          goal: "Crear un héroe original, de cuerpo completo y listo para animar.",
          result: "Su héroe en Pixel Art con fondo transparente, descargado como PNG y publicado en Kodland Sparks." },
        { n: "6", label: "Lección 6", title: "Movimiento y respiración",
          happens: "En esta lección el héroe cobra vida. Tus estudiantes retoman el personaje que dibujaron en la lección anterior y lo animan cuadro por cuadro para que camine. Quien termina antes puede animarlo también respirando, como cuando un personaje espera quieto en la pantalla.",
          goal: "Animar al héroe caminando, sin perder su diseño.",
          result: "La animación de caminata de su héroe, en bucle, descargada como GIF y publicada en Kodland Sparks." }
      ]
    },
    music: {
      icon: "🎶", name: "Music Lab", bo: { latam: "2321" },
      lessons: [
        { n: "7", label: "Lección 7", title: "Música del menú",
          happens: "Empieza el módulo de música. Tus estudiantes abren Music Studio en Kodland Sparks y crean la música que suena en el menú de su juego: una melodía tranquila que se puede repetir sin cansar. La construyen poco a poco, capa por capa, cuidando que no suene sobrecargada.",
          goal: "Crear una música tranquila y repetible para el menú del juego.",
          result: "Su música de menú (menu_loop), publicada en Kodland Sparks." },
        { n: "8", label: "Lección 8", title: "Ambiente y efectos",
          happens: "Ahora tus estudiantes crean los efectos de sonido de su juego: lo que se oye al ganar una moneda, al perder o al ganar la partida. Descubren que una melodía que sube suena a éxito y una que baja suena a derrota, y crean sonidos cortos que se reconocen al instante.",
          goal: "Crear efectos de sonido que comuniquen lo que pasa en el juego.",
          result: "Tres efectos de sonido (moneda, derrota y victoria), cada uno publicado en Kodland Sparks." },
        { n: "9", label: "Lección 9", title: "Tema principal",
          happens: "En la última lección del curso tus estudiantes componen el tema principal de su juego, la música que acompaña la carrera. Es más rápida y animada que la del menú, y la construyen por capas. Al final revisan que combine con el resto de su música y sus efectos, y cierran el curso con la banda sonora completa de su juego.",
          goal: "Componer una música dinámica que combine con el resto del sonido del juego.",
          result: "El tema principal de su juego (main_runner_loop), publicado en Kodland Sparks." }
      ]
    }
  },

  steps: [
    /* ================= 1 · THE CAMP ================= */
    { id: "camp-meet", g: "🎮 El Camp", t: "Conoce el Camp", k: "6 min",
      bridge: "Empecemos por el <b>Game Studio Camp IA</b>: de qué trata y qué crean tus estudiantes.",
      exp: [
        { t: "html", html: "<div style=\"display:flex;align-items:center;gap:18px;flex-wrap:wrap;background:#1f2433;color:#fff;border-radius:18px;padding:18px 24px;margin:0 0 18px\"><div style=\"font-size:13px;letter-spacing:.06em;text-transform:uppercase;opacity:.8\">ID del curso en el BO</div><div style=\"font-family:Unbounded,Inter,sans-serif;font-size:44px;font-weight:700;line-height:1;color:#D3FF5F\">2321</div><div style=\"font-size:15px;line-height:1.5\"><b>Kodland Game Studio Camp</b><br>Compáralo siempre con el ID del curso de tu grupo.</div></div>" },
        { t: "callout", kind: "warn", e: "⚠️", html: "<b>Completa cada actividad con cuidado.</b> Si las tareas del entrenamiento no se completan correctamente, tendrás que volver a hacer el entrenamiento." },
        { t: "facts", items: ["9 lecciones · 1 por semana", "10–14 años", "Nivel inicial: sin experiencia previa", "En grupo, online", "Todo se crea en Kodland Sparks", "3 módulos · 3 lecciones cada uno"] },
        { t: "html", html: "<p>El Game Studio Camp es un curso de vacaciones en el que tus estudiantes se convierten en creadores de su propio videojuego. Primero lo programan con ayuda de la IA, después diseñan y animan a sus personajes en Pixel Art y, al final, componen la música y los sonidos que lo acompañan. Los tres módulos no son cursos sueltos: cada uno suma una parte al mismo juego de runner.</p>" },
        { t: "build", items: [
          ["🤖", "M1 · Kodland Lab (lecciones 1–3)", "En estas lecciones se crea el código de un videojuego de runner. Para esto, tus estudiantes usan la IA y aprenden qué son HTML, CSS y JavaScript."],
          ["👾", "M2 · PixelArt Lab (lecciones 4–6)", "Aquí se crean los gráficos del videojuego: una moneda, el héroe o personaje principal, y se anima su movimiento."],
          ["🎶", "M3 · Music Lab (lecciones 7–9)", "Estas son las últimas lecciones del curso. Aquí tus estudiantes crean el sonido de su videojuego: la música del menú, los efectos de cada evento y el tema principal."]
        ]}
      ],
      ex: [
        { t: "html", html: "<p><b>Qué entregan tus estudiantes en cada módulo</b>: siempre un enlace a su proyecto publicado en Kodland Sparks.</p>" },
        { t: "qa", cols: 2, items: [
          ["🤖 Proyecto «Mi primer juego web»", "Tres versiones de su juego de runner (V1, V2 y V3), cada una mejor que la anterior, y una calculadora."],
          ["👾 Proyecto «Arte para videojuegos»", "Una moneda con brillo animado, su héroe en Pixel Art y la animación del héroe caminando."],
          ["🎶 Proyecto «Banda sonora de videojuego»", "La música del menú, tres efectos de sonido y el tema principal del juego."],
          ["🖥 Lo que necesita cada estudiante", "Una computadora con internet estable (10 Mbps o más), Google Chrome, micrófono y cámara, y un correo del estudiante o de uno de sus padres (de preferencia de Google)."]
        ]}
      ],
      sub: { ex: "Qué crean tus estudiantes" },
      you: [
        { t: "check", id: "camp-course", title: "Comprobación: el curso y sus proyectos",
          intro: "Cinco preguntas sobre el curso. Responde todas y luego revisa: verás cuántas tienes correctas e incorrectas. Necesitas el {pct}% y tienes 3 intentos.",
          questions: [
            { q: "¿Qué une a los tres módulos del Camp?",
              o: ["Cada uno es un curso aparte, con un juego distinto",
                  "Cada uno crea una parte del mismo juego de runner",
                  "Los tres trabajan sobre un mundo de Roblox",
                  "Solo el último módulo produce un proyecto final"],
              a: 1 },
            { q: "¿Para quién es el curso?",
              o: ["10–14 años, con experiencia previa en programación",
                  "8–10 años, sin experiencia, con un adulto al lado",
                  "10–14 años, nivel inicial, sin experiencia previa",
                  "14–17 años, con nociones de HTML y de dibujo"],
              a: 2 },
            { q: "¿Dónde crean tus estudiantes todos sus proyectos?",
              o: ["En Kodland Sparks, con su cuenta de Kodland",
                  "En un editor de código instalado en la computadora",
                  "En la herramienta de IA que elija cada estudiante",
                  "En la presentación que comparte el tutor"],
              a: 0 },
            { q: "¿Qué crean tus estudiantes en el módulo PixelArt Lab?",
              o: ["Un fondo y tres obstáculos para el juego",
                  "Una moneda, su héroe y la animación del héroe caminando",
                  "Un cómic de cuatro viñetas sobre su héroe",
                  "Un héroe en 3D importado al juego del módulo 1"],
              a: 1 },
            { q: "¿Qué crean tus estudiantes en el módulo Music Lab?",
              o: ["Una canción con letra y su versión instrumental",
                  "Tres versiones de la misma música de menú",
                  "Sonidos grabados con el micrófono del estudiante",
                  "La música del menú, efectos de sonido y el tema principal"],
              a: 3 }
          ]}
      ],
      key: "Tres módulos, un solo juego: el código, los gráficos y el sonido, siempre publicados en Kodland Sparks." },

    /* ================= 2 · M1 ================= */
    { id: "lab-lessons", g: "🤖 Módulo 1 · Kodland Lab", t: "Kodland Lab, lección por lección", k: "12 min",
      bridge: "En el primer módulo tus estudiantes crean su <b>juego de runner con IA</b> y lo mejoran lección a lección.",
      exp: [
        { t: "timeline", c: "lab" },
        { t: "html", html: "<p><b>¿Qué son V1, V2 y V3?</b> Son las <b>versiones del mismo juego</b>. Tus estudiantes no empiezan un juego nuevo en cada lección: en la Lección 1 crean la <b>V1</b> (versión 1), en la Lección 2 la mejoran y la guardan como <b>V2</b> (versión 2), y en la Lección 3 crean la <b>V3</b> (versión 3), con imágenes y estilo propios. Cada versión se guarda aparte, así siempre pueden volver a la anterior si algo sale mal.</p><p><b>¿Qué es el MVP?</b> MVP significa <b>producto mínimo viable</b>: la versión más simple del juego que ya funciona. Por ejemplo, un menú, un botón de inicio, un personaje y un objetivo, y no 50 niveles. Primero se logra que eso funcione y después se agregan las mejoras, una por una.</p><p><b>¿Qué es una ranura?</b> En el <b>Studio de Kodland Sparks</b>, cada proyecto se guarda en una <b>ranura</b> (en inglés, <i>slot</i>). Tus estudiantes guardan cada versión del juego en su propia ranura: la V1 en la ranura 1 y la V2 en la ranura 2. Así nunca borran la versión anterior.</p>" },
        { t: "html", html: "<figure style=\"margin:8px 0 0\"><img src=\"media/ranuras-sparks.png\" alt=\"El Studio de Kodland Sparks con las ranuras 1, 2 y 3\" style=\"width:100%;border:1px solid #e3e6ee;border-radius:14px\"><figcaption class=\"small\">El Studio de Kodland Sparks: cada ranura guarda un proyecto. La V1 va en la ranura 1.</figcaption></figure>" }
      ],
      ex: example("Kodland Lab", "https://agathiceras.github.io/BO_Simulation_EM_Courses/platform.html?course=2321&lesson=48891&task=1&lang=en", "https://drive.google.com/file/d/1bcWi-tiV8-NPWo2yhgnFMwtf1vXob9mF/preview"),
      sub: { ex: "La primera lección y una lección de ejemplo" },
      you: [
        { t: "check", id: "lab-check", title: "Comprobación: Kodland Lab",
          intro: "Tres preguntas sobre el módulo. Responde todas y luego revisa: verás cuántas tienes correctas e incorrectas. Necesitas el {pct}% y tienes 3 intentos.",
          questions: [
            { q: "¿Qué son V1, V2 y V3?",
              o: ["Tres juegos distintos, uno por lección",
                  "Tres niveles de dificultad del mismo juego",
                  "Las versiones del mismo juego, cada una mejor que la anterior",
                  "Tres herramientas de IA que usan los estudiantes"],
              a: 2 },
            { q: "¿Por qué la V2 se guarda en la ranura 2 de Kodland Sparks?",
              o: ["Para que la V1 quede intacta y se pueda volver a ella",
                  "Porque la ranura 1 se borra al terminar cada lección",
                  "Porque Kodland Sparks solo publica la ranura 2",
                  "Para que el tutor califique las dos versiones"],
              a: 0 },
            { q: "¿Qué es el MVP?",
              o: ["El juego terminado, con todos sus niveles",
                  "La versión más simple del juego que ya funciona",
                  "El estudiante con el mejor juego del grupo",
                  "El prompt más largo que se le da a la IA"],
              a: 1 }
          ]}
      ],
      key: "Un juego, tres versiones: cada una en su propia ranura de Kodland Sparks." },

    /* ================= 3 · M2 ================= */
    { id: "pixel-lessons", g: "👾 Módulo 2 · PixelArt Lab", t: "PixelArt Lab, lección por lección", k: "10 min",
      bridge: "En el segundo módulo tus estudiantes crean los <b>gráficos</b> de su juego: una moneda, su héroe y su animación.",
      exp: [
        { t: "timeline", c: "pixel" },
        { t: "callout", kind: "warn", e: "⚠️", html: "<b>El proyecto del héroe no se borra.</b> En la Lección 6 tus estudiantes animan al mismo héroe que dibujaron en la Lección 5, así que el proyecto debe quedar guardado en Kodland Sparks. No dibujan un héroe nuevo." }
      ],
      ex: example("PixelArt Lab", "https://agathiceras.github.io/BO_Simulation_EM_Courses/platform.html?course=2321&lesson=48895&task=1&lang=en", "https://drive.google.com/file/d/1q6tj_1Yobg66K7HmYYGBFjR4ZvXg6zfx/preview"),
      sub: { ex: "La primera lección y una lección de ejemplo" },
      you: [
        { t: "check", id: "pixel-check", title: "Comprobación: PixelArt Lab",
          intro: "Cuatro preguntas sobre el módulo. Responde todas y luego revisa: verás cuántas tienes correctas e incorrectas. Necesitas el {pct}% y tienes 3 intentos.",
          questions: [
            { q: "¿Qué es lo primero que dibujan tus estudiantes para su videojuego?",
              o: ["El fondo del juego", "Una moneda", "El héroe", "Un monstruo"],
              a: 1 },
            { q: "¿En qué tamaño de lienzo empiezan a practicar en la Lección 4?",
              o: ["64×64", "128×128", "16×16", "32×32"],
              a: 2 },
            { q: "¿Qué crean tus estudiantes en la Lección 5?",
              o: ["Al héroe de su juego, original y fácil de reconocer",
                  "La animación de una moneda que gira",
                  "El fondo y los obstáculos del juego",
                  "La portada de su juego en Kodland Sparks"],
              a: 0 },
            { q: "En la Lección 6, ¿a qué héroe animan tus estudiantes?",
              o: ["A un héroe nuevo, dibujado desde cero",
                  "A un héroe de plantilla de la plataforma",
                  "A un héroe creado con un generador de IA",
                  "Al mismo héroe que dibujaron en la Lección 5"],
              a: 3 }
          ]}
      ],
      key: "De una moneda a un héroe que camina: el proyecto del héroe siempre queda guardado." },

    /* ================= 4 · M3 ================= */
    { id: "music-lessons", g: "🎶 Módulo 3 · Music Lab", t: "Music Lab, lección por lección", k: "10 min",
      bridge: "En el último módulo tus estudiantes crean el <b>sonido</b> de su juego: la música del menú, los efectos y el tema principal.",
      exp: [
        { t: "timeline", c: "music" },
        { t: "callout", kind: "tip", e: "🎧", html: "<b>Tres tipos de sonido, tres funciones.</b> La música del menú es tranquila y se repite sin cansar. Un efecto de sonido es corto y cuenta qué pasó en el juego. Y el tema principal es más rápido y animado, y acompaña la carrera." }
      ],
      ex: example("Music Lab", "https://agathiceras.github.io/BO_Simulation_EM_Courses/platform.html?course=2321&lesson=48898&task=1&lang=en", "https://drive.google.com/file/d/1rN9oK7Yc03YeffUZz2dbg9zK9hK9OAR0/preview"),
      sub: { ex: "La primera lección y una lección de ejemplo" },
      you: [
        { t: "check", id: "music-check", title: "Comprobación: Music Lab",
          intro: "Cuatro preguntas sobre el módulo. Responde todas y luego revisa: verás cuántas tienes correctas e incorrectas. Necesitas el {pct}% y tienes 3 intentos.",
          questions: [
            { q: "¿Cómo es la música del menú que crean en la Lección 7?",
              o: ["Rápida y animada, como una carrera",
                  "Tranquila y se puede repetir sin cansar",
                  "Corta, de solo dos notas",
                  "Con letra cantada por el estudiante"],
              a: 1 },
            { q: "¿Dónde crean la música tus estudiantes?",
              o: ["En Music Studio, dentro de Kodland Sparks",
                  "En una aplicación que instalan en la computadora",
                  "Grabando sonidos con el micrófono",
                  "En la herramienta de IA del módulo 1"],
              a: 0 },
            { q: "¿Cómo suena un efecto de sonido de derrota?",
              o: ["Una melodía que sube, como un éxito",
                  "Una música larga y muy animada",
                  "Una melodía que baja",
                  "Un silencio total"],
              a: 2 },
            { q: "¿Qué crean tus estudiantes en la Lección 9?",
              o: ["Los efectos de sonido de una moneda",
                  "La música tranquila del menú",
                  "Una canción con letra para el juego",
                  "El tema principal, que acompaña la carrera"],
              a: 3 }
          ]}
      ],
      key: "Menú tranquilo, efectos que se reconocen al instante y un tema principal que combina con todo." },

    /* ================= 5 · QUALITY ================= */
    { id: "quality", g: "🧑‍🏫 Cómo se enseña", t: "Tu lista de calidad", k: "4 min",
      bridge: "¡Último paso! Esta es la rutina que mantiene alta la calidad de tus lecciones, en cada una de ellas.",
      exp: [
        { t: "html", html: "<p>Antes y durante <b>cada</b> lección, no solo la primera, sigue la misma rutina: el ID del curso, la lección estudiada en el BO, la tarea principal hecha por ti y un cierre cuidado con cada estudiante.</p>" }
      ],
      you: [
        { t: "check", id: "quality-sort", sort: true, practice: true, title: "¿Es parte de tu rutina de calidad?",
          intro: "Esta es una práctica, no una evaluación. Clasifica cada acción: ¿la haces o no la haces en tus lecciones? Responde todas y luego revisa: verás cuáles son las respuestas correctas, para que te quede clara la rutina.",
          o: ["✅ Lo hago", "❌ No lo hago"],
          questions: [
            { q: "🔎 Compruebo que el ID del curso de mi grupo es el 2321", a: 0 },
            { q: "📚 Busco el manual de la lección en la Wiki", a: 1 },
            { q: "📚 Estudio cada lección en el BO antes de darla; en los módulos 2 y 3 leo las Notas del profesor de cada tarjeta", a: 0 },
            { q: "⚡ Hago yo una vez la tarea principal en Kodland Sparks, con el estudiante de prueba", a: 0 },
            { q: "🖌 Redibujo o corrijo yo el proyecto del estudiante para que avance más rápido", a: 1 },
            { q: "🗂 Recuerdo a mis estudiantes guardar cada versión en su propia ranura y no borrar el héroe", a: 0 },
            { q: "🗑 Les pido borrar la versión anterior del juego para liberar una ranura", a: 1 },
            { q: "🚩 Cuando hace falta, intervengo con una sola recomendación prioritaria, sin rehacer el trabajo", a: 0 },
            { q: "🔗 Compruebo que cada estudiante publicó su proyecto y que su enlace abre", a: 0 },
            { q: "🏆 En el cierre comparo los proyectos para mostrar cuál es el mejor del grupo", a: 1 },
            { q: "💬 En el cierre doy 1 punto fuerte concreto + 1 recomendación, sin comparar estudiantes", a: 0 },
            { q: "⏭ Me salto el cierre si el tiempo no alcanza", a: 1 }
          ]}
      ],
      key: "La misma rutina en cada lección: así la calidad se mantiene alta." },

    /* ================= 6 · FINAL SURVEY → Google Sheet (tab "Game Studio Camp · final") ================= */
    // q: what the tutor reads (Spanish) · v: what is written in the Sheet (English, as the original survey)
    { id: "survey", g: "🧑‍🏫 Cómo se enseña", t: "Tu opinión", k: "3 min",
      bridge: "Antes de terminar, cuéntanos cómo te fue. Tus respuestas nos ayudan a mejorar el entrenamiento y el apoyo que reciben los tutores.",
      you: [
        { t: "survey", id: "final", tab: "Game Studio Camp · final", e: "💬",
          // e-mail + region first, as in the other training surveys (the region key is what arrives in the Sheet)
          identity: true, region: "latam",
          regions: [["brazil","Brasil"],["latam","LATAM (incl. España)"],["mena","MENA"],["italy","Italia"],["poland","Polonia"],["uk","UK"],["usa","USA"],["indonesia","Indonesia"],["gcc","GCC"],["cis","CIS"]],
          title: "Encuesta de satisfacción",
          intro: "No es un test: no hay respuestas correctas ni incorrectas. Envíala para terminar esta parte del entrenamiento.",
          questions: [
            { id: "confidence", type: "choice", q: "¿Qué tan seguro te sientes para dar este curso después de completar el entrenamiento?",
              o: ["Muy seguro", "Seguro", "Algo seguro", "Poco seguro", "Nada seguro"],
              v: ["Very confident", "Confident", "Somewhat confident", "Not very confident", "Not confident at all"] },
            { id: "support_needed", type: "multi", other: true, q: "¿Qué recursos o apoyo adicional te ayudarían a sentirte más seguro al dar este curso?",
              o: ["Más explicaciones o ejemplos de las lecciones", "Más demostraciones prácticas", "Videotutoriales o grabaciones de lecciones", "Más materiales o recursos para enseñar", "Más información sobre el contenido del curso", "Más orientación sobre cómo dar las lecciones", "Más oportunidades para practicar", "No necesito apoyo adicional", "Otro"],
              v: ["Additional lesson explanations or examples", "More practical demonstrations", "Video tutorials or lesson recordings", "Additional teaching materials or resources", "More information about the course content", "More guidance on how to conduct the lessons", "More opportunities to practice", "I don't need any additional support", "Other"],
              otherPh: "Cuéntanos qué otro apoyo te ayudaría…" },
            { id: "usefulness", type: "choice", q: "En general, ¿qué tan útil te pareció el entrenamiento?",
              o: ["Muy útil", "Útil", "Algo útil", "Poco útil", "Nada útil"],
              v: ["Very useful", "Useful", "Somewhat useful", "Not very useful", "Not useful at all"] },
            { id: "quality_guidance", type: "choice", q: "¿Cómo calificarías la orientación y la información sobre la calidad de enseñanza esperada y la forma de dar las lecciones?",
              o: ["Excelente", "Buena", "Regular", "Mala", "Muy mala"],
              v: ["Excellent", "Good", "Fair", "Poor", "Very poor"] },
            { id: "suggestions", type: "open", q: "¿Qué sugerencias o recomendaciones nos darías para mejorar este entrenamiento?" },
            { id: "course_comments", type: "open", optional: true, q: "¿Tienes otros comentarios sobre el contenido del curso o sus lecciones?" }
          ]}
      ],
      key: "Ahora vuelve al LMS: allí te esperan el test y la práctica con la Lección 1 del Módulo 1. ¡Muchos éxitos!" }
  ],

  end: {
    title: "¡Terminaste esta parte! 🎉",
    lead: "Ahora vuelve al <b>LMS</b> para completar el entrenamiento: te espera un test de unas pocas preguntas y una parte práctica en la que estudias la Lección 1 del Módulo 1 (M1L1). ¡Muchos éxitos!"
  }
};
})();
