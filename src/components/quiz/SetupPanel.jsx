import { motion } from "motion/react";
import {
  Brain,
  Clock3,
  Layers3,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CATEGORIES,
  DIFFICULTIES,
  QUESTION_COUNTS,
  TIMES,
  TYPES,
} from "../../data/quizOptions";

function SelectCard({ title, icon, value, onChange, options }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-white/10 p-2">{icon}</div>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                active
                  ? "border-fuchsia-400 bg-fuchsia-500/20 text-white"
                  : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/20 hover:bg-white/10"
              }`}
            >
              {String(option).charAt(0).toUpperCase() + String(option).slice(1)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function SetupPanel({ settings, setSettings, onStart, availableCount }) {
  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-semibold text-fuchsia-200">
            <Sparkles size={14} />
            Professional Quiz Setup
          </p>
          <h2 className="text-3xl font-bold">Customize your quiz</h2>
          <p className="mt-2 text-slate-300">
            Choose category, question count, difficulty, question type, and countdown time.
          </p>
        </div>
      </div>

      <div className="grid gap-5">
        <SelectCard
          title="Category"
          icon={<Layers3 size={18} />}
          value={settings.category}
          onChange={(value) => updateSetting("category", value)}
          options={CATEGORIES}
        />

        <SelectCard
          title="Question Count"
          icon={<ListChecks size={18} />}
          value={settings.amount}
          onChange={(value) => updateSetting("amount", value)}
          options={QUESTION_COUNTS}
        />

        <SelectCard
          title="Difficulty"
          icon={<ShieldCheck size={18} />}
          value={settings.difficulty}
          onChange={(value) => updateSetting("difficulty", value)}
          options={DIFFICULTIES}
        />

        <SelectCard
          title="Question Type"
          icon={<Brain size={18} />}
          value={settings.type}
          onChange={(value) => updateSetting("type", value)}
          options={TYPES}
        />

        <SelectCard
          title="Countdown Time"
          icon={<Clock3 size={18} />}
          value={settings.time}
          onChange={(value) => updateSetting("time", value)}
          options={TIMES}
        />
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/10 bg-slate-950/40 p-5 md:flex-row md:items-center">
        <div>
          <p className="text-sm text-slate-400">Available matching questions</p>
          <h4 className="text-2xl font-bold">{availableCount}</h4>
          <p className="mt-1 text-sm text-slate-400">
            If exact matches are low, the app will use same category + type fallback.
          </p>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
        >
          Start Quiz
        </button>
      </div>
    </motion.div>
  );
}