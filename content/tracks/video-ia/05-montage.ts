import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "video-ia/05-montage",
  section: "L'atelier",
  slug: "montage-capcut",
  title: "Montage avec CapCut",
  summary: "Assembler les clips en vidéo finale.",
  cover: "/media/aub.webp",
  minutes: 15,
  access: "free",
  steps: [
    {
      type: "read",
      id: "resultat",
      title: "Le résultat",
      body: "Voici ce que tu vas obtenir : plusieurs clips assemblés en une seule vidéo, avec une voix ou une musique et des sous-titres.",
      media: [{ kind: "video", src: "/media/film_final.mp4", alt: "Film final monté dans CapCut", caption: "Une histoire assemblée dans CapCut." }],
    },
    {
      type: "checklist",
      id: "montage",
      title: "Le montage",
      body: "Dans CapCut, suis ces étapes dans l'ordre :",
      items: [
        "Importer tous les clips",
        "Les placer dans l'ordre des scènes",
        "Couper les débuts et fins inutiles",
        "Ajouter une voix ou une musique",
        "Ajouter des sous-titres",
        "Exporter en format vertical",
      ],
      tools: ["capcut"],
    },
    {
      type: "quiz",
      id: "quiz-final",
      title: "Quiz final",
      question: "Dans quel ordre fabrique-t-on une vidéo IA ?",
      options: [
        "Montage, script, images, vidéos",
        "Script, scènes, images, vidéos, montage",
        "Images, montage, script, scènes",
      ],
      answer: 1,
      explanation: "Chaque étape nourrit la suivante : c'est le fil de tout l'atelier.",
    },
  ],
};
