import type { Metadata } from "next";
import { Project } from "@/components/Project";

export const metadata: Metadata = { title: "Mon projet" };

export default function Page() {
  return <Project />;
}
