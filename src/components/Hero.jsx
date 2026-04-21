import { motion } from "framer-motion";
import { Compass, MessageCircleHeart, Sparkles, Stars } from "lucide-react";

const highlights = [
  {
    icon: Sparkles,
    title: "Guided, not overwhelming",
    description: "Aura asks one warm question at a time so discovery feels easy.",
  },
  {
    icon: Compass,
    title: "Find your fit",
    description: "Connect your interests, energy, and strengths to real career paths.",
  },
  {
    icon: MessageCircleHeart,
    title: "Conversation first",
    description: "Quick replies and gentle prompts keep the experience low-pressure.",
  },
];

function Hero({ onStart }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <motion.div
        initial={{ opacity: 0, x: -22 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-4xl border border-white/60 bg-white/75 p-6 shadow-aura backdrop-blur-xl sm:p-8 lg:p-10"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-AuraPastels-mint px-4 py-2 text-sm font-semibold text-slate-600">
          <Stars className="h-4 w-4 text-AuraPastels-glow" />
          Meet Aura, your career discovery companion
        </div>

        <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-slate-800 sm:text-5xl">
          Career discovery that feels like a calm, encouraging conversation.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Aura helps students explore future paths through a soft, chat-led journey.
          No intimidating forms. No pressure. Just thoughtful prompts, quick replies,
          and a reveal that feels personal.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onStart}
            className="rounded-full bg-slate-900 px-6 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Start your discovery
          </button>
          <button
            type="button"
            onClick={onStart}
            className="rounded-full border border-white/70 bg-white/70 px-6 py-4 text-base font-semibold text-slate-700 shadow-soft transition hover:-translate-y-0.5"
          >
            See how it works
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 22 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid gap-4"
      >
        <div className="rounded-4xl border border-white/60 bg-gradient-to-br from-white/80 to-AuraPastels-sky/70 p-6 shadow-soft backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
              Aura Flow
            </p>
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-600">
              Student-friendly
            </span>
          </div>

          <div className="mt-5 space-y-3">
            <div className="ml-auto max-w-[80%] rounded-[1.6rem] rounded-br-md bg-white px-4 py-3 text-sm text-slate-600 shadow-soft">
              I like creative work, but I also want stability.
            </div>
            <div className="max-w-[85%] rounded-[1.6rem] rounded-bl-md bg-AuraPastels-lilac/70 px-4 py-3 text-sm text-slate-700 shadow-soft">
              That balance is powerful. Let&apos;s explore roles where problem-solving
              meets imagination.
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 + index * 0.08 }}
              className="rounded-[1.75rem] border border-white/60 bg-white/70 p-5 shadow-soft backdrop-blur-xl"
            >
              <div className="mb-3 inline-flex rounded-2xl bg-AuraPastels-blush p-3 text-slate-700">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
