
/* ============================================
   PORTFOLIO LANGUAGE SWITCHER
   English | French | Spanish
   ============================================ */

(() => {
    const translations = {
        fr: {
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
            "Flutter & Dart Developer": "Développeur Flutter et Dart",
            "Explore my journey": "Explorer mon parcours",
            "View my projects": "Voir mes projets",
            "Scroll to set sail": "Faites défiler pour prendre le large",
            "My story": "Mon histoire",
            "Mobile development": "Développement mobile",
            "Backend integration": "Intégration backend",
            "Software architecture": "Architecture logicielle",
            "Practical problem solving": "Résolution de problèmes concrets",
            "The islands": "Les îles",
            "Live": "En ligne",
            "In development": "En développement",
            "Planned / in development": "Prévu / en développement",
            "E-commerce website for a gadget store": "Site e-commerce pour une boutique de gadgets",
            "Flutter mobile application": "Application mobile Flutter",
            "Food delivery platform": "Plateforme de livraison de repas",
            "Educational application": "Application éducative",
            "Live demo": "Démo en ligne",
            "Source code": "Code source",
            "My equipment": "Mon équipement",
            "Languages": "Langages",
            "Tools": "Outils",
            "Backend and database": "Backend et base de données",
            "Currently exploring": "En cours d’exploration",
            "Data structures and algorithms": "Structures de données et algorithmes",
            "Every journey begins with a conversation.": "Chaque voyage commence par une conversation.",
            "Email": "E-mail",
            "Based in Nigeria.": "Basé au Nigeria.",
            "Hand-built with HTML, CSS and JavaScript.": "Réalisé avec HTML, CSS et JavaScript.",
            "Language": "Langue"
        },

        es: {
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
            "Flutter & Dart Developer": "Desarrollador de Flutter y Dart",
            "Explore my journey": "Explora mi recorrido",
            "View my projects": "Ver mis proyectos",
            "Scroll to set sail": "Desplázate para zarpar",
            "My story": "Mi historia",
            "Mobile development": "Desarrollo móvil",
            "Backend integration": "Integración backend",
            "Software architecture": "Arquitectura de software",
            "Practical problem solving": "Resolución práctica de problemas",
            "The islands": "Las islas",
            "Live": "En línea",
            "In development": "En desarrollo",
            "Planned / in development": "Planificado / en desarrollo",
            "E-commerce website for a gadget store": "Tienda online de dispositivos electrónicos",
            "Flutter mobile application": "Aplicación móvil Flutter",
            "Food delivery platform": "Plataforma de entrega de comida",
            "Educational application": "Aplicación educativa",
            "Live demo": "Ver demostración",
            "Source code": "Código fuente",
            "My equipment": "Mi equipo",
            "Languages": "Lenguajes",
            "Tools": "Herramientas",
            "Backend and database": "Backend y base de datos",
            "Currently exploring": "Explorando actualmente",
            "Data structures and algorithms": "Estructuras de datos y algoritmos",
            "Every journey begins with a conversation.": "Cada viaje comienza con una conversación.",
            "Email": "Correo electrónico",
            "Based in Nigeria.": "Con sede en Nigeria.",
            "Hand-built with HTML, CSS and JavaScript.": "Creado con HTML, CSS y JavaScript.",
            "Language": "Idioma"
        }
    };

    /* LANGUAGE SELECTOR DESIGN */
    const style = document.createElement("style");

    style.textContent = `
    .language-switcher {
      position: fixed;
      top: max(14px, env(safe-area-inset-top));
      right: 16px;
      z-index: 1000;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 12px;
      border: 1px solid var(--gold, #e9b44c);
      border-radius: 30px;
      background: rgba(6, 16, 38, 0.95);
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

    /* CREATE SELECTOR */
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

    /* SAVE ORIGINAL TEXT */
    const textNodes = [];

    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode(node) {
                if (
                    !node.nodeValue.trim() ||
                    node.parentElement.closest("script, style, select, option")
                ) {
                    return NodeFilter.FILTER_REJECT;
                }

                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );

    while (walker.nextNode()) {
        const node = walker.currentNode;

        node.__originalText = node.nodeValue;

        textNodes.push(node);
    }

    /* TRANSLATION FUNCTION */
    function changeLanguage(language) {
        const dictionary = translations[language] || {};

        textNodes.forEach(node => {
            const original = node.__originalText;
            const trimmed = original.trim();

            let translated = dictionary[trimmed];

            // Dynamic journey progress percentage
            const progress = trimmed.match(/^(\d+)% travelled$/);

            if (!translated && progress) {
                translated = language === "fr"
                    ? `${progress[1]} % parcouru`
                    : `${progress[1]} % recorrido`;
            }

            if (language === "en") {
                node.nodeValue = original;
            } else if (translated) {
                const leading = original.match(/^\s*/)[0];
                const trailing = original.match(/\s*$/)[0];

                node.nodeValue = leading + translated + trailing;
            } else {
                node.nodeValue = original;
            }
        });

        document.documentElement.lang = language;

        container.querySelector("label").textContent =
            language === "fr" ? "Langue" :
                language === "es" ? "Idioma" :
                    "Language";

        select.value = language;

        try {
            localStorage.setItem("portfolio-language", language);
        } catch (error) {
            // Storage may be unavailable.
        }
    }

    /* HANDLE LANGUAGE CHANGE */
    select.addEventListener("change", () => {
        changeLanguage(select.value);
    });

    /* RESTORE SAVED LANGUAGE */
    let savedLanguage = "en";

    try {
        savedLanguage =
            localStorage.getItem("portfolio-language") || "en";
    } catch (error) { }

    changeLanguage(
        ["en", "fr", "es"].includes(savedLanguage)
            ? savedLanguage
            : "en"
    );

})();
