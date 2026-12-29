import type { CVData } from '../types';

/**
 * Versión en español del CV — misma estructura que cvData.ts.
 * Se usa como fuente para generar Andrew_Garcia_Mosquera_CV_ES.pdf.
 * Los nombres propios (empresas, tech stack, certificados oficiales, URLs) se
 * conservan tal cual; solo se traduce el texto narrativo.
 */
export const cvDataES: CVData = {
  name: "Andrew Garcia Mosquera",
  headline: "Desarrollador Full Stack · Fundador de Lyroo",
  location: "Armenia, Quindío, Colombia",
  email: "contact@andrewgarcia.dev",
  phone: "+57 320 657 4470",
  website: "https://andrewgarcia.dev",
  socialNetworks: [
    {
      network: "LinkedIn",
      username: "andrewgarciam",
      url: "https://linkedin.com/in/andrewgarciam"
    },
    {
      network: "GitHub",
      username: "DrewGGM",
      url: "https://github.com/DrewGGM"
    }
  ],
  summary: "Desarrollador full stack con más de 4 años llevando software a producción: backend en Java con Spring Boot y Quarkus y en Node.js con NestJS, frontend en React y Angular con TypeScript. Desarrollo servicios en Java 21 y Spring Boot 3 para la plataforma bancaria en producción de una cooperativa financiera (Apache Fineract) y fundé Lyroo, un SaaS multi-tenant con clientes que pagan. Trabajo a diario con agentes de IA para programar y construyo funciones de IA: agentes con MCP y RAG con pgvector.",
  education: [
    {
      institution: "Institución Universitaria EAM",
      area: "Ingeniería de Software",
      degree: "Pregrado",
      startDate: "2023-02",
      endDate: "present",
      location: "Armenia, Colombia",
      summary: "En curso, grado previsto en junio de 2027 · promedio 4.53/5.0"
    },
    {
      institution: "TripleTen LatAm",
      area: "Ingeniero QA",
      degree: "Bootcamp",
      startDate: "2024-12",
      endDate: "2025-06",
      location: "Online",
      summary: "Programa intensivo de aseguramiento de calidad de software"
    },
    {
      institution: "Next U",
      area: "Desarrollador Web",
      degree: "Curso",
      startDate: "2022-02",
      endDate: "2022-02",
      location: "Online"
    }
  ],
  experience: [
    {
      company: "Financiera Cofincafé (Cooperativa de Ahorro y Crédito)",
      position: "Desarrollador Java Junior",
      startDate: "2026-08",
      endDate: "present",
      location: "Armenia, Quindío, Colombia",
      summary: "Plataforma bancaria en producción de una cooperativa de ahorro y crédito.",
      highlights: [
        "Desarrollo servicios en Java 21 y Spring Boot 3 que consumen el core (Apache Fineract, en AWS) a través de un API Gateway con Feign, y pantallas en Angular sobre un fork de Mifos Web App",
        "Detecté antes de producción una regresión que aprobaba cuentas conjuntas sin cotitular y un parámetro mal configurado que dejaba inoperante un tope tributario; en mi último ticket escribí 31 pruebas de integración (JUnit 5, Mockito)",
        "Construí la validación de la etapa de afiliación en el flujo de originación de créditos; Scrum con Jira, una rama por ticket y merge requests con revisión de pares"
      ]
    },
    {
      company: "Financiera Cofincafé (Cooperativa de Ahorro y Crédito)",
      position: "Practicante de desarrollo de software",
      startDate: "2026-01",
      endDate: "2026-07",
      location: "Armenia, Quindío, Colombia",
      summary: "Práctica universitaria en el core bancario de la cooperativa, construido sobre Apache Fineract y Mifos.",
      highlights: [
        "Implementación de productos financieros y configuración de módulos bancarios en Apache Fineract y Mifos",
        "Resolución de incidencias en producción y contribución a mejoras del sistema"
      ]
    },
    {
      company: "Lyroo S.A.S",
      position: "Fundador e Ingeniero de Software (medio tiempo)",
      startDate: "2024-01",
      endDate: "present",
      location: "Armenia, Quindío, Colombia · Remoto",
      summary: "SaaS multi-tenant para pymes colombianas, a medio tiempo y en paralelo a un empleo de tiempo completo.",
      highlights: [
        "API REST multi-tenant en Node.js con NestJS y Prisma sobre PostgreSQL y Redis: contrato OpenAPI (40 rutas), aislamiento por tenant, permisos por rol y 385 pruebas automatizadas, con 8 pipelines de CI/CD y despliegue con Docker. En producción con clientes que pagan",
        "Frontend del producto principal en React 18 y TypeScript, una PWA contable y tres aplicaciones web con vistas en tiempo real por WebSocket; microfrontends; apps móviles primero en React Native y hoy en Kotlin",
        "Construí un POS offline-first con motor de facturación electrónica DIAN (UBL 2.1), reescribí su backend en Go sin perder funcionalidad e integré agentes de IA vía MCP"
      ]
    },
    {
      company: "JAMS Technologies",
      position: "Desarrollador Full Stack",
      startDate: "2023-06",
      endDate: "2025-12",
      location: "Colombia · Remoto",
      summary: "Software a la medida para clientes externos de la empresa, de la especificación a producción.",
      highlights: [
        "APIs REST y microservicios en Java (Spring Boot y Quarkus) y en Node.js con NestJS, sobre bases de datos SQL y MongoDB; procedimientos almacenados y triggers en Oracle PL/SQL que siguen en producción",
        "Frontends en Angular y en Next.js con React, incluidos microfrontends, integrados con esas APIs",
        "Despliegues en Google Cloud (GKE y Cloud Run) con Docker, monitoreados con Datadog"
      ]
    },
    {
      company: "Freelance",
      position: "Desarrollador de software freelance",
      startDate: "2022-01",
      endDate: "2023-05",
      location: "Quindío, Colombia",
      summary: "Sistemas a la medida para negocios locales del Quindío, con clientes por referidos.",
      highlights: [
        "Sistemas de inventario y productos para La Lechona del Parque S.A.S. (Parque Nacional del Café; luego adoptó LyrooPOS), una salsamentaria y El Café de Alfredo (Barcelona, Quindío)",
        "Sitio web de La Taquería AXM; Spring Boot, TypeScript, React y Python"
      ]
    }
  ],
  skills: [
    { label: "Backend", details: "Java 21, Spring Boot 3, Quarkus, Spring Security, JPA/Hibernate, Node.js, NestJS, Prisma, Go, Python; REST, OpenAPI, SOAP/WSDL, WebSocket, microservicios" },
    { label: "Frontend y móvil", details: "TypeScript, JavaScript, React 18, Next.js, Angular, microfrontends, Tailwind CSS, PWA, React Native, Kotlin (Jetpack Compose)" },
    { label: "Datos y mensajería", details: "PostgreSQL, MySQL, SQL Server, Oracle (PL/SQL), MongoDB, Redis, pgvector; RabbitMQ, Kafka, IBM MQ" },
    { label: "Nube y DevOps", details: "Docker, GitHub Actions, GitLab CI, AWS, Google Cloud (GKE, Cloud Run), Cloudflare (Workers/Pages/D1/R2), Linux, Datadog" },
    { label: "IA", details: "Desarrollo asistido por IA a diario con Claude Code, Cursor, GitHub Copilot y OpenCode; agentes de IA con MCP; RAG con búsqueda híbrida vectorial y de texto completo" },
    { label: "Calidad y prácticas", details: "JUnit 5, Mockito, Vitest, Playwright; arquitectura hexagonal, DDD, Spec-Driven Development, código limpio; Scrum, Jira" }
  ],
  certifications: [
    { title: "Spring Boot: Backend Enterprise Professional Certificate", issuer: "Dev Senior Code", date: "Dec 2025", certificateUrl: "/certificates/devseniorcode%20springboot.pdf" },
    { title: "QA Engineer Bootcamp", issuer: "TripleTen LatAm", date: "Dec 2024 - Jun 2025", certificateUrl: "/certificates/QAEngineer%20Tripleten.pdf" },
    { title: "Scrum Fundamentals Certified (SFC)", issuer: "SCRUMstudy", date: "Aug 2024", certificateUrl: "/certificates/scrumcertified.pdf" },
    { title: "Desarrollo Web y UX/UI", issuer: "Next U", date: "Feb 2022", certificateUrl: "/certificates/nextU-DesarrolloWeb%20UXUI.pdf" },
    { title: "DevOps, APIs and Microservices Architecture Fundamentals", issuer: "Udemy", date: "Feb 2025" },
    { title: "Angular", issuer: "Edutin Academy", date: "Mar 2025" },
    { title: "Spring Framework", issuer: "Udemy", date: "May 2025" }
  ],
  languages: [
    { label: "Español", details: "Nativo" },
    { label: "Inglés", details: "B2" }
  ],
  ventures: [
    {
      name: "Lyroo",
      tagline: "Software para pymes colombianas",
      description:
        "La startup que fundé y construyo como su ingeniero de software. Lyroo construye software empresarial offline-first para pymes colombianas, sobre un motor de facturación electrónica DIAN que escribí desde cero — así nuestros productos facturan sin pagarle a un tercero por documento. LyrooPOS ya está en producción con clientes de pago; el resto de la línea está en desarrollo activo.",
      url: "https://lyroo.com.co",
      role: "Fundador e Ingeniero de Software",
      products: ["lyroo-pos", "dian-engine", "liria", "lyfin", "lydeck"]
    }
  ],
  projects: [
    // ── Lyroo (startup) ────────────────────────────────────────────────────
    {
      slug: "lyroo-pos",
      title: "LyrooPOS — Punto de venta para restaurantes",
      tagline: "POS de escritorio offline-first con facturación DIAN embebida.",
      description:
        "El producto insignia de Lyroo: un punto de venta de escritorio para restaurantes colombianos, en producción con clientes de pago. Ventas optimizadas para pantalla táctil, apps de cocina y mesero en tiempo real por WebSocket, inventario con descuento automático y división de cuentas.",
      highlights: [
        "Facturación electrónica DIAN incrustada en la propia aplicación — sin API de terceros ni costo por documento.",
        "Offline-first: sigue vendiendo con el internet caído y sincroniza con la DIAN cuando vuelve la conexión.",
        "Backend en Go (Wails) con más de 31 servicios sobre PostgreSQL, datáfonos Bold y automatización con IA por MCP.",
      ],
      role: "Fundador e Ingeniero de Software",
      year: "2025 — presente",
      techStack: ["Go", "Wails", "React", "TypeScript", "PostgreSQL", "WebSocket"],
      links: [
        { label: "Demo en vivo", url: "https://pos-system.v1.andrewgarcia.dev", kind: "demo" },
        { label: "Código del demo", url: "https://github.com/DrewGGM/demo-pos-system", kind: "repo" }
      ],
      imageUrl: "/projects/pos-main.webp",
      images: [
        "/projects/pos-main.webp",
        "/projects/pos-dashboard.webp",
        "/projects/pos-products.webp"
      ],
      status: "completed",
      category: "startup",
      featured: true
    },
    {
      slug: "dian-engine",
      title: "Motor DIAN de Lyroo",
      tagline: "Facturación electrónica colombiana como librería Go embebible.",
      description:
        "El núcleo propietario detrás de cada producto de Lyroo: XML UBL 2.1 para facturas, notas crédito y débito, documentos soporte, POS y nómina; firma XAdES-EPES con certificados PKCS12; cálculo de CUFE/CUDE/CUNE; transmisión SOAP con WS-Security al VPFE de la DIAN; y generación de PDF en carta A4 y POS de 80mm. Embebido como llamadas Go, sin desplegar un servidor de API aparte.",
      role: "Autor único",
      year: "2026",
      techStack: ["Go", "UBL 2.1", "XAdES-EPES", "SOAP / WS-Security", "PKCS12"],
      privateRepo: true,
      status: "completed",
      category: "startup"
    },
    {
      slug: "liria",
      title: "Liria — Plataforma de micro-dramas verticales",
      tagline: "Micro-dramas y webtoons con IA para el mercado hispanohablante.",
      description:
        "Plataforma de micro-dramas verticales (series de 50–100 capítulos de 1–2 minutos) y cómics asistidos por IA, con comunidad co-creadora y monetización de transparencia radical: monedas que no expiran, precio total visible, anuncios recompensados verificados en servidor y VIP cancelable en un clic. Construida sobre un ledger de monedas de doble entrada e idempotente, con desbloqueo de tres vías (gratis / monedas / anuncio).",
      role: "Fundador e Ingeniero de Software",
      year: "2026",
      techStack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "React Native (Expo)", "React"],
      privateRepo: true,
      status: "in-progress",
      category: "startup"
    },
    {
      slug: "lyfin",
      title: "Lyfin — Finanzas personales para Colombia",
      tagline: "Gastos, deudas y presupuestos local-first. Privado por diseño.",
      description:
        "App de finanzas personales para Colombia — gastos, deudas, presupuestos y recordatorios de pago — con cliente Android (Kotlin/Compose) y PWA (React/TS). Todo funciona offline y vive cifrado en el dispositivo. El dinero se maneja solo en enteros de unidad menor (el COP no tiene centavos), y los dos clientes se mantienen a la par con golden vectors compartidos que ambas suites corren en CI, ya que no hay capa KMP común.",
      role: "Fundador e Ingeniero de Software",
      year: "2026",
      techStack: ["Kotlin", "Jetpack Compose", "React", "TypeScript", "SQLCipher"],
      privateRepo: true,
      status: "in-progress",
      category: "startup"
    },
    {
      slug: "lydeck",
      title: "LyDeck — Centro de control para agentes de código",
      tagline: "Terminal, consola de configuración y cliente Git, agnóstico de agente.",
      description:
        "Una terminal con renderizado por GPU que además es el panel de control de los agentes CLI que ya usas. Diffs aprobables, tokens y costo en vivo, servidores MCP y permisos editados en una UI real que escribe los archivos de configuración nativos de tu CLI, un cliente Git visual con un carril por worktree, y un modelo local embebido para ayuda de comandos sin conexión. Agnóstico por diseño: sin cuenta, sin telemetría.",
      role: "Fundador e Ingeniero de Software",
      year: "2026",
      techStack: ["Rust", "Tauri", "React", "TypeScript", "WebGPU"],
      privateRepo: true,
      status: "in-progress",
      category: "startup"
    },

    // ── Productos independientes y open source ─────────────────────────────
    {
      slug: "ai-content-bot",
      title: "AI Content Bot",
      tagline: "Fábrica de contenido para redes, agnóstica de agente.",
      description:
        "Genera reels, carruseles, posts y vídeos animados renderizados desde código para cualquier marca, movido por CUALQUIER agente de código (Claude Code, Codex, Gemini CLI, Cursor…) o cualquier API LLM compatible con OpenAI, OpenRouter u Ollama.",
      highlights: [
        "Un QA visual con IA revisa cada render y regenera los fotogramas que salieron mal.",
        "Panel de aprobación con persona en el circuito (PWA): nada se publica sin que alguien lo apruebe.",
        "Planifica el siguiente lote a partir de lo ya publicado y sube a Meta con un clic.",
      ],
      role: "Autor único",
      year: "2026",
      techStack: ["Node.js", "TypeScript", "Agentes IA", "Remotion", "FFmpeg", "Cloudflare D1/R2"],
      links: [
        { label: "Demo en vivo", url: "https://ai-content-bot-demo.andrewgarcia.dev", kind: "demo" },
        { label: "Código", url: "https://github.com/DrewGGM/ai-content-bot", kind: "repo" }
      ],
      imageUrl: "/projects/content-bot-panel.webp",
      images: [
        "/projects/content-bot-panel.webp",
        "/projects/content-bot-pieces.webp",
        "/projects/content-bot-generate.webp",
        "/projects/content-bot-mobile.webp"
      ],
      status: "completed",
      category: "product",
      featured: true
    },
    {
      slug: "project-blueprint",
      title: "Project Blueprint",
      tagline: "Una agent skill que actúa como tu arquitecto de software.",
      description:
        "Convierte una idea cruda en un blueprint validado y listo para codear antes de escribir una línea, a través de cinco fases con compuerta: enmarcar, descubrir, arquitecturar, endurecer y planear. Cada fase tiene una compuerta de salida, y la ceremonia se ajusta al tamaño del trabajo (Lite / Estándar / Full). Portable entre Claude Code, Cursor y el ecosistema de agent skills.",
      role: "Autor único",
      year: "2026",
      techStack: ["Agent Skills", "Markdown", "Arquitectura de Software", "C4 / Mermaid"],
      links: [
        { label: "Código", url: "https://github.com/DrewGGM/project-blueprint-skill", kind: "repo" }
      ],
      status: "completed",
      category: "product"
    },
    {
      slug: "qr-permanente",
      title: "QR Permanente",
      tagline: "Códigos QR artísticos y permanentes. Sin servidor ni caducidad.",
      description:
        "Generador de QR 100% estático con 10 plantillas precargadas (URL, menú de restaurante, WiFi, vCard, pagos, eventos de calendario…), seis estilos de puntos, gradientes, logo embebido dentro del SVG en vez de superpuesto, y exportación a SVG, PNG, JPEG o WebP. Como nada se guarda en servidor, los códigos no se pueden romper ni vencer.",
      role: "Autor único",
      year: "2026",
      techStack: ["Astro", "Tailwind CSS v4", "TypeScript", "Cloudflare Pages"],
      links: [
        { label: "Sitio en vivo", url: "https://qr.andrewgarcia.dev", kind: "site" },
        { label: "Código", url: "https://github.com/DrewGGM/QR-Generator", kind: "repo" }
      ],
      status: "completed",
      category: "product"
    },

    // ── Proyectos académicos y anteriores ──────────────────────────────────
    {
      slug: "vetapp",
      title: "VetApp — Gestión de clínicas veterinarias",
      tagline: "API Spring Boot con DDD más un cliente Angular 19.",
      description:
        "Sistema full-stack para clínicas veterinarias: propietarios y mascotas, citas y consultas médicas, vacunaciones, tratamientos y recordatorios. La API sigue Domain-Driven Design en capas de dominio, aplicación, infraestructura e interfaces, con mapeo MapStruct y documentación OpenAPI; el cliente es una SPA en Angular 19 con Tailwind.",
      role: "Proyecto universitario",
      year: "2025",
      techStack: ["Java 17", "Spring Boot 3.4", "DDD", "MySQL", "Angular 19", "Tailwind"],
      links: [
        { label: "API", url: "https://github.com/DrewGGM/Proyecto-AppsEmpresariales-VetApi", kind: "repo" },
        { label: "App web", url: "https://github.com/DrewGGM/Proyecto-AppsEmpresariales-VetApp", kind: "repo" }
      ],
      status: "completed",
      category: "academic"
    },
    {
      slug: "airbnb-clone",
      title: "Plataforma de reservas tipo Airbnb",
      tagline: "API NestJS + Prisma con front-end en Vue 3.",
      description:
        "Plataforma de alquiler de propiedades que cubre el flujo completo de reserva: autenticación JWT con acceso por roles, publicación de propiedades con imágenes y amenidades, disponibilidad y reservas. La API es NestJS con Prisma sobre MySQL y cache-manager; el cliente es Vue 3 con stores de Pinia, Vue Router y pruebas end-to-end con Playwright.",
      role: "Proyecto universitario",
      year: "2024",
      techStack: ["NestJS", "Prisma", "MySQL", "Vue 3", "Pinia", "Playwright"],
      links: [
        { label: "Código (API + web)", url: "https://github.com/DrewGGM/AirBNB-PW", kind: "repo" }
      ],
      status: "completed",
      category: "academic"
    },
    {
      slug: "unilocal",
      title: "UniLocal — Descubre comercios locales",
      tagline: "App Android con mapas, reseñas y flujo de moderación.",
      description:
        "App en Jetpack Compose para encontrar y calificar tiendas, restaurantes y servicios cercanos. Mapa interactivo de Mapbox con filtros por categoría, creación de lugares con fotos y horarios, reseñas, favoritos y un rol de moderador con cola de aprobación y estadísticas. Firebase Auth y Firestore como backend, Cloudinary para subir imágenes y temas Material 3 claro y oscuro completos.",
      role: "Versión solo, a partir de un proyecto de curso en equipo",
      year: "2025",
      techStack: ["Kotlin", "Jetpack Compose", "MVVM", "Firebase", "Mapbox", "Cloudinary"],
      links: [
        { label: "Código", url: "https://github.com/DrewGGM/UniLocal", kind: "repo" },
        { label: "Versión del curso", url: "https://github.com/DrewGGM/ProyectoFinal-UniLocal-AppsMoviles", kind: "repo" }
      ],
      status: "completed",
      category: "academic"
    },
    {
      slug: "bondbox",
      title: "BondBox — Organizador familiar colaborativo",
      tagline: "Tareas, inventario y finanzas compartidas del hogar.",
      description:
        "Plataforma web para que las familias se organicen juntas: tareas y calendario, inventario compartido, comunicación grupal y finanzas del hogar. Construida por un equipo de cuatro; yo estuve a cargo del asistente Bondy AI y del módulo de finanzas. React 18 con Zustand, React Hook Form y validación con Zod, probada con Vitest y desplegada en Docker detrás de nginx.",
      role: "Equipo de 4 · Módulos de IA y Finanzas",
      year: "2025",
      techStack: ["React 18", "TypeScript", "Zustand", "Zod", "Vitest", "Docker"],
      links: [
        { label: "Código del front-end", url: "https://github.com/DrewGGM/bondbox-frontend", kind: "repo" }
      ],
      status: "completed",
      category: "academic"
    },
    {
      slug: "apitravel",
      title: "ApiTravel — API de reservas de viajes",
      tagline: "API REST en Spring Boot estructurada con DDD.",
      description:
        "API REST para explorar y reservar paquetes turísticos, cubriendo clientes, viajes, itinerarios día a día y reservas. Domain-Driven Design separa las capas de dominio, persistencia y web; las reglas de negocio como emails únicos y rangos de fechas válidos se validan en el dominio y están cubiertas por pruebas unitarias, con la superficie documentada vía OpenAPI.",
      role: "Proyecto universitario",
      year: "2025",
      techStack: ["Java", "Spring Boot", "DDD", "JPA", "OpenAPI"],
      privateRepo: true,
      status: "completed",
      category: "academic"
    },

    // ── Desarrollo de videojuegos ──────────────────────────────────────────
    {
      slug: "fuse",
      title: "Fuse — Reacción en cadena diaria",
      tagline: "Un tablero al día, el mismo para todos, jugable sin cobertura.",
      description:
        "Un puzle diario de reacción en cadena: colocas cinco piezas, sueltas la chispa y ves cómo rebota y enciende el tablero. Todos juegan el mismo tablero porque se deriva de la fecha, así que no hay nada que descargar antes de empezar. Sin motor ni framework de juego — un canvas, y unas reglas que viven en un módulo de simulación puro, sin DOM, sin red y sin reloj.",
      highlights: [
        "Ese mismo módulo corre otra vez dentro del Worker de Cloudflare: cada puntuación enviada se re-simula en el servidor, así que una falsificada vuelve como discrepancia y nunca llega al tablero.",
        "Una PWA instalable que juega una partida completa sin conexión, y el mismo núcleo empaquetado para Android con Capacitor.",
        "Cerca de 300 tests unitarios y 58 end-to-end. Atacar mi propio despliegue destapó una carrera en el límite diario de intentos — ahora se aplica dentro del propio INSERT, donde no se puede correr.",
      ],
      role: "Autor único",
      year: "2026",
      techStack: [
        "TypeScript",
        "Canvas 2D",
        "Cloudflare Workers",
        "D1",
        "PWA",
        "Capacitor",
        "Playwright"
      ],
      links: [
        { label: "Jugar ahora", url: "https://fuse.andrewgarcia.dev", kind: "site" },
        { label: "Código web", url: "https://github.com/DrewGGM/fuse-web", kind: "repo" },
        { label: "Código Android", url: "https://github.com/DrewGGM/fuse-game", kind: "repo" }
      ],
      imageUrl: "/projects/fuse-cadena.webp",
      images: [
        "/projects/fuse-cadena.webp",
        "/projects/fuse-inicio.webp",
        "/projects/fuse-tablero.webp",
        "/projects/fuse-resultado.webp"
      ],
      status: "completed",
      category: "game",
      featured: true
    },
    {
      slug: "rummikub",
      title: "Rummikub — Multijugador en tiempo real",
      tagline: "Rummikub de 2 a 8 jugadores sobre Cloudflare Workers, sin coste.",
      description:
        "Lo abres con un enlace y juegas desde cualquier móvil, de 2 a 8 jugadores, entero sobre el plan gratuito de Cloudflare. Un Durable Object por sala guarda la partida y sus WebSockets, y la Hibernation API hace que una mesa inactiva no cueste nada. Las reglas viven en un motor puro, sin React, sin red y sin reloj.",
      highlights: [
        "El servidor revalida cada tablero propuesto — conservación de fichas como igualdad de multiconjuntos — así que editar el JavaScript del navegador no lleva a ninguna parte.",
        "Las fichas se encogen y se reordenan para que el tablero nunca haga scroll, y una pulsación larga levanta una escalera entera.",
        "236 tests unitarios y bots que juegan partidas completas entre ellos. Producción me enseñó que una alarma de Durable Object programada en el pasado se re-dispara al instante: ese bucle se comió la cuota de un día en menos de una hora.",
      ],
      role: "Autor único",
      year: "2026",
      techStack: [
        "Cloudflare Workers",
        "Durable Objects",
        "WebSocket",
        "React",
        "TypeScript",
        "Playwright"
      ],
      links: [
        { label: "Jugar ahora", url: "https://rummikub.andrewgarcia.dev", kind: "site" },
        { label: "Código", url: "https://github.com/DrewGGM/lyroo-rummikub", kind: "repo" }
      ],
      imageUrl: "/projects/rummikub-mesa.webp",
      images: [
        "/projects/rummikub-mesa.webp",
        "/projects/rummikub-sala.webp",
        "/projects/rummikub-movil.webp"
      ],
      status: "completed",
      category: "game",
      featured: true
    },
    {
      slug: "encubierto",
      title: "Encubierto",
      tagline: "Juego narrativo de sigilo isométrico en 2D.",
      description:
        "Juego narrativo isométrico hecho en Unity a lo largo de una docena de escenas construidas a mano. Sistemas de diálogo propios por personaje y nivel, inventario con objetos usables, encuentros por trigger y zonas de sospecha, un sistema de ajustes persistente para audio y texto, y un flujo completo de menú a créditos.",
      role: "Proyecto en equipo",
      year: "2024",
      techStack: ["Unity", "C#", "Isométrico 2D", "Audio Mixer"],
      privateRepo: true,
      status: "completed",
      category: "game"
    },
    {
      slug: "garden-curse",
      title: "The Garden's Curse",
      tagline: "Juego en Unity con progresión por niveles.",
      description:
        "Juego en Unity construido alrededor de una secuencia de niveles con sus propios entornos, materiales y banda sonora, desde la escena inicial hasta los créditos. Un segundo intento en desarrollo de videojuegos después de Encubierto, enfocado en pulir el arte de entornos y el diseño de audio.",
      role: "Proyecto en equipo",
      year: "2025",
      techStack: ["Unity", "C#", "Diseño de Juegos"],
      privateRepo: true,
      status: "completed",
      category: "game"
    }
  ]
};
