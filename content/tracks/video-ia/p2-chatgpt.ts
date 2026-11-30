import type { Lesson, Shot } from "@/lib/types";

const sh = (kind: Shot["kind"], extra: Partial<Shot> = {}): Shot => ({ kind, name: "ChatGPT", tint: "#10a37f", url: "chatgpt.com", ...extra });

export const lesson: Lesson = {
  id: "video-ia/pre-chatgpt",
  slug: "compte-chatgpt",
  section: "Prérequis : tes outils",
  tag: "Prérequis",
  title: "Créer son compte ChatGPT",
  summary: "Inscription pas à pas, formules et premier test.",
  cover: "/media/cabine.webp",
  minutes: 10,
  access: "free",
  steps: [
    {
      type: "read",
      id: "role",
      title: "À quoi ça sert",
      visual: { kind: "chat", tint: "#10a37f", url: "chatgpt.com" },
      body: "**ChatGPT** est l'assistant d'OpenAI. Un **compte gratuit** suffit pour démarrer. Dans l'atelier, tu t'en serviras pour :",
      cards: [
        { emoji: "✍️", title: "Le script", text: "Leçon 1" },
        { emoji: "🎞️", title: "Les scènes", text: "Leçon 2" },
        { emoji: "🖼️", title: "Les images", badge: "Recommandé", text: "Leçon 3 : rendu généralement plus clair et fiable." },
      ],
    },
    {
      type: "read",
      id: "creation",
      title: "Créer ton compte",
      body: "Chaque étape est illustrée à droite : l'élément à cliquer est entouré en orange. L'interface évolue : si un bouton a changé de nom, cherche l'équivalent.",
      steps: [
        { emoji: "🌐", title: "Ouvre le site officiel", text: "Ou installe l'appli ChatGPT (App Store, Google Play), éditeur OpenAI.", link: { label: "Ouvrir chatgpt.com", url: "https://chatgpt.com/" } , shot: sh("landing") },
        { emoji: "👆", title: "Clique sur « S'inscrire »", text: "« Sign up » si le site est en anglais." , shot: sh("landing", { hl: "signup" }) },
        { emoji: "📧", title: "Choisis ta méthode", text: "E-mail et mot de passe, ou compte Google, Microsoft ou Apple (plus rapide). Ce compte reste propre à ChatGPT, même si tu t'inscris avec Google." , shot: sh("chooser", { hl: "email", options: ["Google", "Microsoft", "Apple"] }) },
        { emoji: "🔢", title: "Saisis le code reçu par e-mail", text: "Regarde dans les courriers indésirables s'il n'arrive pas." , shot: sh("code", { hl: "code" }) },
        { emoji: "🎂", title: "Indique ton prénom et ta date de naissance", text: "Âge minimum 13 ans, avec l'accord d'un parent avant 18 ans." , shot: sh("profile", { hl: "birth" }) },
        { emoji: "✅", title: "Tu arrives sur la page de discussion", text: "Ton compte est prêt. Passons à la découverte de l'interface." , shot: sh("home", { hl: "input" }) },
      ],
    },
    {
      type: "read",
      id: "interface",
      title: "Découvrir l'interface",
      visual: { kind: "tourChat", tint: "#10a37f", url: "chatgpt.com", labels: ["Nouveau chat", "Tes discussions", "Message à ChatGPT", "+"] },
      body: "Voici les quatre éléments à connaître. Sur téléphone, le menu latéral s'ouvre avec l'icône ☰ en haut à gauche.",
      steps: [
        { emoji: "➕", title: "Nouvelle discussion", text: "Une discussion = une conversation dont ChatGPT retient le fil. Commence-en une nouvelle pour chaque sujet." },
        { emoji: "🗂️", title: "Tes discussions", text: "Toutes tes conversations sont gardées dans cette liste : tu peux y revenir et reprendre où tu en étais." },
        { emoji: "⌨️", title: "La zone de message", text: "Écris ta consigne, puis Entrée pour envoyer (Maj + Entrée pour passer à la ligne)." },
        { emoji: "📎", title: "Le bouton « + »", text: "Joindre une image ou un fichier, et accéder à des outils comme la création d'images (selon ta version)." },
      ],
    },
    {
      type: "read",
      id: "formules",
      title: "Quelle formule choisir ?",
      body: "Repères de fin novembre 2026, **à vérifier** sur la page des tarifs. **Notre conseil : commence gratuit.** Si tu atteins la limite d'images, attends ou utilise Gemini.",
      cards: [
        { emoji: "🆓", title: "Gratuit", text: "Messages et images limités. Parfait pour tester (fais le test à l'étape suivante)." },
        { emoji: "🌱", title: "Go", badge: "≈ 8 $/mois", text: "Plus de messages et d'images que le gratuit (selon les pays)." },
        { emoji: "⭐", title: "Plus", badge: "≈ 20 $/mois", text: "Usage plus confortable, images plus complexes." },
        { emoji: "💼", title: "Pro", badge: "dès ≈ 100 $/mois", text: "Usage intensif. Inutile pour cet atelier." },
      ],
    },
    {
      type: "checklist",
      id: "verifier",
      title: "Vérifie que ça marche",
      body: "Fais ces petits tests dans ChatGPT. Deux minutes, et pas de surprise plus tard.",
      items: [
        "Mon compte est créé et je suis connecté(e)",
        "J'ai envoyé un premier message, par exemple « Bonjour, présente-toi en deux phrases »",
        "J'ai demandé une image simple, par exemple « Dessine un hérisson timide, style dessin animé 3D, format vertical », et je sais si ma formule me le permet",
        "Je sais ouvrir une nouvelle discussion et retrouver mes anciennes conversations",
      ],
      tools: ["chatgpt"],
    },
  ],
};
