import type { Lesson } from "@/lib/types";

const EXEMPLE_SCRIPT = `[Narration] : Ce soir-là, Noé le hérisson n'arrivait pas à respirer normalement.
NOÉ : Dans une heure, je monte sur scène devant tout le village.
LUCIE : Tu as répété cent fois. Tu connais ton numéro par cœur.
NOÉ : Et si tout le monde éclate de rire ?
LUCIE : Alors tu auras fait rire tout le village. C'est déjà un succès.
[Narration] : Noé inspira, hérissa ses piquants, et poussa le rideau.
NOÉ : Bonsoir ! Je m'appelle Noé... et je suis très, très stressé.
[Narration] : Le village éclata de rire. Noé aussi.`;

export const lesson: Lesson = {
  id: "video-ia/01-script",
  section: "L'atelier",
  slug: "ecrire-le-script",
  title: "Écrire le script",
  summary: "Du prompt au script prêt à tourner.",
  cover: "/media/fraise.webp",
  minutes: 10,
  access: "free",
  steps: [
    {
      type: "read",
      id: "comprendre",
      title: "Comprendre",
      body: `Un **prompt**, c'est la consigne que tu donnes à l'IA. Plus elle est précise, meilleur est le résultat.

Quatre ingrédients suffisent :

- **Le personnage** : qui est le héros ?
- **L'idée** : quel est son problème ou son défi ?
- **Le ton** : drôle, émouvant, mystérieux…
- **Le format** : durée, langue, structure.

Tu vas construire ton prompt dans la zone de pratique, puis le copier dans l'assistant IA de ton choix (ChatGPT, Gemini ou Claude).`,
      media: [{ kind: "image", src: "/media/fraise.webp", alt: "La pilote fraise réfléchit" }, { kind: "image", src: "/media/panique.webp", alt: "La pilote fraise panique dans le cockpit" }, { kind: "image", src: "/media/duo.webp", alt: "Le capitaine fraise rejoint le pilote aubergine" }],
    },
    {
      type: "quiz",
      id: "quiz-prompt",
      title: "Quiz",
      question: "Quel prompt donnera le meilleur script ?",
      options: [
        "« Écris un script de vidéo. »",
        "« Script de 30 s, en français, sur un hérisson timide stressé avant son premier spectacle. Ton drôle, accroche forte, dialogues courts, chute positive. »",
        "« Fais-moi un truc cool pour les réseaux. »",
      ],
      answer: 1,
      explanation:
        "Le deuxième prompt donne un personnage, une situation, un ton et un format. L'IA n'a plus à deviner.",
    },
    {
      type: "prompt",
      id: "prompt-script",
      title: "Ton prompt",
      intro: "Remplis les champs : ton prompt se construit tout seul. Ces informations seront réutilisées dans les leçons suivantes.",
      fields: [
        { id: "idee", help: "Résume ton histoire en une ou deux phrases : qui fait quoi, et quel est le problème ou le défi.", label: "Ton idée", type: "area", placeholder: "Un hérisson timide doit monter sur scène…", required: true },
        { id: "perso", help: "Le nom de ton héros ou de ton héroïne. Il sera réutilisé dans toutes les leçons suivantes.", label: "Personnage principal", type: "text", placeholder: "Noé", required: true },
        { id: "trait", help: "Un ou deux mots de caractère (timide, curieux, têtu…). Cela aide l'IA à écrire des dialogues cohérents.", label: "Son trait de caractère", type: "text", placeholder: "timide mais courageux" },
        { id: "ton", help: "L'ambiance du script : l'IA adapte le vocabulaire et le rythme (drôle, émouvant…).", label: "Ton", type: "chips", options: ["Drôle", "Émouvant", "Mystérieux", "Épique"], default: "Drôle" },
        { id: "duree", help: "La longueur de ta vidéo. 30 secondes, c'est environ 75 mots : pour un premier essai, mieux vaut court.", label: "Durée (secondes)", type: "select", options: ["15", "30", "45", "60"], default: "30" },
      ],
      template: `Tu es scénariste de vidéos courtes pour les réseaux sociaux.
Écris le script d'une vidéo de {{duree|30}} secondes, en français.

Idée : {{idee|…}}
Personnage principal : {{perso|…}} ({{trait|à toi de choisir}})
Ton : {{ton|Drôle}}

Contraintes :
- Une accroche forte dès la première phrase.
- Dialogues courts, une ligne par réplique, au format « NOM : texte ».
- La narration est notée « [Narration] : texte ».
- Une chute positive à la fin.
Réponds uniquement avec le script.`,
      tools: ["chatgpt", "gemini", "claude"],
    },
    {
      type: "paste",
      id: "coller-script",
      title: "Le script",
      field: "script",
      intro: "Colle ici le script généré par l'IA. Des vérifications simples te disent s'il est solide.",
      placeholder: "Colle ici le script généré par l'IA…",
      example: EXEMPLE_SCRIPT,
      minPassed: 3,
      rules: [
        { type: "minWords", min: 40, max: 220, label: "Longueur adaptée à une vidéo courte", tip: "Vise entre 40 et 220 mots." },
        { type: "firstLineMaxWords", max: 14, label: "Accroche courte", tip: "Ta première phrase devrait faire 14 mots ou moins." },
        { type: "mentionsField", field: "perso", label: "Ton personnage apparaît", tip: "Son nom est absent du script." },
        { type: "minLines", min: 4, label: "Au moins 4 lignes", tip: "Demande un script ligne par ligne." },
      ],
    },
    {
      type: "checklist",
      id: "ameliorer",
      title: "Améliorer",
      body: "Le premier jet est rarement le bon. Dans la même conversation, demande par exemple : « Réécris les 3 premières secondes avec une accroche plus surprenante. »",
      items: [
        "J'ai essayé au moins une relance",
        "J'ai comparé avec la première version",
        "Je garde la version que je préfère",
      ],
    },
  ],
};
