import Link from "next/link";
import { Icon } from "./Icon";

export function Side({ active }: { active: "cours" | "projet" }) {
  return (
    <aside className="side">
      <Link href="/parcours" className={`si${active === "cours" ? " on" : ""}`}><Icon n="cap" />Cours</Link>
      <Link href="/projet" className={`si${active === "projet" ? " on" : ""}`}><Icon n="doc" />Mon projet</Link>
    </aside>
  );
}
