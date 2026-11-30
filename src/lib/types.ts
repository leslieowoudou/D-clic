/** Modèle de contenu : un parcours est de la donnée, pas du code. */

export type ToolId = "chatgpt" | "gemini" | "claude" | "capcut";

export type Tool = {
  id: ToolId;
  name: string;
  url: string;
  /** Repères de prix/accès : changent souvent, toujours accompagnés d'une date de vérification. */
  accessNote?: string;
  /** ISO date de dernière vérification, ou null si jamais vérifié. */
  verifiedAt: string | null;
};

export type Access = "free" | "premium";
export type Plan = "free" | "premium";

export type Field = {
  id: string;
  label: string;
  type: "text" | "area" | "select" | "chips";
  options?: string[];
  default?: string;
  placeholder?: string;
  help?: string;
  required?: boolean;
};

/** Règles de validation déclaratives (aucune fonction dans le contenu). */
export type Rule =
  | { type: "minWords"; min: number; max?: number; label: string; tip: string }
  | { type: "minChars"; min: number; label: string; tip: string }
  | { type: "minLines"; min: number; label: string; tip: string }
  | { type: "matchCount"; pattern: string; min: number; label: string; tip: string }
  | { type: "firstLineMaxWords"; max: number; label: string; tip: string }
  | { type: "mentionsField"; field: string; label: string; tip: string };

export type Media = { kind: "image" | "video"; src: string; alt: string; caption?: string };

/** Illustration affichée en tête d'une étape de lecture (schémas et maquettes d'écran stylisées). */
export type Visual = {
  kind: "journey" | "screen" | "signup" | "chat" | "video" | "timeline" | "plans" | "tourChat" | "tourEdit";
  /** Couleur d'accent de la maquette (ex. "#10a37f"). */
  tint?: string;
  /** Adresse affichée dans la barre de la fenêtre (ex. "chatgpt.com"). */
  url?: string;
  /** Libellés de la maquette de découverte « tourChat » : [nouvelle discussion, historique, zone de message, bouton d'ajout]. */
  labels?: string[];
};
export type Card = { emoji: string; title: string; text: string; badge?: string };
/** Maquette d'un écran, affichée à côté d'une étape pour montrer à quoi elle ressemble. */
export type Shot = {
  kind: "landing" | "chooser" | "code" | "profile" | "home" | "googleForm" | "projects";
  /** Nom du service affiché dans la maquette. */
  name: string;
  tint?: string;
  url?: string;
  /** Élément à mettre en évidence (ex. "signup", "email", "google", "new"). */
  hl?: string;
  /** Titre de la fenêtre (par défaut « Créer un compte »). */
  title?: string;
  /** Pour « chooser » : boutons de connexion proposés. */
  options?: string[];
  /** Remplace la maquette par une vraie capture, placée dans /public (ex. "/guides/chatgpt-1.png"). */
  image?: string;
  alt?: string;
};

export type ProcStep = {
  shot?: Shot; emoji?: string; title: string; text?: string; /** Bouton « Ouvrir » affiché sous l'étape. */ link?: { label: string; url: string } };

export type Step =
  | {
      type: "read";
      id: string;
      title: string;
      body: string;
      visual?: Visual;
      /** Grille de cartes illustrées. */
      cards?: Card[];
      /** Étapes numérotées. */
      steps?: ProcStep[];
      media?: Media[];
    }
  | { type: "quiz"; id: string; title: string; question: string; options: string[]; answer: number; explanation: string }
  | {
      type: "prompt";
      id: string;
      title: string;
      intro?: string;
      fields: Field[];
      /** Placeholders : {{champ}} ou {{champ|valeur par défaut}} */
      template: string;
      tools: ToolId[];
    }
  | {
      type: "paste";
      id: string;
      title: string;
      /** Champ du projet où le texte collé est enregistré. */
      field: string;
      intro?: string;
      placeholder: string;
      example: string;
      rules: Rule[];
      /** Nombre minimal de règles à satisfaire pour continuer. */
      minPassed: number;
    }
  | { type: "checklist"; id: string; title: string; body?: string; items: string[]; tools?: ToolId[] };

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  /** Image de couverture (dans /public). */
  cover?: string;
  /** Regroupement affiché dans la liste des leçons (ex. « Prérequis »). */
  section?: string;
  /** Préfixe de l'étiquette (« Leçon » par défaut). Numéroté uniquement s'il y a plusieurs leçons avec ce préfixe. */
  tag?: string;
  /** Une leçon facultative ne bloque pas la suivante et ne compte pas pour le certificat. */
  optional?: boolean;
  minutes: number;
  access: Access;
  steps: Step[];
};

export type Track = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  emoji: string;
  cover?: string;
  /** Version de l'application où ce parcours apparaît. */
  release: string;
  status: "available" | "soon";
  lessons: Lesson[];
};

export type Badge = {
  id: string;
  title: string;
  description: string;
  emoji: string;
};
