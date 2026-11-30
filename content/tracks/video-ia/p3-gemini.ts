import type { Lesson, Shot } from "@/lib/types";

const sh = (kind: Shot["kind"], extra: Partial<Shot> = {}): Shot => ({ kind, name: "Gemini", tint: "#4285f4", url: "gemini.google.com", ...extra });

export const lesson: Lesson = {
  id: "video-ia/pre-gemini",
  slug: "compte-gemini",
  section: "Prérequis : tes outils",
  tag: "Prérequis",
  title: "Créer son compte Gemini",
  summary: "Compte Google, accès à Veo, formules et offres étudiantes.",
  cover: "/media/sac.webp",
  minutes: 12,
  access: "free",
  steps: [
    {
      type: "read",
      id: "role",
      title: "À quoi ça sert",
      visual: { kind: "video", tint: "#4285f4", url: "gemini.google.com" },
      body: "**Gemini** est l'assistant de Google, et ton outil **indispensable** : c'est lui qui contient **Veo**, le générateur de vidéo. Il sait aussi écrire et générer des images, mais c'est Veo qui le rend irremplaçable ici.",
      cards: [
        { emoji: "🎬", title: "Animer avec Veo", badge: "Étape clé", text: "Une image + la description du mouvement = un clip (leçon 4)." },
        { emoji: "🖼️", title: "Images en alternative", text: "Tu peux aussi y générer tes images (leçon 3), si tu préfères à ChatGPT." },
      ],
    },
    {
      type: "read",
      id: "creation",
      title: "Créer ton compte",
      body: "Gemini fonctionne avec un **compte Google**. Tu as déjà Gmail, YouTube ou un téléphone Android ? Tu as déjà un compte : passe à l'étape 2. Si tu es mineur, demande l'aide d'un adulte : certaines fonctions peuvent être limitées selon ton âge et ton pays.",
      steps: [
        { emoji: "🆔", title: "Crée un compte Google si besoin", text: "Prénom, nom, date de naissance, adresse Gmail, mot de passe. Google peut demander un numéro de téléphone.", link: { label: "Créer un compte Google", url: "https://accounts.google.com/signup" } , shot: sh("googleForm", { name: "Compte Google", url: "accounts.google.com", hl: "gmail" }) },
        { emoji: "🌐", title: "Ouvre le site officiel", text: "Ou installe l'appli Gemini (Android, iOS).", link: { label: "Ouvrir gemini.google.com", url: "https://gemini.google.com/" } , shot: sh("landing") },
        { emoji: "🔑", title: "Connecte-toi", text: "Avec ton compte Google, puis accepte les conditions d'utilisation." , shot: sh("chooser", { title: "Se connecter", options: ["Google"], hl: "google" }) },
        { emoji: "✅", title: "Tu arrives sur la page de discussion", text: "Ton compte est prêt. Passons à la découverte de l'interface." , shot: sh("home", { hl: "input" }) },
      ],
    },
    {
      type: "read",
      id: "interface",
      title: "Découvrir l'interface",
      visual: { kind: "tourChat", tint: "#4285f4", url: "gemini.google.com", labels: ["Nouveau chat", "Discussions récentes", "Demander à Gemini", "+"] },
      body: "L'écran ressemble beaucoup à celui de ChatGPT : les numéros 1 à 3 de la maquette (nouveau chat, discussions récentes, zone de message) fonctionnent **exactement pareil**. Voici ce qui est propre à Gemini :",
      steps: [
        { emoji: "⌨️", title: "La zone s'appelle « Demander à Gemini »", text: "Écris ta consigne, puis Entrée pour envoyer." },
        { emoji: "🧰", title: "Le bouton « + » et les outils", text: "Joindre une image ou un fichier, et choisir un outil de création (images, vidéos). C'est ici que tu trouveras Veo, à la leçon 4." },
        { emoji: "🧱", title: "Des discussions séparées", text: "Tes conversations ChatGPT n'apparaissent pas ici, et inversement : chaque outil garde ses propres discussions." },
      ],
    },
    {
      type: "read",
      id: "veo",
      title: "Veo : accès et formules",
      body: `Veo n'est pas toujours disponible gratuitement : cela dépend de ton **pays**, de ta **formule** et de la **période**. Repères de fin novembre 2026, **à vérifier dans Gemini avant de t'abonner**.

**Où le trouver ?** Dans la zone de saisie ou le menu des outils, cherche **« Vidéos »** ou **« Créer une vidéo »**. Grisé ou absent : ta formule, ton pays ou ton âge ne le permet pas.

**Notre conseil :** fais les leçons 1 à 3 gratuitement, et ne t'abonne que **juste avant la leçon 4**, pour un mois.`,
      cards: [
        { emoji: "🆓", title: "Gratuit", text: "Selon les périodes, quelques essais (on a vu « jusqu'à 2 vidéos »), parfois rien." },
        { emoji: "🎫", title: "Google AI Pro", badge: "≈ 20 $/mois", text: "Accès plus large à Veo. Une formule d'entrée moins chère existe dans certains pays (parfois autour de 5 €)." },
        { emoji: "🎓", title: "Offre étudiante", text: "Un an gratuit proposé à des étudiants éligibles. Cherche « Gemini étudiants » pour l'offre en cours." },
        { emoji: "💼", title: "Ultra", badge: "≈ 200 $/mois", text: "Usage professionnel. Inutile ici." },
      ],
    },
    {
      type: "checklist",
      id: "verifier",
      title: "Vérifie que ça marche",
      body: "Dans Gemini, fais ces vérifications :",
      items: [
        "Mon compte Google est prêt et je suis connecté(e) à Gemini",
        "J'ai envoyé un premier message, par exemple « Bonjour, présente-toi en deux phrases »",
        "J'ai repéré l'option de génération de vidéo, ou je sais qu'elle demande une formule payante",
        "J'ai décidé comment je fais : gratuit pour l'instant, offre d'essai ou étudiante, ou abonnement d'un mois avant la leçon 4",
      ],
      tools: ["gemini"],
    },
  ],
};
