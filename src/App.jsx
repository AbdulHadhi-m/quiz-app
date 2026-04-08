import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Brain,
  Clock3,
  Sparkles,
  Target,
} from "lucide-react";
import questionsData from "./data/questions.json";
import SetupPanel from "./components/quiz/SetupPanel";
import QuestionCard from "./components/quiz/QuestionCard";
import ResultCard from "./components/quiz/ResultCard";
import StatCard from "./components/quiz/StatCard";
import { shuffleArray } from "./utils/shuffleArray";

export default function App() {
  const [screen, setScreen] = useState("setup");
  const [settings, setSettings] = useState({
    category: "JavaScript",
    amount: 5,
    difficulty: "easy",
    type: "multiple",
    time: 60,
  });

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);

  const currentQuestion = questions[currentIndex];

  const filteredPool = useMemo(() => {
    return questionsData.filter(
      (question) =>
        question.category === settings.category &&
        question.difficulty === settings.difficulty &&
        question.type === settings.type
    );
  }, [settings]);

  const progress = questions.length
    ? ((currentIndex + 1) / questions.length) * 100
    : 0;

  const score = answers.filter((answer) => answer?.isCorrect).length;
  const percentage = questions.length
    ? Math.round((score / questions.length) * 100)
    : 0;

  useEffect(() => {
    if (screen !== "quiz") return;

    if (timeLeft <= 0) {
      setScreen("result");
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [screen, timeLeft]);

  const startQuiz = () => {
    let exactMatch = filteredPool;

    if (exactMatch.length < settings.amount) {
      exactMatch = questionsData.filter(
        (question) =>
          question.category === settings.category &&
          question.type === settings.type
      );
    }

    const finalQuestions = shuffleArray(exactMatch).slice(0, settings.amount);

    setQuestions(finalQuestions);
    setCurrentIndex(0);
    setSelectedOption("");
    setAnswers([]);
    setTimeLeft(settings.time);
    setScreen("quiz");
  };

  const handleNext = () => {
    if (!selectedOption) return;

    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = {
      questionId: currentQuestion.id,
      selected: selectedOption,
      correct: currentQuestion.answer,
      isCorrect: selectedOption === currentQuestion.answer,
    };

    setAnswers(updatedAnswers);
    setSelectedOption("");

    if (currentIndex === questions.length - 1) {
      setScreen("result");
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  };

  const restartQuiz = () => {
    setScreen("setup");
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedOption("");
    setAnswers([]);
    setTimeLeft(settings.time);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute right-0 top-16 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-200">
              <Sparkles size={16} />
              Modern React Quiz Platform
            </p>
            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              Professional Quiz Web App
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">
              A polished real-world quiz experience with category-based filtering,
              difficulty selection, question type selection, countdown timer, result analysis,
              and a premium Tailwind UI.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:w-[420px]">
            <StatCard
              icon={<Brain size={20} />}
              label="Categories"
              value="5"
            />
            <StatCard
              icon={<Target size={20} />}
              label="Question Types"
              value="2"
            />
            <StatCard
              icon={<Clock3 size={20} />}
              label="Timer Options"
              value="5"
            />
            <StatCard
              icon={<Sparkles size={20} />}
              label="Experience"
              value="Premium UI"
            />
          </div>
        </motion.div>

        {screen === "setup" && (
          <SetupPanel
            settings={settings}
            setSettings={setSettings}
            onStart={startQuiz}
            availableCount={filteredPool.length}
          />
        )}

        {screen === "quiz" && currentQuestion && (
          <QuestionCard
            question={currentQuestion}
            currentIndex={currentIndex}
            totalQuestions={questions.length}
            progress={progress}
            timeLeft={timeLeft}
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
            onNext={handleNext}
          />
        )}

        {screen === "result" && (
          <ResultCard
            questions={questions}
            answers={answers}
            score={score}
            percentage={percentage}
            onRestart={restartQuiz}
          />
        )}
      </div>
    </div>
  );
}