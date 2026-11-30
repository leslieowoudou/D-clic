import type { Track } from "@/lib/types";
import { videoIa } from "./video-ia/track";

/**
 * Registre des parcours. Pour en ajouter un : créer son dossier, l'importer ici.
 * Les parcours "soon" s'affichent comme à venir, sans leçons.
 */
const soon = (id: string, title: string, summary: string, emoji: string, release: string): Track => ({
  id, slug: id, title, summary, emoji, release, status: "soon", lessons: [],
});

export const tracks: Track[] = [
  videoIa,
  soon("hygiene-numerique", "Hygiène numérique", "Mots de passe, arnaques, vie privée : les bons réflexes.", "🛡️", "v2"),
  soon("detecter-ia", "Repérer les contenus IA", "Images, voix, textes : apprendre à douter intelligemment.", "🔍", "v3"),
];

export const getTrack = (slug: string) => tracks.find((t) => t.slug === slug);
export const getLesson = (track: Track, slug: string) => track.lessons.find((l) => l.slug === slug);
