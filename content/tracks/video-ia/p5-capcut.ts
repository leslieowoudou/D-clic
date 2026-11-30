import type { Lesson, Shot } from "@/lib/types";

const sh = (kind: Shot["kind"], extra: Partial<Shot> = {}): Shot => ({ kind, name: "CapCut", tint: "#06b6d4", url: "capcut.com", ...extra });

export const lesson: Lesson = {
  id: "video-ia/pre-capcut",
  slug: "compte-capcut",
  section: "Prérequis : tes outils",
  tag: "Prérequis",
  title: "Créer son compte CapCut",
  summary: "Où l'utiliser, inscription, gratuit ou Pro.",
  cover: "/media/aub.webp",
  minutes: 10,
  access: "free",
  steps: [
    {
      type: "read",
      id: "role",
      title: "À quoi ça sert",
      visual: { kind: "timeline", tint: "#06b6d4", url: "capcut.com" },
      body: "**CapCut** est un outil de **montage vidéo**. À la leçon 5, tu y assembleras tes clips, avec une voix ou une musique et des sous-titres. Créer ton compte maintenant te fera gagner du temps.",
      cards: [
        { emoji: "📱", title: "Application mobile", badge: "Pour débuter", text: "iPhone et Android." },
        { emoji: "🌐", title: "Dans le navigateur", badge: "Pour débuter", text: "Sur capcut.com, sans rien installer." },
        { emoji: "💻", title: "Application ordinateur", text: "Windows et Mac, plus confortable pour de longs montages." },
      ],
    },
    {
      type: "read",
      id: "creation",
      title: "Créer ton compte",
      body: "Télécharge l'appli **uniquement** depuis l'App Store, Google Play ou capcut.com. Si tu es mineur, demande l'aide d'un adulte. L'interface évolue : cherche l'équivalent si un bouton a changé de nom.",
      steps: [
        { emoji: "🌐", title: "Ouvre le site officiel", text: "Ou installe l'appli CapCut sur ton téléphone ou ton ordinateur.", link: { label: "Ouvrir capcut.com", url: "https://www.capcut.com/" } , shot: sh("landing") },
        { emoji: "👆", title: "Clique sur « S'inscrire »", text: "Ou « Se connecter », selon l'écran." , shot: sh("landing", { hl: "signup" }) },
        { emoji: "📧", title: "Choisis ta méthode", text: "E-mail, téléphone, ou un compte existant (Google, TikTok, Facebook, Apple selon les options). Si tu choisis Google, c'est ton compte Google qui sert d'identifiant, mais CapCut reste un service à part, avec ses propres abonnements." , shot: sh("chooser", { hl: "email", options: ["Google", "TikTok", "Facebook", "Apple"] }) },
        { emoji: "🔢", title: "Saisis le code de vérification", text: "Reçu par e-mail ou par SMS." , shot: sh("code", { hl: "code" }) },
        { emoji: "🎂", title: "Indique ta date de naissance", text: "Si on te la demande." , shot: sh("profile", { hl: "birth" }) },
        { emoji: "✅", title: "Tu arrives sur l'écran d'accueil", text: "Ton compte est prêt. Passons à la découverte de l'interface." , shot: sh("projects", { hl: "new" }) },
      ],
    },
    {
      type: "read",
      id: "interface",
      title: "Découvrir l'interface",
      visual: { kind: "tourEdit", tint: "#06b6d4", url: "capcut.com" },
      body: "Crée un **nouveau projet** depuis l'accueil : tu arrives dans l'éditeur. Voici ses quatre zones. Les noms exacts varient selon que tu es sur téléphone, ordinateur ou navigateur.",
      steps: [
        { emoji: "📥", title: "Les médias", text: "Importe ici tes vidéos, images et sons. Ils apparaissent sous forme de vignettes." },
        { emoji: "▶️", title: "L'aperçu", text: "Le lecteur qui te montre le résultat. Lance la lecture pour vérifier ton montage." },
        { emoji: "🎞️", title: "Les pistes (la timeline)", text: "Tu y poses tes clips dans l'ordre. Sélectionne un clip pour le couper, le déplacer ou le supprimer." },
        { emoji: "📤", title: "Exporter", text: "Le bouton, souvent en haut à droite, qui crée le fichier vidéo final." },
      ],
    },
    {
      type: "read",
      id: "formules",
      title: "Gratuit ou Pro ?",
      body: "**Reste en gratuit.** Les éléments réservés au Pro portent un petit symbole : évite-les, ils peuvent exiger un abonnement à l'export. Les limites de qualité d'export du gratuit dépendent de l'appareil et de la version : fais le test à l'étape suivante.",
      cards: [
        { emoji: "🆓", title: "Gratuit", badge: "Suffit largement", text: "Importer, couper, ordonner, musique, sous-titres, exporter." },
        { emoji: "⭐", title: "Pro", badge: "≈ 8 à 20 $/mois", text: "Effets et modèles en plus. Prix très variables selon pays et sources : à vérifier." },
      ],
    },
    {
      type: "checklist",
      id: "verifier",
      title: "Vérifie que ça marche",
      body: "Fais ce petit test dans CapCut :",
      items: [
        "Mon compte est créé et je suis connecté(e)",
        "J'ai créé un nouveau projet et importé une courte vidéo de test",
        "J'ai repéré les quatre zones : médias, aperçu, pistes, exporter",
        "Je sais où retrouver mes projets",
      ],
      tools: ["capcut"],
    },
  ],
};
