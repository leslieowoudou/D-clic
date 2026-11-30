import type { Lesson, Plan } from "./types";

/** Premium : prêt côté données, le paiement sera branché plus tard (Stripe). */
export const canAccess = (lesson: Lesson, plan: Plan) => lesson.access === "free" || plan === "premium";
