
/* =====================================================
   MARCEL PORTFOLIO — MULTILINGUAL SYSTEM
   English | Français | Español
   ===================================================== */

(() => {
    "use strict";

    const translations = {
        fr: {
            // Navigation
            "Skip to content": "Aller au contenu",
            "Journey route": "Itinéraire du voyage",
            "The Beginning": "Le début",
            "My Story": "Mon histoire",
            "The Islands": "Les îles",
            "My Equipment": "Mon équipement",
            "Final Destination": "Destination finale",
            "The Final Destination": "La destination finale",
            "Sea chart": "Carte maritime",
            "Choose a destination to sail to.": "Choisissez une destination.",
            "Who I am": "Qui je suis",
            "Background and interests": "Parcours et centres d’intérêt",
            "Projects": "Projets",
            "Technical skills": "Compétences techniques",
            "Contact": "Contact",
            "Close chart": "Fermer la carte",

            // Hero
            "Flutter & Dart Developer": "Développeur Flutter et Dart",
            "Building thoughtful digital experiences, one application at a time.":
                "Créer des expériences numériques réfléchies, une application à la fois.",
            "I turn ideas into practical, intuitive apps and keep getting better at it. Follow the route to see what I've built, what I'm learning and where I'm headed.":
                "Je transforme des idées en applications pratiques et intuitives, tout en continuant à progresser. Suivez mon parcours pour découvrir mes réalisations, mes apprentissages et mes objectifs.",
            "Explore my journey": "Explorer mon parcours",
            "View my projects": "Voir mes projets",
            "Scroll to set sail": "Faites défiler pour prendre le large",

            // Story
            "My story": "Mon histoire",
            "I'm a Flutter and Dart developer who learns by building. Every project is a new stretch of sea: something practical to solve, something new to understand, and a better way to do it than last time.":
                "Je suis développeur Flutter et Dart, et j'apprends en créant. Chaque projet est une nouvelle traversée : un problème concret à résoudre, quelque chose de nouveau à comprendre et une meilleure façon de faire qu'auparavant.",
            "I'm also studying for a B.Tech in Biochemistry at Abubakar Tafawa Balewa University (ATBU), Bauchi, while software development remains my main focus.":
                "Je poursuis également des études en biochimie à l'Université Abubakar Tafawa Balewa (ATBU), à Bauchi, tandis que le développement logiciel reste ma priorité.",
            "My interests are mobile development, backend integration and application architecture, and I care most about products that solve real problems.":
                "Mes centres d'intérêt sont le développement mobile, l'intégration backend et l'architecture des applications. Je m'intéresse surtout aux produits qui résolvent de vrais problèmes.",
            "Mobile development": "Développement mobile",
            "Backend integration": "Intégration backend",
            "Software architecture": "Architecture logicielle",
            "Practical problem solving": "Résolution de problèmes concrets",

            // Projects
            "The islands": "Les îles",
            "Each project is a different stretch of the journey. The status labels show where each one really stands.":
                "Chaque projet représente une étape différente de mon parcours. Les indicateurs de statut montrent où en est réellement chacun d'eux.",
            "Live": "En ligne",
            "In development": "En développement",
            "Planned / in development": "Prévu / en développement",
            "E-commerce website for a gadget store":
                "Site e-commerce pour une boutique de gadgets",
            "Flutter mobile application": "Application mobile Flutter",
            "Food delivery platform": "Plateforme de livraison de repas",
            "Educational application": "Application éducative",

            "A modern e-commerce platform for a gadget store, designed to make browsing and purchasing phones, laptops, and accessories straightforward.":
                "Une plateforme e-commerce moderne pour une boutique de gadgets, conçue pour faciliter la consultation et l'achat de téléphones, d'ordinateurs portables et d'accessoires.",
            "An emotional-wellbeing-first pregnancy companion designed to help expectant mothers feel informed, supported, and more confident throughout pregnancy.":
                "Un compagnon de grossesse axé sur le bien-être émotionnel, conçu pour aider les futures mamans à se sentir informées, accompagnées et plus confiantes tout au long de leur grossesse.",
            "A food delivery platform designed to connect customers, restaurants, and delivery riders through an integrated application ecosystem.":
                "Une plateforme de livraison de repas conçue pour connecter les clients, les restaurants et les livreurs au sein d'un écosystème d'applications intégré.",
            "An educational application designed to help students access useful academic resources and improve their learning experience.":
                "Une application éducative conçue pour aider les étudiants à accéder à des ressources académiques utiles et à améliorer leur expérience d'apprentissage.",

            "Live demo": "Démo en ligne",
            "Source code": "Code source",
            "Screenshots will appear once the interface is built.":
                "Les captures d'écran apparaîtront une fois l'interface créée.",

            // Equipment
            "My equipment": "Mon équipement",
            "The tools I sail with, grouped by what they do.":
                "Les outils que j'utilise, regroupés selon leur fonction.",
            "Languages": "Langages",
            "The charts I read": "Les cartes que je consulte",
            "Tools": "Outils",
            "On my belt": "Dans mon équipement",
            "Backend and database": "Backend et base de données",
            "What lies below the waterline": "Ce qui se trouve sous la ligne de flottaison",
            "Currently exploring": "En cours d'exploration",
            "Uncharted waters": "Eaux inexplorées",
            "The ship I sail": "Le navire que je pilote",
            "REST API integration": "Intégration d'API REST",
            "Local storage": "Stockage local",
            "JSON serialization": "Sérialisation JSON",
            "PostgreSQL fundamentals": "Bases de PostgreSQL",
            "Data structures and algorithms": "Structures de données et algorithmes",
            "UI/UX design": "Conception UI/UX",
            "Backend development": "Développement backend",

            // Contact and footer
            "Every journey begins with a conversation.":
                "Chaque voyage commence par une conversation.",
            "Have a project, an opportunity or an interesting idea? Let's build something meaningful.":
                "Vous avez un projet, une opportunité ou une idée intéressante ? Construisons quelque chose d'utile ensemble.",
            "Email": "E-mail",
            "Based in Nigeria.": "Basé au Nigeria.",
            "Hand-built with HTML, CSS and JavaScript.":
                "Réalisé avec HTML, CSS et JavaScript.",

            // Image descriptions and accessibility
            "Melisco Gadgets screenshots": "Captures d'écran de Melisco Gadgets",
            "Melisco Gadgets homepage with the headline Authentic tech, Guaranteed quality":
                "Page d'accueil de Melisco Gadgets avec le titre Technologie authentique, qualité garantie",
            "Featured gadgets listing with two phones, prices and add-to-cart buttons":
                "Liste de gadgets avec deux téléphones, leurs prix et des boutons d'ajout au panier",
            "Store footer with categories, store links and contact details":
                "Pied de page de la boutique avec les catégories, les liens et les coordonnées",
            "Bloom screenshots": "Captures d'écran de Bloom",
            "Bloom home screen with pregnancy week summary, mood check-in and support cards":
                "Écran d'accueil de Bloom avec le résumé de la grossesse, le suivi de l'humeur et les cartes de soutien",
            "My Pregnancy screen with a week selector and weekly baby development":
                "Écran Ma grossesse avec un sélecteur de semaine et le développement hebdomadaire du bébé",
            "Safety Circle screen listing people to turn to, with add partner and add doctor actions":
                "Écran Cercle de sécurité présentant les personnes à contacter et les options pour ajouter un partenaire ou un médecin",
            "Foodie screenshots": "Captures d'écran de Foodie",
            "Foodie onboarding screen with a delivery rider illustration":
                "Écran d'accueil de Foodie avec une illustration de livreur",
            "Restaurant page with ratings, delivery details and a menu":
                "Page du restaurant avec les évaluations, les informations de livraison et le menu",
            "Restaurant reviews screen with a rating summary and review cards":
                "Écran des avis du restaurant avec un résumé des évaluations et les commentaires"
        },

        es: {
            // Navigation
            "Skip to content": "Saltar al contenido",
            "Journey route": "Ruta del recorrido",
            "The Beginning": "El comienzo",
            "My Story": "Mi historia",
            "The Islands": "Las islas",
            "My Equipment": "Mi equipo",
            "Final Destination": "Destino final",
            "The Final Destination": "El destino final",
            "Sea chart": "Mapa náutico",
            "Choose a destination to sail to.": "Elige un destino al que navegar.",
            "Who I am": "Quién soy",
            "Background and interests": "Trayectoria e intereses",
            "Projects": "Proyectos",
            "Technical skills": "Habilidades técnicas",
            "Contact": "Contacto",
            "Close chart": "Cerrar mapa",

            // Hero
            "Flutter & Dart Developer": "Desarrollador de Flutter y Dart",
            "Building thoughtful digital experiences, one application at a time.":
                "Creando experiencias digitales bien pensadas, una aplicación a la vez.",
            "I turn ideas into practical, intuitive apps and keep getting better at it. Follow the route to see what I've built, what I'm learning and where I'm headed.":
                "Transformo ideas en aplicaciones prácticas e intuitivas, y sigo mejorando en el proceso. Sigue mi recorrido para descubrir lo que he construido, lo que estoy aprendiendo y hacia dónde me dirijo.",
            "Explore my journey": "Explora mi recorrido",
            "View my projects": "Ver mis proyectos",
            "Scroll to set sail": "Desplázate para zarpar",

            // Story
            "My story": "Mi historia",
            "I'm a Flutter and Dart developer who learns by building. Every project is a new stretch of sea: something practical to solve, something new to understand, and a better way to do it than last time.":
                "Soy desarrollador de Flutter y Dart, y aprendo creando. Cada proyecto es una nueva travesía: un problema práctico que resolver, algo nuevo que comprender y una forma mejor de hacerlo que la vez anterior.",
            "I'm also studying for a B.Tech in Biochemistry at Abubakar Tafawa Balewa University (ATBU), Bauchi, while software development remains my main focus.":
                "También estoy cursando estudios de Bioquímica en la Universidad Abubakar Tafawa Balewa (ATBU), en Bauchi, mientras que el desarrollo de software sigue siendo mi principal enfoque.",
            "My interests are mobile development, backend integration and application architecture, and I care most about products that solve real problems.":
                "Mis intereses incluyen el desarrollo móvil, la integración del backend y la arquitectura de aplicaciones. Me interesan especialmente los productos que resuelven problemas reales.",
            "Mobile development": "Desarrollo móvil",
            "Backend integration": "Integración backend",
            "Software architecture": "Arquitectura de software",
            "Practical problem solving": "Resolución práctica de problemas",

            // Projects
            "The islands": "Las islas",
            "Each project is a different stretch of the journey. The status labels show where each one really stands.":
                "Cada proyecto representa una etapa diferente del recorrido. Las etiquetas de estado muestran la situación real de cada uno.",
            "Live": "En línea",
            "In development": "En desarrollo",
            "Planned / in development": "Planificado / en desarrollo",
            "E-commerce website for a gadget store":
                "Tienda online de dispositivos electrónicos",
            "Flutter mobile application": "Aplicación móvil Flutter",
            "Food delivery platform": "Plataforma de entrega de comida",
            "Educational application": "Aplicación educativa",

            "A modern e-commerce platform for a gadget store, designed to make browsing and purchasing phones, laptops, and accessories straightforward.":
                "Una plataforma de comercio electrónico moderna para una tienda de dispositivos tecnológicos, diseñada para facilitar la búsqueda y compra de teléfonos, portátiles y accesorios.",
            "An emotional-wellbeing-first pregnancy companion designed to help expectant mothers feel informed, supported, and more confident throughout pregnancy.":
                "Un compañero de embarazo centrado en el bienestar emocional, diseñado para ayudar a las futuras madres a sentirse informadas, acompañadas y más seguras durante todo el embarazo.",
            "A food delivery platform designed to connect customers, restaurants, and delivery riders through an integrated application ecosystem.":
                "Una plataforma de entrega de comida diseñada para conectar a clientes, restaurantes y repartidores mediante un ecosistema integrado de aplicaciones.",
            "An educational application designed to help students access useful academic resources and improve their learning experience.":
                "Una aplicación educativa diseñada para ayudar a los estudiantes a acceder a recursos académicos útiles y mejorar su experiencia de aprendizaje.",

            "Live demo": "Ver demostración",
            "Source code": "Código fuente",
            "Screenshots will appear once the interface is built.":
                "Las capturas de pantalla aparecerán cuando se construya la interfaz.",

            // Equipment
            "My equipment": "Mi equipo",
            "The tools I sail with, grouped by what they do.":
                "Las herramientas que utilizo, agrupadas según su función.",
            "Languages": "Lenguajes",
            "The charts I read": "Los mapas que consulto",
            "Tools": "Herramientas",
            "On my belt": "En mi equipo",
            "Backend and database": "Backend y base de datos",
            "What lies below the waterline": "Lo que hay bajo la línea de flotación",
            "Currently exploring": "Explorando actualmente",
            "Uncharted waters": "Aguas inexploradas",
            "The ship I sail": "El barco que utilizo",
            "REST API integration": "Integración de API REST",
            "Local storage": "Almacenamiento local",
            "JSON serialization": "Serialización JSON",
            "PostgreSQL fundamentals": "Fundamentos de PostgreSQL",
            "Data structures and algorithms": "Estructuras de datos y algoritmos",
            "UI/UX design": "Diseño UI/UX",
            "Backend development": "Desarrollo backend",

            // Contact and footer
            "Every journey begins with a conversation.":
                "Cada viaje comienza con una conversación.",
            "Have a project, an opportunity or an interesting idea? Let's build something meaningful.":
                "¿Tienes un proyecto, una oportunidad o una idea interesante? Construyamos algo significativo.",
            "Email": "Correo electrónico",
            "Based in Nigeria.": "Con sede en Nigeria.",
            "Hand-built with HTML, CSS and JavaScript.":
                "Creado con HTML, CSS y JavaScript.",

            // Image descriptions and accessibility
            "Melisco Gadgets screenshots": "Capturas de pantalla de Melisco Gadgets",
            "Melisco Gadgets homepage with the headline Authentic tech, Guaranteed quality":
                "Página de inicio de Melisco Gadgets con el título Tecnología auténtica, calidad garantizada",
            "Featured gadgets listing with two phones, prices and add-to-cart buttons":
                "Listado de dispositivos destacados con dos teléfonos, precios y botones para añadir al carrito",
            "Store footer with categories, store links and contact details":
                "Pie de página de la tienda con categorías, enlaces e información de contacto",
            "Bloom screenshots": "Capturas de pantalla de Bloom",
            "Bloom home screen with pregnancy week summary, mood check-in and support cards":
                "Pantalla de inicio de Bloom con resumen de la semana de embarazo, registro del estado de ánimo y tarjetas de apoyo",
            "My Pregnancy screen with a week selector and weekly baby development":
                "Pantalla Mi embarazo con selector de semana y desarrollo semanal del bebé",
            "Safety Circle screen listing people to turn to, with add partner and add doctor actions":
                "Pantalla Círculo de seguridad con personas de confianza y opciones para añadir pareja o médico",
            "Foodie screenshots": "Capturas de pantalla de Foodie",
            "Foodie onboarding screen with a delivery rider illustration":
                "Pantalla de bienvenida de Foodie con una ilustración de un repartidor",
            "Restaurant page with ratings, delivery details and a menu":
                "Página del restaurante con valoraciones, información de entrega y menú",
            "Restaurant reviews screen with a rating summary and review cards":
                "Pantalla de opiniones del restaurante con resumen de valoraciones y tarjetas de comentarios"
        }
    };

    const supportedLanguages = ["en", "fr", "es"];
    const storageKey = "portfolio-language";

    /* -----------------------------------------------------
       LANGUAGE SELECTOR
       ----------------------------------------------------- */

    const style = document.createElement("style");

    style.textContent = `
    .language-switcher {
      position: fixed;
      top: max(14px, env(safe-area-inset-top));
      right: 16px;
      z-index: 10000;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border: 1px solid var(--gold, #e9b44c);
      border-radius: 30px;
      background: rgba(6, 16, 38, 0.96);
      backdrop-filter: blur(10px);
      box-shadow: 0 6px 24px rgba(0,0,0,0.22);
    }

    .language-switcher label {
      color: var(--muted, #a9b8da);
      font-size: 12px;
    }

    .language-switcher select {
      border: none;
      outline: none;
      background: transparent;
      color: var(--ink, #fff);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }

    .language-switcher option {
      background: #071530;
      color: white;
    }

    @media (max-width: 420px) {
      .language-switcher {
        right: 10px;
        top: max(10px, env(safe-area-inset-top));
      }

      .language-switcher label {
        display: none;
      }
    }
  `;

    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "language-switcher";

    container.innerHTML = `
    <label for="portfolioLanguage">Language</label>
    <select id="portfolioLanguage" aria-label="Choose language">
      <option value="en">English</option>
      <option value="fr">Français</option>
      <option value="es">Español</option>
    </select>
  `;

    document.body.appendChild(container);

    const select = container.querySelector("select");
    const label = container.querySelector("label");

    /* -----------------------------------------------------
       ORIGINAL TEXT STORAGE
  
       WeakMaps preserve the original English text, even
       after the page has been translated.
       ----------------------------------------------------- */

    const originalText = new WeakMap();
    const originalAttributes = new WeakMap();

    let currentLanguage = "en";

    function getTranslation(text, language) {
        const dictionary = translations[language];

        if (!dictionary) return null;

        if (Object.prototype.hasOwnProperty.call(dictionary, text)) {
            return dictionary[text];
        }

        // Dynamic journey progress
        const progress = text.match(/^(\d+)% travelled$/);

        if (progress) {
            if (language === "fr") {
                return `${progress[1]} % parcouru`;
            }

            if (language === "es") {
                return `${progress[1]} % recorrido`;
            }
        }

        return null;
    }

    function translateTextNode(node) {
        if (!node || node.nodeType !== Node.TEXT_NODE) return;

        const parent = node.parentElement;

        if (!parent) return;

        if (
            parent.closest(
                "script, style, noscript, select, option, .language-switcher"
            )
        ) {
            return;
        }

        if (!originalText.has(node)) {
            originalText.set(node, node.nodeValue);
        }

        const original = originalText.get(node);
        const trimmed = original.trim();

        if (!trimmed) return;

        let replacement = original;

        if (currentLanguage !== "en") {
            const dictionary = translations[currentLanguage] || {};

            // Exact match first
            let translated = dictionary[trimmed];

            // Flexible whitespace matching
            if (!translated) {
                const normalized = trimmed.replace(/\s+/g, " ");

                const matchingKey = Object.keys(dictionary).find(
                    key => key.replace(/\s+/g, " ") === normalized
                );

                if (matchingKey) {
                    translated = dictionary[matchingKey];
                }
            }

            if (translated) {
                const leading = original.match(/^\s*/)[0];
                const trailing = original.match(/\s*$/)[0];

                replacement = leading + translated + trailing;
            }
        }

        if (node.nodeValue !== replacement) {
            node.nodeValue = replacement;
        }
    }

    /* -----------------------------------------------------
       ACCESSIBILITY ATTRIBUTES
  
       Translate alt, aria-label, title and placeholder.
       ----------------------------------------------------- */

    const translatedAttributes = [
        "alt",
        "aria-label",
        "title",
        "placeholder"
    ];

    function translateAttribute(element, attribute) {
        if (!element.hasAttribute(attribute)) return;

        let stored = originalAttributes.get(element);

        if (!stored) {
            stored = {};
            originalAttributes.set(element, stored);
        }

        if (!(attribute in stored)) {
            stored[attribute] = element.getAttribute(attribute);
        }

        const original = stored[attribute];
        let replacement = original;

        if (currentLanguage !== "en") {
            const translated = getTranslation(original, currentLanguage);

            if (translated !== null) {
                replacement = translated;
            }
        }

        if (element.getAttribute(attribute) !== replacement) {
            element.setAttribute(attribute, replacement);
        }
    }

    function processElement(element) {
        if (!element || element.nodeType !== Node.ELEMENT_NODE) return;

        if (element.closest(".language-switcher")) return;

        translatedAttributes.forEach(attribute => {
            translateAttribute(element, attribute);
        });

        element.querySelectorAll("*").forEach(child => {
            translatedAttributes.forEach(attribute => {
                translateAttribute(child, attribute);
            });
        });
    }

    function processTextNodes(root) {
        if (!root) return;

        if (root.nodeType === Node.TEXT_NODE) {
            translateTextNode(root);
            return;
        }

        if (root.nodeType !== Node.ELEMENT_NODE &&
            root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
            return;
        }

        if (
            root.nodeType === Node.ELEMENT_NODE &&
            root.closest(".language-switcher")
        ) {
            return;
        }

        const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    if (
                        node.parentElement &&
                        node.parentElement.closest(
                            "script, style, noscript, select, option, .language-switcher"
                        )
                    ) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        while (walker.nextNode()) {
            translateTextNode(walker.currentNode);
        }
    }

    /* -----------------------------------------------------
       APPLY LANGUAGE
       ----------------------------------------------------- */

    function changeLanguage(language) {
        if (!supportedLanguages.includes(language)) {
            language = "en";
        }

        currentLanguage = language;

        document.documentElement.lang = language;

        // Translate all existing visible text.
        processTextNodes(document.body);

        // Translate accessibility attributes.
        processElement(document.body);

        // Update the language selector label.
        label.textContent =
            language === "fr" ? "Langue" :
                language === "es" ? "Idioma" :
                    "Language";

        select.value = language;

        try {
            localStorage.setItem(storageKey, language);
        } catch (error) {
            // Continue even if browser storage is unavailable.
        }
    }

    /* -----------------------------------------------------
       WATCH FOR DYNAMIC CONTENT
  
       This catches text created or replaced by script.js,
       including the mobile destination and progress value.
       ----------------------------------------------------- */

    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            if (mutation.type === "characterData") {
                translateTextNode(mutation.target);
            }

            if (mutation.type === "childList") {
                mutation.addedNodes.forEach(node => {
                    processTextNodes(node);

                    if (node.nodeType === Node.ELEMENT_NODE) {
                        processElement(node);
                    }
                });
            }

            if (mutation.type === "attributes") {
                translateAttribute(
                    mutation.target,
                    mutation.attributeName
                );
            }
        });
    });

    /* -----------------------------------------------------
       INITIALIZE
       ----------------------------------------------------- */

    let savedLanguage = "en";

    try {
        savedLanguage = localStorage.getItem(storageKey) || "en";
    } catch (error) {
        // English is the default.
    }

    changeLanguage(
        supportedLanguages.includes(savedLanguage)
            ? savedLanguage
            : "en"
    );

    observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: translatedAttributes
    });

    select.addEventListener("change", () => {
        changeLanguage(select.value);
    });

})();
