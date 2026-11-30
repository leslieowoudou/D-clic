import type { Lesson } from "@/lib/types";

export const lesson: Lesson = {
  id: "video-ia/conclusion",
  slug: "conclusion",
  section: "Conclusion",
  tag: "Conclusion",
  title: "Bravo, tu l'as fait !",
  summary: "On fait le point, et on fête ça.",
  cover: "/media/roi.webp",
  minutes: 5,
  access: "free",
  steps: [
    {
      type: "read",
      id: "felicitations",
      title: "Félicitations !",
      visual: { kind: "journey" },
      body: `## 🎉 Bravo !

Tu es parti(e) d'une simple idée, et tu as maintenant **une vraie vidéo, créée de A à Z avec l'IA** : un script, des scènes, des images, des clips animés, un montage.

Ce n'est pas rien. La plupart des gens pensent que c'est réservé aux professionnels. Toi, tu viens de prouver le contraire.

Mais le plus important n'est pas la vidéo : c'est ce que tu as appris en chemin. Tu sais maintenant **parler à une IA avec précision**, et c'est une compétence qui te servira dans bien d'autres domaines.`,
    },
    {
      type: "checklist",
      id: "bilan",
      title: "Ce que tu sais faire",
      body: "Coche ce dont tu te sens capable, pour mesurer le chemin parcouru :",
      items: [
        "Écrire un prompt précis pour obtenir un bon script",
        "Découper une histoire en scènes et décrire mes personnages",
        "Générer des images cohérentes avec ChatGPT ou Gemini",
        "Animer une image avec Veo dans Gemini",
        "Monter et exporter ma vidéo avec CapCut",
      ],
    },
    {
      type: "read",
      id: "suite",
      title: "Et maintenant ?",
      body: `**Partage ta vidéo !** Un conseil : indique clairement qu'elle a été **créée avec l'IA**. C'est honnête, et c'est de plus en plus attendu par les plateformes et par le public.

**Récupère ton certificat** : il t'attend sur la page du parcours, une fois cette leçon terminée. Tu peux l'imprimer ou l'enregistrer en PDF.

**La suite de Déclic :** de nouveaux parcours arrivent, par exemple sur l'**hygiène numérique** (mots de passe, arnaques, vie privée) et sur la manière de **repérer les contenus générés par l'IA**.

**En réflexion :** une option pour tout faire **directement dans Déclic**, sans quitter l'application pour copier et coller entre les outils. Elle serait probablement proposée avec un **abonnement payant**. Rien n'est décidé : si l'idée te tente, ton avis compte.

Merci d'avoir suivi cet atelier jusqu'au bout. À très vite !`,
    },
  ],
};
