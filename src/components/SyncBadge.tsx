"use client";

import { useStore } from "@/lib/store";

/** Prévient quand la sauvegarde en ligne n'a pas abouti (on réessaie automatiquement). */
export function SyncBadge() {
  const { syncStatus, accountKind } = useStore();
  if (accountKind !== "cloud" || syncStatus !== "error") return null;
  return <span className="sync" role="status" title="Ta progression reste enregistrée sur cet appareil. Nouvelle tentative automatique.">⚠️ Sauvegarde en attente…</span>;
}
