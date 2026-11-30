import type { Metadata } from "next";
import { tracks } from "@content/tracks";
import { Dashboard } from "@/components/Dashboard";

export const metadata: Metadata = { title: "Parcours" };

export default function Page() {
  return <Dashboard tracks={tracks} />;
}
