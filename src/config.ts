/** Identité du produit : un seul endroit à modifier pour changer le nom ou le ton. */
export const brand = {
  name: "Déclic",
  tagline: "Le numérique, pas à pas, en pratiquant.",
  description:
    "Des leçons courtes et une zone de pratique intégrée pour apprendre le numérique, sans installer quoi que ce soit.",
  themeColor: "#6366f1",
  /** Âge minimal sans accord parental (RGPD France). */
  minAge: 15,
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
