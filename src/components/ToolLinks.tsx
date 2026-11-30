import type { Tool, ToolId } from "@/lib/types";

export function ToolLinks({ ids, tools }: { ids: ToolId[]; tools: Tool[] }) {
  const list = ids.map((id) => tools.find((t) => t.id === id)).filter(Boolean) as Tool[];
  if (!list.length) return null;
  return (
    <>
      <div className="row">
        {list.map((t) => (
          <a key={t.id} href={t.url} target="_blank" rel="noopener noreferrer" className="btn sm">Ouvrir {t.name} ↗</a>
        ))}
      </div>
      {list.filter((t) => t.accessNote).map((t) => (
        <p key={t.id} className="mu">
          <b>{t.name} :</b> {t.accessNote}{" "}
          <i>({t.verifiedAt ? `vérifié le ${new Date(t.verifiedAt).toLocaleDateString("fr-FR")}` : "à vérifier"})</i>
        </p>
      ))}
    </>
  );
}
