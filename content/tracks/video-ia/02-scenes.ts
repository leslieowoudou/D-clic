import type { Lesson } from "@/lib/types";

const EXEMPLE_SCENES = `Scène 1 — Les coulisses : Noé tremble derrière le rideau. Personnages : Noé, Lucie.
Scène 2 — La scène : Noé entre et se présente au public. Personnages : Noé.
Scène 3 — La salle : Le village éclate de rire, Noé aussi. Personnages : Noé, le public.

Fiche personnage — Noé
Apparence : petit hérisson brun, piquants bien rangés, nœud papillon rouge, grands yeux ronds.
Personnalité : timide, sensible, courageux quand il le faut.

Fiche personnage — Lucie
Apparence : lapine blanche, robe jaune, oreilles dressées.
Personnalité : rassurante, pleine d'humour, toujours positive.`;

export const lesson: Lesson = {
  id: "video-ia/02-scenes",
  section: "L'atelier",
  slug: "scenes-et-personnages",
  title: "Scènes et personnages",
  summary: "Découper le script, décrire chaque personnage.",
  cover: "/media/roi.webp",
  minutes: 10,
  access: "free",
  steps: [
    {
      type: "read",
      id: "comprendre",
      title: "Comprendre",
      body: `Une vidéo IA est faite de **clips courts**, de quelques secondes chacun. Il faut donc :

1. **Découper** le script en scènes (un lieu, une action).
2. Écrire une **fiche par personnage** : apparence et personnalité.

Cette fiche sera recollée à chaque image pour que tes personnages restent **reconnaissables** d'une scène à l'autre. C'est la clé d'une vidéo cohérente.`,
      media: [{ kind: "image", src: "/media/sirene.webp", alt: "La sirène cerise serre le bébé ananas dans ses bras" }, { kind: "image", src: "/media/roi.webp", alt: "Le roi cerise découvre le bébé ananas" }, { kind: "image", src: "/media/sac.webp", alt: "La sirène cerise trouve un sac mystérieux" }],
    },
    {
      type: "prompt",
      id: "prompt-scenes",
      title: "Ton prompt",
      intro: "Ton script de la leçon 1 est inséré automatiquement.",
      fields: [{ id: "nb", help: "Une scène, c'est un lieu et une action (par exemple « dans la cuisine, Noé prépare son numéro »). Chaque scène deviendra une image puis un clip. Pour débuter, 3 ou 4 scènes suffisent.", label: "Nombre de scènes maximum", type: "select", options: ["3", "4", "5", "6"], default: "4" }],
      template: `Voici mon script :
{{script|(colle ton script ici : retourne à la leçon 1 pour l'écrire)}}

Découpe-le en {{nb|4}} scènes maximum. Pour chaque scène, écris :
« Scène N — lieu : action en une phrase. Personnages : … »

Puis écris une fiche pour chaque personnage, avec exactement deux rubriques :
- Apparence : détaillée (espèce, couleurs, vêtements, signe distinctif)
- Personnalité : en une phrase

Réponds uniquement avec le découpage et les fiches.`,
      tools: ["chatgpt", "gemini", "claude"],
    },
    {
      type: "paste",
      id: "coller-scenes",
      title: "Le résultat",
      field: "scenes",
      placeholder: "Colle ici le découpage et les fiches…",
      example: EXEMPLE_SCENES,
      minPassed: 3,
      rules: [
        { type: "matchCount", pattern: "sc[eè]ne\\s*\\d", min: 3, label: "Au moins 3 scènes numérotées", tip: "Demande « Scène 1, Scène 2… »." },
        { type: "matchCount", pattern: "apparence", min: 1, label: "Une fiche avec l'apparence", tip: "Demande une rubrique « Apparence » par personnage." },
        { type: "matchCount", pattern: "personnalit", min: 1, label: "La personnalité est décrite", tip: "Demande une rubrique « Personnalité »." },
        { type: "minChars", min: 250, label: "Contenu assez détaillé", tip: "Ton texte est court : demande plus de détails." },
      ],
    },
  ],
};
