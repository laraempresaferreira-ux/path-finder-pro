import { CheckCircle2, XCircle, ArrowRight, Shield, Zap, BookOpen, Clock } from "lucide-react";
import type { ResultPath } from "@/data/quizData";

interface ResultScreenProps {
  result: ResultPath;
}

const beforeItems = [
  { icon: XCircle, text: "Confused about where to start" },
  { icon: XCircle, text: "No money coming in online" },
  { icon: XCircle, text: "No clear direction or plan" },
];

const afterItems = [
  { icon: CheckCircle2, text: "Clear, proven path to follow" },
  { icon: CheckCircle2, text: "Making money with a real system" },
  { icon: CheckCircle2, text: "Taking action with confidence" },
];

const bullets = [
  { icon: BookOpen, text: "Step-by-step guide" },
  { icon: Zap, text: "Beginner friendly — no experience needed" },
  { icon: Clock, text: "Works in 2026" },
  { icon: Shield, text: "Instant digital access" },
];

const ResultScreen = ({ result }: ResultScreenProps) => {
  return (
    <div className="min-h-screen px-6 py-10 max-w-lg mx-auto animate-fade-in">
      {/* Result Header */}
      <div className="text-center mb-10">
        <div className="text-5xl mb-4">{result.icon}</div>
        <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">
          Your Best Online Money Path
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold gold-gradient-text mb-4">
          {result.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          {result.description}
        </p>
      </div>

      {/* Emotional Trigger */}
      <div className="card-surface p-6 mb-8">
        <p className="text-sm sm:text-base text-foreground leading-relaxed italic">
          "You don't need to stay stuck. Based on your answers, this is the{" "}
          <span className="text-primary font-semibold">simplest and fastest way</span>{" "}
          for you to start making money online. The only thing left is to take the first step."
        </p>
      </div>

      {/* Before / After */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="card-surface p-5">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Before</p>
          <div className="space-y-3">
            {beforeItems.map((item) => (
              <div key={item.text} className="flex items-start gap-2">
                <item.icon className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                <span className="text-xs sm:text-sm text-muted-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card-surface p-5 border-primary/30">
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">After</p>
          <div className="space-y-3">
            {afterItems.map((item) => (
              <div key={item.text} className="flex items-start gap-2">
                <item.icon className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-xs sm:text-sm text-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="card-surface p-6 sm:p-8 text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-2">
          Start Today With a Simple Blueprint
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          You now know your best path. The next step is to take action.
        </p>

        <div className="text-left space-y-3 mb-8 max-w-xs mx-auto">
          {bullets.map((b) => (
            <div key={b.text} className="flex items-center gap-3">
              <b.icon className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm text-foreground">{b.text}</span>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <span className="text-xs text-muted-foreground line-through mr-2">$27</span>
          <span className="text-2xl font-bold gold-gradient-text">$10</span>
        </div>

        <a
          href="https://pay.hotmart.com/G105247022W"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 gold-gradient-bg text-primary-foreground font-semibold text-lg px-10 py-4 rounded-xl animate-pulse-gold hover:opacity-90 transition-opacity"
        >
          Get Instant Access <ArrowRight className="w-5 h-5" />
        </a>

        <p className="text-xs text-muted-foreground mt-4">
          Limited access price · Instant digital delivery
        </p>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Thousands of people are starting online every day. Don't wait.
      </p>
    </div>
  );
};

export default ResultScreen;
