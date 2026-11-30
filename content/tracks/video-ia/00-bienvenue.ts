import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "video-ia/00-bienvenue",
  slug: "bienvenue",
  section: "Introduction",
  tag: "Introduction",
  title: "Bienvenue dans l'atelier",
  summary: "Ce que tu vas apprendre, et comment ça se passe.",
  cover: "/media/sirene.webp",
  minutes: 5,
  access: "free",
  steps: [
    {
      type: "read",
      id: "bienvenue",
      title: "Bienvenue",
      visual: { kind: "journey" },
      body: `Dans quelques heures, tu auras créé **ta propre vidéo avec l'IA**, sans dessiner, sans filmer, sans coder.

Tu avances pas à pas : une leçon courte, puis tu pratiques tout de suite.`,
    },
    {
      type: "read",
      id: "objectifs",
      title: "Ce que tu sauras faire",
      body: "**À la fin de ce chapitre, tu seras capable de :**",
      cards: [
        { emoji: "✍️", title: "Écrire un bon prompt", text: "Obtenir un script clair avec une IA." },
        { emoji: "🎞️", title: "Découper en scènes", text: "Garder des personnages identiques d'une image à l'autre." },
        { emoji: "🖼️", title: "Générer des images", text: "Une image par scène, avec ChatGPT ou Gemini." },
        { emoji: "🎬", title: "Animer avec Veo", text: "Transformer chaque image en clip vidéo." },
        { emoji: "✂️", title: "Monter dans CapCut", text: "Assembler le tout en une vidéo prête à partager." },
      ],
    },
    {
      type: "read",
      id: "fonctionnement",
      title: "Comment ça marche",
      visual: { kind: "screen" },
      body: "Chaque leçon est courte (5 à 15 minutes). Voici l'écran que tu vas utiliser :",
      steps: [
        { emoji: "📖", title: "La leçon", text: "L'explication et les exemples, à gauche." },
        { emoji: "🛠️", title: "La pratique", text: "À droite : tu remplis des champs, réponds à un quiz ou colles un résultat." },
        { emoji: "🧪", title: "La console", text: "Des vérifications automatiques qui t'indiquent ce qui manque. Tu peux la masquer." },
        { emoji: "💡", title: "La solution", text: "Seulement pour les exercices avec une réponse attendue. Essaie d'abord seul." },
      ],
    },
    {
      type: "read",
      id: "plan",
      title: "Le plan",
      body: `Compte **2 à 3 heures** au total, à ton rythme. Ta progression est sauvegardée, et tu gagnes des points, des badges et un **certificat**.

**Il te faut :** un téléphone ou un ordinateur connecté, une adresse e-mail et de la curiosité. Si tu es mineur, demande l'aide d'un adulte pour créer tes comptes.`,
      cards: [
        { emoji: "👋", title: "Introduction", text: "Tu y es." },
        { emoji: "🧰", title: "Prérequis : tes outils", text: "Créer tes comptes ChatGPT, Gemini, CapCut, et choisir tes formules." },
        { emoji: "🎬", title: "L'atelier", text: "Cinq leçons, du script au montage." },
        { emoji: "🏆", title: "Conclusion", text: "On fait le point, et on fête ça." },
      ],
    },
  ],
};
