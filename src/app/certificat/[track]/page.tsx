import { notFound } from "next/navigation";
import { getTrack, tracks } from "@content/tracks";
import { Certificate } from "@/components/Certificate";

export const generateStaticParams = () => tracks.filter((t) => t.status === "available").map((t) => ({ track: t.slug }));

export default async function Page({ params }: { params: Promise<{ track: string }> }) {
  const track = getTrack((await params).track);
  if (!track || track.status !== "available") notFound();
  return <Certificate track={track} />;
}
