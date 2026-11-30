import type { Track } from "@/lib/types";
import { lesson as intro } from "./00-bienvenue";
import { lesson as pOutils } from "./p1-outils";
import { lesson as pChatgpt } from "./p2-chatgpt";
import { lesson as pGemini } from "./p3-gemini";
import { lesson as pClaude } from "./p4-claude";
import { lesson as pCapcut } from "./p5-capcut";
import { lesson as l1 } from "./01-script";
import { lesson as l2 } from "./02-scenes";
import { lesson as l3 } from "./03-images";
import { lesson as l4 } from "./04-veo";
import { lesson as l5 } from "./05-montage";
import { lesson as conclusion } from "./99-conclusion";

export const videoIa: Track = {
  id: "video-ia",
  slug: "video-ia",
  title: "Créer une vidéo avec l'IA",
  summary: "Du script au montage : crée ta première vidéo de A à Z.",
  emoji: "🎬",
  cover: "/media/sirene.webp",
  release: "v1",
  status: "available",
  lessons: [intro, pOutils, pChatgpt, pGemini, pClaude, pCapcut, l1, l2, l3, l4, l5, conclusion],
};
