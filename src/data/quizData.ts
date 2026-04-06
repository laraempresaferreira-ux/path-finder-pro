export interface Question {
  id: number;
  question: string;
  options: string[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Why do you want to make money online?",
    options: ["Extra income", "Replace my job", "Financial freedom", "I don't know, I just need money"],
  },
  {
    id: 2,
    question: "How much time can you invest daily?",
    options: ["1–2 hours", "2–4 hours", "4+ hours"],
  },
  {
    id: 3,
    question: "Do you want to show your face online?",
    options: ["Yes", "No", "I'm not sure"],
  },
  {
    id: 4,
    question: "What sounds easier to you?",
    options: ["Creating content", "Selling products", "Offering services", "Using AI tools"],
  },
  {
    id: 5,
    question: "What is your biggest problem right now?",
    options: ["No money", "No ideas", "No discipline", "Overthinking everything"],
  },
];

export interface ResultPath {
  title: string;
  description: string;
  icon: string;
}

export const resultPaths: Record<string, ResultPath> = {
  "TikTok + Affiliate Marketing": {
    title: "TikTok + Affiliate Marketing",
    description:
      "You're the kind of person who thrives by connecting with people. Short-form content is your superpower — you can share quick tips, reviews, and recommendations, and earn commissions on every sale. No product creation needed. Just your phone, your voice, and the right strategy.",
    icon: "📱",
  },
  "Faceless Content Pages": {
    title: "Faceless Content Pages",
    description:
      "You don't need to show your face to build an online income. With faceless pages on Instagram, TikTok, or YouTube Shorts, you can curate content, grow a massive audience, and monetize through affiliate links, sponsorships, and digital products — all anonymously.",
    icon: "🎭",
  },
  Freelancing: {
    title: "Freelancing",
    description:
      "You have valuable skills — or you're ready to learn them fast. Freelancing lets you trade your time for premium rates, working with clients worldwide. Writing, design, marketing, development — pick your lane and start earning within weeks.",
    icon: "💼",
  },
  "AI-Based Income": {
    title: "AI-Based Income",
    description:
      "You're ahead of the curve. AI tools can help you create content, build products, automate services, and generate income faster than ever before. This is the smartest path for 2026 — and you're ready for it.",
    icon: "🤖",
  },
};

export function calculateResult(answers: Record<number, string>): string {
  // Simple scoring logic
  const showFace = answers[3];
  const easiest = answers[4];

  if (easiest === "Using AI tools") return "AI-Based Income";
  if (easiest === "Offering services") return "Freelancing";
  if (showFace === "No" || showFace === "I'm not sure") return "Faceless Content Pages";
  return "TikTok + Affiliate Marketing";
}
