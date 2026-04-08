import { motion } from "motion/react";
import {
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";

export default function ResultCard({ questions, answers, score, percentage, onRestart }) {
  const getMessage = () => {
    if (percentage >= 80) return "Excellent work!";
    if (percentage >= 60) return "Good job!";
    if (percentage >= 40) return "Nice try. Keep practicing!";
    return "Keep learning and try again.";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
    >
      <div className="text-center">
        <div className="mx-auto mb-4 inline-flex rounded-full bg-emerald-500/10 p-4 text-emerald-300">
          <Trophy size={34} />
        </div>
        <h2 className="text-3xl font-bold">Quiz Completed</h2>
        <p className="mt-2 text-slate-300">{getMessage()}</p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
            <p className="text-sm text-slate-400">Score</p>
            <h3 className="mt-2 text-3xl font-bold text-white">
              {score}/{questions.length}
            </h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
            <p className="text-sm text-slate-400">Percentage</p>
            <h3 className="mt-2 text-3xl font-bold text-cyan-300">{percentage}%</h3>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
            <p className="text-sm text-slate-400">Result</p>
            <h3 className="mt-2 text-3xl font-bold text-fuchsia-300">
              {percentage >= 50 ? "Passed" : "Failed"}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 px-6 py-3 font-semibold text-white"
        >
          <RotateCcw size={18} />
          Restart Quiz
        </button>
      </div>

      <div className="mt-8 space-y-4">
        {questions.map((question, index) => {
          const answer = answers[index];
          const isCorrect = answer?.isCorrect;

          return (
            <div
              key={question.id}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-5"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h4 className="text-lg font-semibold text-white">
                  {index + 1}. {question.question}
                </h4>

                {isCorrect ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
                    <CheckCircle2 size={16} />
                    Correct
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-3 py-1 text-sm text-rose-300">
                    <XCircle size={16} />
                    Wrong
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-300">
                <span className="font-semibold text-white">Your answer:</span>{" "}
                {answer?.selected || "Not answered"}
              </p>

              <p className="mt-1 text-sm text-slate-300">
                <span className="font-semibold text-white">Correct answer:</span>{" "}
                {question.answer}
              </p>

              <p className="mt-3 rounded-2xl bg-white/5 p-3 text-sm text-slate-300">
                <span className="font-semibold text-white">Explanation:</span>{" "}
                {question.explanation}
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}