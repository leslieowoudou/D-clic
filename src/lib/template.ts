/** Remplace {{champ}} ou {{champ|valeur par défaut}} par les valeurs du projet. */
export function renderTemplate(tpl: string, values: Record<string, string>): string {
  return tpl.replace(/\{\{\s*([\w-]+)\s*(?:\|([^}]*))?\}\}/g, (_, key: string, fallback?: string) => {
    const v = (values[key] ?? "").trim();
    return v || (fallback ?? "…");
  });
}
