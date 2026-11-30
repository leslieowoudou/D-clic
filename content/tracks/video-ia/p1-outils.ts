import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "video-ia/pre-outils",
  slug: "choisir-ses-outils",
  section: "Prérequis : tes outils",
  tag: "Prérequis",
  title: "Choisir ses outils",
  summary: "Quatre outils, des formules gratuites et payantes : par où commencer.",
  cover: "/media/duo.webp",
  minutes: 8,
  access: "free",
  steps: [
    {
      type: "read",
      id: "outils",
      title: "Les quatre outils",
      body: "Dans cet atelier, tu utiliseras **ChatGPT, Gemini et CapCut** ; Claude est facultatif. Chaque outil a **son propre compte** et **ses propres abonnements** : payer pour ChatGPT ne donne rien dans Gemini.",
      cards: [
        { emoji: "💬", title: "ChatGPT", badge: "Images recommandées", text: "Écrit le script, découpe en scènes et génère les images." },
        { emoji: "✨", title: "Gemini", badge: "Indispensable", text: "Écrit, génère des images et, avec Veo, crée les vidéos." },
        { emoji: "🧠", title: "Claude", badge: "Facultatif", text: "Une alternative pour écrire. Ne génère ni images ni vidéos." },
        { emoji: "✂️", title: "CapCut", badge: "Montage", text: "Assemble les clips, ajoute voix, musique et sous-titres." },
      ],
    },
    {
      type: "read",
      id: "gratuit-payant",
      title: "Gratuit ou payant ?",
      visual: { kind: "plans" },
      body: "Tu peux **commencer sans payer**, mais les formules gratuites ont des limites (messages, images, vidéos) qui changent souvent.",
      cards: [
        { emoji: "🆓", title: "Budget 0 €", text: "Comptes gratuits. Tu avances, mais tu devras parfois attendre qu'une limite se remette à zéro." },
        { emoji: "🎟️", title: "Petit budget", text: "Un seul abonnement d'un mois (souvent Gemini, pour les vidéos), puis tu résilies. Cherche les offres étudiantes." },
        { emoji: "🚀", title: "Confort", text: "Plusieurs abonnements. Utile si tu produis souvent, inutile pour apprendre." },
      ],
    },
    {
      type: "read",
      id: "avant-payer",
      title: "Avant de payer",
      body: "Ordres de grandeur relevés fin novembre 2026 (sources non officielles, **à vérifier**) : environ **20 $ par mois** pour les formules standard, ChatGPT Go autour de 8 $.",
      steps: [
        { emoji: "🔎", title: "Vérifie le prix", text: "Sur le site officiel de l'outil, avec la durée et les conditions." },
        { emoji: "📅", title: "Note la date de renouvellement", text: "Pour résilier à temps si tu ne continues pas." },
        { emoji: "🔒", title: "Protège ta carte", text: "Ne la saisis jamais sur une page qui n'est pas le site officiel." },
        { emoji: "👨‍👩‍👧", title: "Si tu es mineur", text: "Demande l'accord d'un adulte." },
      ],
    },
    {
      type: "quiz",
      id: "quiz-minimum",
      title: "Quiz",
      question: "Techniquement, quel est le strict minimum pour réaliser ta vidéo ?",
      options: [
        "Claude et ChatGPT",
        "Gemini (pour écrire, générer des images et animer avec Veo) et CapCut (pour le montage)",
        "CapCut seulement",
      ],
      answer: 1,
      explanation:
        "Gemini couvre le texte, les images et, avec Veo, la vidéo. CapCut assemble le tout. ChatGPT (recommandé pour les images) et Claude sont des compléments : l'atelier te guide avec ChatGPT, mais tu pourrais t'en passer.",
    },
  ],
};
