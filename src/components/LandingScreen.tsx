import { Sparkles, ArrowRight } from "lucide-react";
import landingBg from "@/assets/landing-bg.jpg";
import logo from "@/assets/logo.png";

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

      {/* Brand Logo */}
      <div className="relative z-10 mb-6">
        <img src={logo} alt="MoneyPath" width={120} height={120} className="mx-auto" />
      </div>

      <div className="mb-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm text-muted-foreground">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Free Quiz · 2 minutes · 100% personalized</span>
        </div>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4 max-w-md relative z-10">
        Discover How People Are Making Money Online in{" "}
        <span className="gold-gradient-text">2026</span>
      </h1>

      <p className="text-muted-foreground text-base sm:text-lg mb-3 max-w-sm relative z-10">
        Answer this quiz and find your fastest way to make money online — even if you're a complete beginner.
      </p>

      <p className="text-xs text-muted-foreground mb-8 relative z-10">
        ✅ 12,000+ people already discovered their path
      </p>

      <button
        onClick={onStart}
        className="gold-gradient-bg text-primary-foreground font-semibold text-lg px-10 py-4 rounded-xl animate-pulse-gold hover:opacity-90 transition-opacity relative z-10 inline-flex items-center gap-2"
      >
        Start Quiz Now <ArrowRight className="w-5 h-5" />
      </button>

      <p className="text-muted-foreground text-xs mt-6 relative z-10">
        No email required · Instant results
      </p>
    </div>
  );
};

export default LandingScreen;
