/* Portfolio language switch — local translations, no external service. */
(() => {
  "use strict";
  const en = {
  "Projets": "Projects",
  "Profil": "Profile",
  "Mode recruteur": "Recruiter mode",
  "← Retour aux étoiles": "← Back to the stars",
  "Restons en contact": "Let's stay in touch",
  "Envie de parler stage, projet ou opportunité ?": "Want to discuss an internship, a project or an opportunity?",
  "Je suis disponible pour échanger autour d’un stage, d’un projet ou d’une opportunité dans le jeu vidéo et le design interactif.": "I'm available to discuss internships, projects and opportunities in video games and interactive design.",
  "Télécharger mon CV": "Download my CV (French)",
  "Navigation principale": "Main navigation",
  "Remonter en haut": "Back to top",
  "03 — Parcours": "03 — Experience",
  "Télécharger mon CV (PDF)": "Download my CV (French PDF)",
  "Consulter le CV": "View CV (French)",
  "04 — Parcours": "04 — Experience",
  "Une progression autour du design, de la documentation et de la production.": "A journey through design, documentation and production.",
  "Documentation de projet": "Project documentation",
  "Structurer des idées de jeu en GDD, GDO, one page, pitch et intentions claires.": "Turning game ideas into GDDs, GDOs, one-pagers, pitches and clear design intentions.",
  "Projets de groupe": "Team projects",
  "Contribuer à plusieurs pôles : VFX, sound design, documentation, aide générale et support design.": "Contributing across disciplines: VFX, sound design, documentation, general assistance and design support.",
  "Créer des univers, indices, dialogues, fins et expériences narratives interactives.": "Creating worlds, clues, dialogue, endings and interactive narrative experiences.",
  "Pas le temps ? Voici la version express.": "Short on time? Here's the quick version.",
  "Un résumé rapide de mon profil, mes rôles, mes projets et mes liens utiles, pensé pour être lu en moins d’une minute.": "A brief overview of my profile, roles, projects and useful links, designed to be read in under a minute.",
  "Ouvrir le mode recruteur": "Open recruiter mode",
  "Voir mon itch.io": "Visit my itch.io",
  "Portfolio Game Design — Théo Kerfriden": "Game Design Portfolio — Théo Kerfriden",
  "Je conçois et documente des expériences de jeu, avec une attention portée au ressenti, aux systèmes et à l’ambiance.": "I design and document game experiences, with a focus on game feel, systems and atmosphere.",
  "Explorer mes créations": "Explore my work",
  "Mon parcours": "My experience",
  "À propos": "About",
  "Découvrir mon profil": "Get to know me",
  "Échanger ensemble": "Let's connect",
  "✧ Choisissez une constellation": "✧ Choose a constellation",
  "✧ Contempler le ciel": "✧ Watch the stars",
  "Quitter la contemplation · Échap": "Exit stargazing · Esc",
  "Profil — Théo Kerfriden": "Profile — Théo Kerfriden",
  "02 — Profil": "02 — Profile",
  "01 — Profil": "01 — Profile",
  "Je transforme des idées en expériences compréhensibles, jouables et présentables.": "I turn ideas into experiences that are clear, playable and ready to present.",
  "Mon profil mélange game design, narrative design, documentation et prototypage. J’aime construire des mécaniques qui racontent quelque chose, puis les rendre claires pour une équipe grâce à des documents propres et exploitables.": "My background combines game design, narrative design, documentation and prototyping. I enjoy building mechanics that tell a story and communicating them to a team through clear, actionable documentation.",
  "projets principaux": "main projects",
  "documentation design": "design documentation",
  "prototypage & intégration": "prototyping & integration",
  "Constellation de compétences": "Skill constellation",
  "Mon système solaire": "My solar system",
  "Sélectionnez une planète pour découvrir les projets associés.": "Select a planet to discover the related projects.",
  "Audiovisuel": "Audiovisual Production",
  "Projets associés": "Related projects",
  "Production audiovisuelle": "Audiovisual production",
  "Missions prévues : musique, trailer et cinématiques.": "Planned tasks: music, trailer and cinematics.",
  "Pourquoi moi ?": "Why me?",
  "Je ne montre pas seulement des projets : je montre une façon de travailler.": "I don't just showcase projects: I showcase how I work.",
  "Mon objectif est simple : concevoir des expériences claires, documentées et compréhensibles par une équipe.": "My goal is simple: to design clear, well-documented experiences that a team can understand.",
  "J’aime créer des mécaniques qui ont une intention claire et qui produisent une émotion chez le joueur.": "I enjoy creating mechanics with a clear purpose that evoke emotions in players.",
  "Je construis des univers, des dialogues et des indices qui accompagnent naturellement la progression du joueur.": "I build worlds, dialogue and clues that naturally support the player's progression.",
  "Une bonne idée doit pouvoir être comprise par toute une équipe. C’est pour ça que j’accorde beaucoup d’importance aux GDD, GDO et documents clairs.": "A good idea should be understood by the whole team. That's why I place great importance on clear GDDs, GDOs and other documentation.",
  "Polyvalence": "Versatility",
  "Selon les besoins du projet, je peux aider en game design, narrative design, VFX, sound design, documentation ou support général.": "Depending on the project's needs, I can contribute to game design, narrative design, VFX, sound design, documentation or general support.",
  "Outils et compétences que je peux apporter.": "Tools and skills I can bring to a team.",
  "Narration": "Narrative",
  "Compétences interactives": "Interactive skills",
  "← Projets": "← Projects",
  "Narrative Design de A à Z": "End-to-end Narrative Design",
  "Expérience narrative centrée sur l’observation, la déduction et l’analyse médicale dans un Londres alternatif sombre.": "A narrative experience focused on observation, deduction and medical analysis in a dark alternate version of London.",
  "Écriture": "Writing",
  "Jeu narratif d’autopsie et d’enquête": "Narrative autopsy and investigation game",
  "Ce que j’ai fait": "My contributions",
  "Création de l’univers et du ton": "Creating the setting and tone",
  "Écriture des cadavres, indices et conclusions": "Writing the cases, clues and conclusions",
  "Construction de la logique d’enquête": "Building the investigation logic",
  "Rédaction des dialogues et pensées du personnage": "Writing dialogue and the character's thoughts",
  "Design des fins et de la progression narrative": "Designing endings and narrative progression",
  "Apprentissage": "What I learned",
  "Ce que ce projet montre de mon profil.": "What this project demonstrates about my approach.",
  "Ce projet m’a permis d’aller au bout d’une narration interactive cohérente, où chaque indice doit servir la compréhension du joueur.": "This project challenged me to build a cohesive interactive narrative in which every clue helps the player understand the story.",
  "Documents & liens": "Documents & links",
  "Documents du projet.": "Project documents.",
  "Documents bientôt disponibles": "Documents coming soon",
  "Mon rôle en clair": "My role at a glance",
  "Ce que ce projet dit de moi.": "What this project says about me.",
  "J’ai imaginé et écrit l’ensemble de l’expérience narrative, de l’univers jusqu’aux indices, dialogues, conclusions et fins.": "I conceived and wrote the entire narrative experience, from its setting to the clues, dialogue, conclusions and endings.",
  "Compétences démontrées": "Skills demonstrated",
  "Écriture de dialogues": "Dialogue writing",
  "Construction d’enquête": "Investigation design",
  "Design de fins": "Ending design",
  "Voir davantage": "Explore further",
  "Envie d’en voir plus ?": "Want to see more?",
  "Pour plus de captures, d’informations ou de versions jouables lorsqu’elles sont disponibles, le plus simple est de passer par mon itch.io.": "Visit my itch.io for more screenshots, information and playable builds where available.",
  "Explorer mon itch.io": "Explore my itch.io",
  "Portfolio interactif — 2026": "Interactive portfolio — 2026",
  "Aperçu Les Affaires Toxiques": "Les Affaires Toxiques screenshot",
  "Documentation GDD/GDO": "GDD/GDO documentation",
  "Projet fictif conçu pour s’exercer à la documentation professionnelle de jeu vidéo : intentions, piliers, gameplay, direction artistique, mécaniques et expérience joueur.": "A fictional game project designed to practise professional video game documentation: design intentions, pillars, gameplay, art direction, mechanics and player experience.",
  "Action-RPG / Dungeon Crawler fictif": "Fictional action RPG / dungeon crawler",
  "Création d’une structure de documentation type GDD/GDO": "Creating a GDD/GDO documentation structure",
  "Définition des piliers de design": "Defining the design pillars",
  "Travail sur la mécanique de torche et la tension d’exploration": "Developing the torch mechanic and exploration tension",
  "Clarification du gameplay, de l’ambiance et du public cible": "Clarifying gameplay, atmosphere and target audience",
  "Ce projet m’a permis de travailler ma capacité à formaliser une idée de jeu de façon claire, lisible et exploitable par une équipe.": "This project helped me develop my ability to formalise a game idea in a clear, readable and actionable way for a team.",
  "Projet phare": "Featured project",
  "Ashen Steel met surtout en avant ma capacité à documenter.": "Ashen Steel highlights my documentation skills.",
  "Ce projet avait pour objectif de construire une documentation professionnelle autour d’un Action-RPG fictif : vision, piliers, gameplay, combat, progression, UX, direction artistique et intentions de design.": "The goal was to create professional documentation for a fictional action RPG: vision, pillars, gameplay, combat, progression, UX, art direction and design intentions.",
  "Consulter le GDD Ashen Steel": "View the Ashen Steel GDD",
  "Google Docs — documentation complète": "Google Docs — full documentation",
  "Consulter le GDD": "View GDD",
  "J’ai conçu et documenté la vision de ce projet fictif à travers une documentation de type GDD/GDO, avec un travail sur le gameplay, les mécaniques, l’ambiance et l’expérience joueur.": "I designed and documented the vision for this fictional project through GDD/GDO documentation, focusing on gameplay, mechanics, atmosphere and player experience.",
  "Structuration d’un projet": "Project structuring",
  "Communication d’une vision": "Communicating a vision",
  "Intentions de gameplay": "Gameplay intentions",
  "Aperçu Ashen Steel": "Ashen Steel screenshot",
  "Création du jeu • Documentation • Narrative Design": "Game Creation • Documentation • Narrative Design",
  "Prototype de jeu de cartes solo imaginé spécifiquement pour le projet, avec une identité visuelle forte et un système de combos.": "An original solo card game prototype with a strong visual identity and a combo system.",
  "Jeu de cartes solo original": "Original solo card game",
  "Création d’un jeu de cartes unique pour le projet": "Creating a unique card game for the project",
  "Design des règles, combos, banque et rivière": "Designing the rules, combos, bank and river",
  "Documentation du fonctionnement du jeu": "Documenting how the game works",
  "Travail sur les familles de cartes et leur identité": "Developing card families and their identity",
  "Ajout d’une couche narrative légère": "Adding a light narrative layer",
  "Ce projet m’a entraîné à créer un système de jeu compréhensible, original et documenté à partir de contraintes simples.": "This project taught me to create a clear, original and well-documented game system from simple constraints.",
  "J’ai conçu un jeu de cartes original pour le projet, ainsi que sa documentation et une légère couche de narrative design.": "I designed an original card game, its documentation and a light narrative layer.",
  "Création de règles": "Rule design",
  "Narrative Design léger": "Light Narrative Design",
  "Aperçu Bas Les Masques": "Bas Les Masques screenshot",
  "VFX • Sound Design • Documentation • Support général": "VFX • Sound Design • Documentation • General Support",
  "Projet de groupe autour d’un restaurant italien et du harcèlement au travail. J’ai contribué à plusieurs pôles pour aider l’équipe à avancer efficacement.": "A team project about an Italian restaurant and workplace harassment. I contributed across disciplines to help the team work efficiently.",
  "Serious game narratif / gestion": "Narrative / management serious game",
  "Création et intégration d’effets VFX liés au stress": "Creating and integrating stress-related visual effects",
  "Sound design et recherche/modification de sons": "Sound design, sourcing and editing audio",
  "Documentation du projet": "Project documentation",
  "Aide générale sur le game design et les besoins de production": "General support for game design and production needs",
  "Support polyvalent lorsque l’équipe avait besoin de renfort": "Flexible support wherever the team needed it",
  "Ce projet m’a appris à être polyvalent, à intervenir là où le projet en avait besoin et à garder une vision globale de l’expérience.": "This project taught me to be versatile, contribute where needed and maintain an overall vision of the experience.",
  "Quêtes & dialogues": "Quests & dialogue (French)",
  "J’ai accompagné l’équipe sur plusieurs aspects de production : VFX, sound design, documentation et aide générale selon les besoins du projet.": "I supported the team across several production areas: VFX, sound design, documentation and general assistance according to project needs.",
  "Travail en équipe": "Teamwork",
  "Aperçu Casa Leone": "Casa Leone screenshot",
  "← Retour aux projets": "← Back to projects",
  "Projet étudiant · En développement": "Student project · In development",
  "Un jeu d’infiltration dans lequel un gobelin d’une cinquantaine de centimètres s’introduit dans un château médiéval pour dérober des trésors et s’échapper.": "A stealth game in which a goblin about half a metre tall sneaks into a medieval castle to steal treasures and escape.",
  "INFILTRATION · CHAOS": "STEALTH · CHAOS",
  "Intentions de design": "Design intentions",
  "Un petit gobelin, un grand château.": "A small goblin, a big castle.",
  "Infiltration et improvisation": "Stealth and improvisation",
  "Observer les routines des personnages, exploiter les éléments du décor, créer des distractions et trouver des chemins adaptés à la petite taille du gobelin.": "Observe character routines, use environmental elements, create distractions and find routes suited to the goblin's small size.",
  "Comédie et chaos": "Comedy and chaos",
  "Transformer les objets ordinaires du château en opportunités de gameplay, avec des réactions et des bruitages caricaturaux.": "Turn ordinary castle objects into gameplay opportunities, with exaggerated reactions and sound effects.",
  "Mon travail": "My work",
  "Conception et documentation": "Design and documentation",
  "Boucles de gameplay et transitions entre les phases de jeu.": "Gameplay loops and transitions between gameplay phases.",
  "Documentation de game design.": "Game design documentation.",
  "Développement de la narration et des comportements des gobelins.": "Developing the narrative and goblin behaviours.",
  "Production à venir": "Upcoming production",
  "Mes prochaines missions": "My next tasks",
  "VFX : création et intégration des effets visuels.": "VFX: creating and integrating visual effects.",
  "SFX : création et intégration des bruitages.": "SFX: creating and integrating sound effects.",
  "Composition musicale et ambiance sonore.": "Music composition and soundscape.",
  "Réalisation et montage du trailer.": "Creating and editing the trailer.",
  "Réalisation des cinématiques.": "Producing cinematics.",
  "Exemple de gameplay du projet": "Gameplay example",
  "La cuisine": "The kitchen",
  "Le joueur peut provoquer un nuage de farine pour gêner la vision du cuisinier et exploiter une flaque d’huile. Les pièges à souris constituent un danger, mais peuvent aussi devenir des outils de distraction une fois désarmés.": "Players can create a cloud of flour to obstruct the cook's vision and make use of an oil spill. Mousetraps are a hazard, but once disarmed, they can also be used as distractions.",
  "Travail collaboratif · PDF": "Collaborative work · French PDF",
  "Gobflin · Projet en développement": "Gobflin · In development",
  "Mode recruteur — Théo Kerfriden": "Recruiter Mode — Théo Kerfriden",
  "← Retour au portfolio": "← Back to portfolio",
  "Théo Kerfriden en 60 secondes.": "Théo Kerfriden in 60 seconds.",
  "Profil game/narrative design, documentation et production polyvalente. Objectif : stage ou opportunité dans le jeu vidéo / design interactif.": "Game and narrative design, documentation and versatile production skills. Seeking an internship or opportunity in video games or interactive design.",
  "Mail": "Email",
  "Atlas céleste": "Celestial atlas",
  "Explorez mon univers": "Explore my universe",
  "✧ Accueil": "✧ Home",
  "Les cinq projets · accès direct": "Five projects · direct access",
  "Compétences": "Skills",
  "Télécharger le CV": "Download CV (French)",
  "Ce que je sais faire": "What I can do",
  "Game design et documentation GDD/GDO": "Game design and GDD/GDO documentation",
  "Narrative design : univers, dialogues, indices, fins": "Narrative design: worlds, dialogue, clues and endings",
  "Unity : intégration, VFX, sound design, support projet": "Unity: integration, VFX, sound design and project support",
  "Création de systèmes de jeu clairs et documentés": "Creating clear and well-documented game systems",
  "Projets clés": "Key projects",
  "— game design, narration et documentation ; VFX, SFX, musique, trailer et cinématiques prévus": "— game design, narrative and documentation; planned VFX, SFX, music, trailer and cinematics",
  "— documentation GDD/GDO": "— GDD/GDO documentation",
  "— VFX, sound design, documentation, aide générale": "— VFX, sound design, documentation and general support",
  "— narrative design de A à Z": "— end-to-end narrative design",
  "— jeu de cartes original + documentation": "— original card game + documentation",
  "Atlas du portfolio": "Portfolio atlas",
  "Projets — Théo Kerfriden": "Projects — Théo Kerfriden",
  "Mes projets": "My projects",
  "En développement": "In development",
  "02 — Projets": "02 — Projects",
  "Mon projet phare, puis mes autres travaux.": "My featured project and other work.",
  "Ashen Steel met surtout en avant ma capacité à concevoir et documenter une vision de jeu complète. Les autres projets montrent ma polyvalence en production, narration et system design.": "Ashen Steel highlights my ability to design and document a complete game vision. My other projects demonstrate versatility in production, narrative and system design.",
  "⭐ Projet phare": "⭐ Featured project",
  "Vision de projet": "Project vision",
  "Voir le projet": "View project",
  "Game Design · Narrative Design · Audiovisuel": "Game Design · Narrative Design · Audiovisual Production",
  "Infiltration et chaos dans un château médiéval, à hauteur de gobelin.": "Stealth and chaos in a medieval castle, from a goblin's perspective.",
  "Projet en développement": "Project in development",
  "Projet de groupe autour d’un restaurant italien et du harcèlement au travail. Contribution polyvalente sur plusieurs pôles.": "A team project about an Italian restaurant and workplace harassment. Contributions across several disciplines.",
  "Création d’un jeu de cartes solo original, avec règles, combos, documentation et légère couche narrative.": "An original solo card game with rules, combos, documentation and a light narrative layer.",
  "Expérience narrative d’autopsie et d’enquête centrée sur l’observation, la déduction et l’écriture interactive.": "A narrative autopsy and investigation experience centred on observation, deduction and interactive writing.",
  "Portfolio de Théo Kerfriden, Game Designer et Narrative Designer : projets, documentation, prototypage et production audiovisuelle.": "Portfolio of Théo Kerfriden, Game Designer and Narrative Designer: projects, documentation, prototyping and audiovisual production.",
  "Gobflin : jeu étudiant d’infiltration et de chaos. Game design, narration et production audiovisuelle.": "Gobflin: a student game about stealth and chaos. Game design, narrative and audiovisual production."
};
  const key = "tk-portfolio-language";
  function storedLanguage() {
    try { return localStorage.getItem(key) === "en" ? "en" : "fr"; }
    catch { return "fr"; }
  }
  const translations = [];
  const find = value => Object.prototype.hasOwnProperty.call(en, value.trim()) ? en[value.trim()] : null;
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement?.closest("script, style, noscript")) continue;
    const original = node.nodeValue;
    const translated = find(original);
    if (translated !== null) translations.push({
      apply: lang => { node.nodeValue = lang === "en" ? original.replace(original.trim(), translated) : original; }
    });
  }
  document.querySelectorAll("[aria-label], [alt], [title], meta[name='description'], meta[property='og:title'], meta[property='og:description']").forEach(el => {
    for (const attr of ["aria-label", "alt", "title", "content"]) {
      if (!el.hasAttribute(attr)) continue;
      const original = el.getAttribute(attr);
      const translated = find(original);
      if (translated !== null) translations.push({
        apply: lang => el.setAttribute(attr, lang === "en" ? translated : original)
      });
    }
  });
  const nav = document.querySelector(".navbar");
  if (!nav) return;
  const toggle = document.createElement("div");
  toggle.className = "language-switch";
  toggle.setAttribute("role", "group");
  const buttons = ["fr", "en"].map(lang => {
    const button = document.createElement("button");
    button.type = "button";
    button.lang = lang;
    button.textContent = lang.toUpperCase();
    button.setAttribute("aria-label", lang === "fr" ? "Français" : "English");
    button.onclick = () => {
      try { localStorage.setItem(key, lang); } catch {}
      apply(lang);
    };
    toggle.append(button);
    return button;
  });
  nav.append(toggle);
  function apply(lang) {
    document.documentElement.lang = lang;
    translations.forEach(translation => translation.apply(lang));
    toggle.setAttribute("aria-label", lang === "en" ? "Website language" : "Langue du site");
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.lang === lang)));
    document.dispatchEvent(new Event("portfolio-language-change"));
  }
  apply(storedLanguage());
  addEventListener("pageshow", event => { if (event.persisted) apply(storedLanguage()); });
  addEventListener("storage", event => { if (event.key === key || event.key === null) apply(storedLanguage()); });
})();
