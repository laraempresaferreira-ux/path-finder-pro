import { Sparkles } from "lucide-react";
import landingBg from "@/assets/landing-bg.jpg";

interface LandingScreenProps {
  onStart: () => void;
}

const LandingScreen = ({ onStart }: LandingScreenProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center animate-fade-in relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${landingBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
      <div className="mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm text-muted-foreground mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Free Quiz · 2 minutes</span>
        </div>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4 max-w-md relative z-10">
        Find the Best Way for{" "}
        <span className="gold-gradient-text">You</span> to Make Money Online
      </h1>

      <p className="text-muted-foreground text-base sm:text-lg mb-10 max-w-sm relative z-10">
        Answer a few quick questions and discover your best path to online income in 2026.
      </p>

      <button
        onClick={onStart}
        className="gold-gradient-bg text-primary-foreground font-semibold text-lg px-10 py-4 rounded-xl animate-pulse-gold hover:opacity-90 transition-opacity relative z-10"
      >
        Start Quiz →
      </button>

      <p className="text-muted-foreground text-xs mt-6 relative z-10">
        Thousands of people are starting online every day
      </p>
    </div>
  );
};

export default LandingScreen;
