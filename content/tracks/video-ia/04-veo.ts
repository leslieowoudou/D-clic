import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "video-ia/04-veo",
  section: "L'atelier",
  slug: "animer-avec-veo",
  title: "Animer avec Veo",
  summary: "Transformer chaque image en clip vidéo.",
  cover: "/media/banane.webp",
  minutes: 12,
  access: "free",
  steps: [
    {
      type: "read",
      id: "acces",
      title: "Accès à Veo",
      body: `**Veo** s'utilise dans **Gemini** : tu y ajoutes l'image de ta scène et tu décris le mouvement que tu veux voir.

Les conditions d'accès changent souvent : vidéos gratuites en nombre limité (par exemple jusqu'à 2), offres étudiantes, formules à petit budget (autour de 4,99 € selon les périodes). **Vérifie toujours les conditions actuelles dans Gemini avant de t'abonner.**

Une fois le clip généré, télécharge-le : tu en auras besoin pour le montage.`,
      media: [{ kind: "video", src: "/media/clip_sirene.mp4", alt: "Clip réalisé avec Veo à partir d'une image", caption: "Un clip réalisé avec Veo : à partir de l'image de la scène, dix secondes de vidéo." }],
    },
    {
      type: "prompt",
      id: "prompt-mouvement",
      title: "Le prompt de mouvement",
      intro: "Décris uniquement ce qui bouge. L'apparence est déjà dans l'image.",
      fields: [
        { id: "cam", help: "Comment la « caméra » bouge : fixe (elle ne bouge pas), zoom avant (elle s'approche), travelling (elle se déplace sur le côté), caméra à l'épaule (léger tremblé, effet reportage).", label: "Mouvement de caméra", type: "chips", options: ["Fixe", "Zoom avant", "Travelling", "Caméra à l'épaule"], default: "Zoom avant" },
        { id: "act", help: "Décris uniquement ce qui bouge : le personnage lève la main, le rideau s'ouvre… L'apparence est déjà dans l'image.", label: "Action principale", type: "area", placeholder: "Noé respire profondément puis écarte le rideau.", required: true },
        { id: "amb", help: "Facultatif : lumière, émotion, météo. Par exemple « lumière chaude, tension douce ».", label: "Ambiance", type: "text", placeholder: "lumière chaude de théâtre, tension douce" },
      ],
      template: `Anime cette image en un clip vidéo de quelques secondes.
Mouvement de caméra : {{cam|Zoom avant}}.
Action : {{act|…}}.
Ambiance : {{amb|naturelle}}.
Les personnages gardent exactement la même apparence. Aucun texte à l'écran.`,
      tools: ["gemini"],
    },
    {
      type: "checklist",
      id: "pratique",
      title: "Pratique",
      body: "Dans Gemini, ajoute l'image de la scène, colle le prompt et lance la génération.",
      items: [
        "J'ai ajouté l'image de la scène dans Gemini",
        "J'ai collé le prompt de mouvement",
        "Le mouvement correspond à ce que je voulais",
        "J'ai téléchargé le clip",
      ],
      tools: ["gemini"],
    },
  ],
};
