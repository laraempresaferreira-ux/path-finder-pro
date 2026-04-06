import { useState, useCallback } from "react";
import LandingScreen from "@/components/LandingScreen";
import QuestionScreen from "@/components/QuestionScreen";
import LoadingScreen from "@/components/LoadingScreen";
import ResultScreen from "@/components/ResultScreen";
import { questions, resultPaths, calculateResult } from "@/data/quizData";

type Stage = "landing" | "quiz" | "loading" | "result";

const Index = () => {
  const [stage, setStage] = useState<Stage>("landing");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleStart = () => setStage("quiz");

  const handleAnswer = useCallback(
    (answer: string) => {
      const question = questions[currentQ];
      const newAnswers = { ...answers, [question.id]: answer };
      setAnswers(newAnswers);

      if (currentQ < questions.length - 1) {
        setCurrentQ((prev) => prev + 1);
      } else {
        setStage("loading");
      }
    },
    [currentQ, answers]
  );

  const handleLoadingComplete = useCallback(() => setStage("result"), []);

  const resultKey = calculateResult(answers);
  const result = resultPaths[resultKey];

  return (
    <>
      {stage === "landing" && <LandingScreen onStart={handleStart} />}
      {stage === "quiz" && (
        <QuestionScreen
          key={currentQ}
          question={questions[currentQ]}
          total={questions.length}
          onAnswer={handleAnswer}
        />
      )}
      {stage === "loading" && <LoadingScreen onComplete={handleLoadingComplete} />}
      {stage === "result" && <ResultScreen result={result} />}
    </>
  );
};

export default Index;
