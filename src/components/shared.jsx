import { motion } from "framer-motion";

export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-800 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
    </div>
  );
}

export function GlassCard({ className = "", children }) {
  return (
    <div
      className={`rounded-[2rem] border border-white/65 bg-white/80 shadow-soft backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

export function FadeInCard({ delay = 0, className = "", children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function JourneyToggle({ options, activeJourney, onChange }) {
  return (
    <div className="inline-flex flex-wrap gap-2 rounded-[1.5rem] bg-AuraPastels-cloud/80 p-2">
      {options.map((option) => {
        const isActive = option.id === activeJourney;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`rounded-[1.2rem] px-4 py-3 text-sm font-semibold transition ${
              isActive
                ? "bg-slate-900 text-white shadow-soft"
                : "bg-white/80 text-slate-700 hover:-translate-y-0.5"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
