import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const steps = [
  "Analyzing your answers…",
  "Finding the best path for you…",
  "Preparing your personalized result…",
];

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center animate-fade-in">
      <Loader2 className="w-10 h-10 text-primary animate-spin-slow mb-6" />
      <p className="text-lg font-medium text-foreground">{steps[stepIndex]}</p>
      <div className="mt-6 w-48 h-1.5 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full gold-gradient-bg rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default LoadingScreen;
