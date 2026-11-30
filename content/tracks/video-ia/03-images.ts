import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "video-ia/03-images",
  section: "L'atelier",
  slug: "generer-les-images",
  title: "Générer les images",
  summary: "Une image par scène, avec des personnages cohérents.",
  cover: "/media/sirene.webp",
  minutes: 12,
  access: "free",
  steps: [
    {
      type: "read",
      id: "comprendre",
      title: "Comprendre",
      body: `Chaque scène a besoin d'**une image de départ**. Tu peux les générer dans **ChatGPT** ou dans **Gemini**. On recommande ChatGPT : le rendu est généralement plus clair et plus fiable, mais Gemini fonctionne aussi très bien (et c'est là que tu animeras tes images à la leçon suivante).

Astuces :

- Utilise le **format vertical 9:16**, idéal pour les réseaux.
- Colle toujours les **fiches personnages** : sans elles, l'IA réinvente le héros à chaque image.
- Reste dans le **même style visuel** pour toutes les scènes.`,
      media: [{ kind: "image", src: "/media/banane.webp", alt: "Maman banane protège son petit ananas" }, { kind: "image", src: "/media/sacav.webp", alt: "Le bébé ananas dans un sac, en plein vol" }, { kind: "image", src: "/media/cabine.webp", alt: "Le capitaine aubergine s'adresse aux passagers" }],
    },
    {
      type: "quiz",
      id: "quiz-fiche",
      title: "Quiz",
      question: "Pourquoi recoller la fiche personnage à chaque nouvelle image ?",
      options: [
        "Pour allonger le prompt",
        "Pour que le personnage garde la même apparence d'une scène à l'autre",
        "Parce que l'IA oublie le style visuel",
      ],
      answer: 1,
      explanation: "Sans la fiche, l'IA réinvente le personnage à chaque génération : il changerait de tête d'une scène à l'autre.",
    },
    {
      type: "prompt",
      id: "prompt-image",
      title: "Ton prompt",
      fields: [
        { id: "style", help: "L'aspect visuel de toutes tes images (dessin 3D, aquarelle, pixel art…). Garde le même style pour toute la vidéo.", label: "Style visuel", type: "chips", options: ["Cartoon 3D", "Aquarelle", "Pixel art", "Réaliste"], default: "Cartoon 3D" },
        { id: "sn", help: "Les images se génèrent une par une. Choisis le numéro de la scène (dans ton découpage de la leçon 2) dont tu veux l'image.", label: "Numéro de la scène", type: "select", options: ["1", "2", "3", "4", "5", "6"], default: "1" },
      ],
      template: `Génère une image verticale (format 9:16), style {{style|Cartoon 3D}}.
Garde exactement la même apparence pour chaque personnage décrit dans les fiches.

Scènes et fiches :
{{scenes|(colle ici ton découpage de la leçon 2)}}

Génère l'image de la scène {{sn|1}} uniquement. Aucun texte dans l'image.`,
      tools: ["chatgpt", "gemini"],
    },
    {
      type: "checklist",
      id: "pratique",
      title: "Pratique",
      body: "Dans ChatGPT (recommandé) ou dans Gemini, colle ton prompt et génère l'image de la scène choisie. Change ensuite le numéro de scène et recommence.",
      items: [
        "J'ai généré l'image de la scène 1",
        "Le personnage est reconnaissable",
        "J'ai généré les autres scènes avec la même formulation",
        "J'ai enregistré mes images sur mon appareil",
      ],
      tools: ["chatgpt", "gemini"],
    },
  ],
};
