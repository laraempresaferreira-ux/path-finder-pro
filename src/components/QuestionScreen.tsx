import { useState } from "react";
import type { Question } from "@/data/quizData";
import ProgressBar from "./ProgressBar";
import quizBg from "@/assets/quiz-bg.jpg";
import logo from "@/assets/logo.png";

interface QuestionScreenProps {
  question: Question;
  total: number;
  onAnswer: (answer: string) => void;
}

const QuestionScreen = ({ question, total, onAnswer }: QuestionScreenProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [exiting, setExiting] = useState(false);

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    setExiting(true);
    setTimeout(() => onAnswer(option), 400);
  };

  return (
    <div className={`min-h-screen flex flex-col relative overflow-hidden ${exiting ? "animate-fade-out" : "animate-fade-in"}`}>
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${quizBg})` }}
      />
      <div className="absolute inset-0 bg-background/70" />

      {/* Brand */}
      <div className="relative z-10 pt-4 flex justify-center">
        <img src={logo} alt="MoneyPath" width={60} height={60} loading="lazy" />
      </div>

      <div className="relative z-10">
        <ProgressBar current={question.id} total={total} />
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 pb-12 max-w-lg mx-auto w-full relative z-10">
        <h2 className="text-xl sm:text-2xl font-bold mb-8 text-center leading-snug">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 text-sm sm:text-base font-medium ${
                selected === option
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card hover:border-primary/40 text-foreground"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionScreen;
