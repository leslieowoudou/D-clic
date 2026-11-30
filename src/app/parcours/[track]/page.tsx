import { notFound } from "next/navigation";
import { getTrack, tracks } from "@content/tracks";
import { TrackView } from "@/components/TrackView";

export const generateStaticParams = () => tracks.filter((t) => t.status === "available").map((t) => ({ track: t.slug }));

export default async function Page({ params }: { params: Promise<{ track: string }> }) {
  const track = getTrack((await params).track);
  if (!track || track.status !== "available") notFound();
  return <TrackView track={track} />;
}
