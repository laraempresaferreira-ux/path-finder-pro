import { CheckCircle2, XCircle, ArrowRight, Shield, Zap, BookOpen, Clock, Star } from "lucide-react";
import type { ResultPath } from "@/data/quizData";
import logo from "@/assets/logo.png";

interface ResultScreenProps {
  result: ResultPath;
}

const beforeItems = [
  { icon: XCircle, text: "No money coming in" },
  { icon: XCircle, text: "No direction or plan" },
  { icon: XCircle, text: "Overthinking everything" },
];

const afterItems = [
  { icon: CheckCircle2, text: "Clear, proven path" },
  { icon: CheckCircle2, text: "First income online" },
  { icon: CheckCircle2, text: "Taking action with confidence" },
];

const bullets = [
  { icon: BookOpen, text: "Step-by-step blueprint" },
  { icon: Zap, text: "Beginner friendly — zero experience needed" },
  { icon: Clock, text: "Updated for 2026" },
  { icon: Shield, text: "Instant digital access" },
];

const ResultScreen = ({ result }: ResultScreenProps) => {
  return (
    <div className="min-h-screen px-6 py-10 max-w-lg mx-auto animate-fade-in">
      {/* Brand */}
      <div className="flex justify-center mb-6">
        <img src={logo} alt="MoneyPath" width={80} height={80} loading="lazy" />
      </div>

      {/* Emotional Hook */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-4">{result.icon}</div>
        <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-3">
          Your Personalized Result
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold gold-gradient-text mb-4">
          You're Not Stuck. You Just Needed the Right Method.
        </h1>
        <p className="text-lg font-semibold text-foreground mb-2">
          Your best path: {result.title}
        </p>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          {result.description}
        </p>
      </div>

      {/* Emotional Trigger */}
      <div className="card-surface p-6 mb-8">
        <p className="text-sm sm:text-base text-foreground leading-relaxed italic">
          "Based on your answers, this is <span className="text-primary font-semibold">exactly</span> what
          fits your situation. Most people spend months trying the wrong thing. You just skipped all of that.
          The only thing left is to take the first step."
        </p>
      </div>

      {/* Before / After */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="card-surface p-5">
          <p className="text-xs font-semibold text-destructive uppercase tracking-wider mb-3">❌ Before</p>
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
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">✅ After</p>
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

      {/* Social Proof */}
      <div className="card-surface p-4 mb-8 text-center">
        <div className="flex items-center justify-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-primary fill-primary" />
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          "I was lost for months until I found my path. This changed everything." — <span className="text-foreground">Sarah M.</span>
        </p>
      </div>

      {/* CTA Section */}
      <div className="card-surface p-6 sm:p-8 text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-2">
          Get Your Step-by-Step Blueprint
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          You now know your path. The next step is to take action — today.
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
          <span className="text-xs text-destructive ml-2 font-semibold">🔥 Limited price</span>
        </div>

        <a
          href="https://pay.hotmart.com/G105247022W"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 gold-gradient-bg text-primary-foreground font-semibold text-lg px-10 py-4 rounded-xl animate-pulse-gold hover:opacity-90 transition-opacity"
        >
          Start Making Money Now <ArrowRight className="w-5 h-5" />
        </a>

        <p className="text-xs text-muted-foreground mt-4">
          ⚡ Instant digital delivery · One-time payment
        </p>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Thousands of people are starting their online journey every day. Don't be left behind.
      </p>
    </div>
  );
};

export default ResultScreen;
