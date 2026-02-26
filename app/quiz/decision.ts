// app/quiz/decideResult.ts

export type ResultType =
  | "traditional"
  | "mentored_self"
  | "independent_self"
  | "preparation";

export type Result =
  | {
      primary: ResultType;
      secondary?: ResultType;
    }
  | {
      primary: "preparation";
    };

export type Answers = {
  experience: "publisher" | "service_or_self" | "first";
  goal: "reach" | "credibility" | "personal";
  editorial_collaboration: "minimal" | "guided" | "deep";
  time_preference: "fast" | "balanced" | "thorough";
  budget_attitude: "risk_averse" | "cautious" | "investment";
  prior_experience_risk: "burned" | "uncertain" | "none";
};

export function decideResult(a: Answers): Result {
  const {
    goal,
    editorial_collaboration,
    time_preference,
    budget_attitude,
    prior_experience_risk,
  } = a;

  /* ─────────────────────────────
     1️⃣ HARD GATE – RISK AVERSE
     ───────────────────────────── */

  if (budget_attitude === "risk_averse") {
    if (
      goal === "reach" &&
      time_preference !== "fast" &&
      editorial_collaboration !== "minimal"
    ) {
      return { primary: "traditional" };
    }

    return { primary: "preparation" };
  }

  /* ─────────────────────────────
     2️⃣ DEEP → MENTORÁLT
     ───────────────────────────── */

  if (editorial_collaboration === "deep") {
    return { primary: "mentored_self" };
  }

  /* ─────────────────────────────
     3️⃣ GUIDED – SOHA NEM INDEPENDENT
     ───────────────────────────── */

  if (editorial_collaboration === "guided") {
    // erős mentorált jel
    if (
      budget_attitude === "investment" ||
      prior_experience_risk === "burned" ||
      time_preference === "thorough"
    ) {
      return { primary: "mentored_self" };
    }

    // overlap: hagyományos ⇄ mentorált
    if (
      goal === "reach" &&
      time_preference !== "fast"
    ) {
      return {
        primary: "traditional",
        secondary: "mentored_self",
      };
    }

    // fallback guided esetben
    return { primary: "mentored_self" };
  }

  /* ─────────────────────────────
     4️⃣ MINIMAL – TUDATOS ÖNÁLLÓSÁG
     ───────────────────────────── */

  if (editorial_collaboration === "minimal") {
    if (goal === "personal") {
      return {
        primary: "independent_self",
        secondary: "mentored_self",
      };
    }

    if (time_preference === "fast") {
      return { primary: "independent_self" };
    }

    return { primary: "preparation" };
  }

  /* ─────────────────────────────
     SAFETY NET
     ───────────────────────────── */

  return { primary: "preparation" };
}