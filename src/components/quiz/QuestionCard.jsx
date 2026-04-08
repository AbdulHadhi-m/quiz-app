import { motion } from "motion/react";
import { Clock3, Flag, MoveRight } from "lucide-react";
import { formatTime } from "../../utils/formatTime";

export default function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  progress,
  timeLeft,
  selectedOption,
  setSelectedOption,
  onNext,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
    >
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-400">
            Question {currentIndex + 1} of {totalQuestions}
          </p>
          <div className="mt-3 h-3 w-full rounded-full bg-white/10 md:w-80">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-amber-200">
          <Clock3 size={18} />
          <span className="font-semibold">{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="mb-6">
        <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
          {question.category} • {question.difficulty} • {question.type}
        </span>
        <h2 className="mt-4 text-2xl font-bold leading-relaxed">{question.question}</h2>
      </div>

      <div className="grid gap-3">
        {question.options.map((option) => {
          const active = selectedOption === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => setSelectedOption(option)}
              className={`rounded-2xl border px-4 py-4 text-left transition ${
                active
                  ? "border-fuchsia-400 bg-fuchsia-500/20 text-white"
                  : "border-white/10 bg-slate-900/70 text-slate-200 hover:border-white/20 hover:bg-white/10"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-sm text-slate-400">
          <Flag size={16} />
          Select one answer to continue
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={!selectedOption}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
          <MoveRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}