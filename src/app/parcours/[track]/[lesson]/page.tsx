import { notFound } from "next/navigation";
import { getLesson, getTrack, tracks } from "@content/tracks";
import tools from "@content/tools.json";
import type { Tool } from "@/lib/types";
import { LessonPlayer } from "@/components/LessonPlayer";

export const generateStaticParams = () =>
  tracks.flatMap((t) => t.lessons.map((l) => ({ track: t.slug, lesson: l.slug })));

export default async function Page({ params }: { params: Promise<{ track: string; lesson: string }> }) {
  const p = await params;
  const track = getTrack(p.track);
  const lesson = track && getLesson(track, p.lesson);
  if (!track || !lesson) notFound();
  return <LessonPlayer track={track} lesson={lesson} tools={tools as Tool[]} />;
}
