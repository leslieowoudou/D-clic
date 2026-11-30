import type { Lesson, Shot } from "@/lib/types";

const sh = (kind: Shot["kind"], extra: Partial<Shot> = {}): Shot => ({ kind, name: "Claude", tint: "#d97757", url: "claude.ai", ...extra });

export const lesson: Lesson = {
  id: "video-ia/pre-claude",
  slug: "compte-claude",
  section: "Prérequis : tes outils",
  tag: "Prérequis",
  optional: true,
  title: "Créer son compte Claude (facultatif)",
  summary: "Une alternative pour écrire ton script et ton découpage.",
  cover: "/media/panique.webp",
  minutes: 6,
  access: "free",
  steps: [
    {
      type: "read",
      id: "role",
      title: "À quoi ça sert",
      visual: { kind: "chat", tint: "#d97757", url: "claude.ai" },
      body: `**Claude** est l'assistant d'Anthropic, apprécié pour la qualité de son écriture. Il ne génère **ni images ni vidéos** : cette leçon est donc **facultative**.

⚠️ À ce jour, Claude est réservé aux **adultes (18 ans et plus)**. Si tu es mineur, passe à la leçon suivante : ChatGPT ou Gemini font très bien le même travail.`,
      cards: [
        { emoji: "✍️", title: "Le script", text: "Leçon 1" },
        { emoji: "🎞️", title: "Le découpage en scènes", text: "Leçon 2" },
      ],
    },
    {
      type: "read",
      id: "creation",
      title: "Créer ton compte",
      body: "Chaque étape est illustrée à droite : l'élément à cliquer est entouré en orange. L'interface évolue : cherche l'équivalent si un bouton a changé de nom.",
      steps: [
        { emoji: "🌐", title: "Ouvre le site officiel", text: "Ou installe l'appli Claude (App Store, Google Play).", link: { label: "Ouvrir claude.ai", url: "https://claude.ai/" } , shot: sh("landing") },
        { emoji: "👆", title: "Clique sur « S'inscrire »", text: "Avec ton e-mail ou ton compte Google. Ce compte reste propre à Claude." , shot: sh("landing", { hl: "signup" }) },
        { emoji: "📧", title: "Confirme ton e-mail", text: "Clique sur le lien reçu, ou saisis le code." , shot: sh("code", { hl: "code" }) },
        { emoji: "🎂", title: "Indique ton prénom", text: "Puis accepte les conditions." , shot: sh("profile", { hl: "name" }) },
        { emoji: "✅", title: "Tu arrives sur la page de discussion", text: "Ton compte est prêt." , shot: sh("home", { hl: "input" }) },
      ],
    },
    {
      type: "read",
      id: "interface",
      title: "Découvrir l'interface",
      visual: { kind: "tourChat", tint: "#d97757", url: "claude.ai", labels: ["Nouveau chat", "Récents", "Écris à Claude", "+"] },
      body: "Même principe que ChatGPT et Gemini : nouvelle discussion (1), liste de tes discussions (2), zone de message (3). Ce qui est propre à Claude :",
      steps: [
        { emoji: "📎", title: "Le bouton d'ajout", text: "Joindre un document ou une image pour que Claude puisse les lire et s'en servir." },
        { emoji: "🧱", title: "Des discussions séparées", text: "Tes conversations des autres outils n'apparaissent pas ici." },
      ],
    },
    {
      type: "read",
      id: "formules",
      title: "Les formules",
      body: "Relevé fin novembre 2026, **à vérifier**. **Le gratuit suffit** pour écrire un script.",
      cards: [
        { emoji: "🆓", title: "Gratuit", text: "Messages limités, remis à zéro au bout de quelques heures." },
        { emoji: "⭐", title: "Pro", badge: "≈ 20 $/mois", text: "Beaucoup plus de messages." },
        { emoji: "💼", title: "Max", badge: "dès ≈ 100 $/mois", text: "Usage très intensif. Inutile ici." },
      ],
    },
    {
      type: "checklist",
      id: "verifier",
      title: "Vérifie que ça marche",
      items: [
        "Mon compte est créé et je suis connecté(e)",
        "J'ai envoyé un premier message, par exemple « Bonjour, présente-toi en deux phrases »",
        "Je sais ouvrir une nouvelle discussion et retrouver mes anciennes conversations",
      ],
      tools: ["claude"],
    },
  ],
};
