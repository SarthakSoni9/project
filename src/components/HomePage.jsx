import { ArrowRight, BadgeCheck, BriefcaseBusiness, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { streamContent } from "../data/streamData";
import ChatContainer from "./ChatContainer";
import Roadmap from "./Roadmap";
import { FadeInCard, GlassCard, SectionHeading } from "./shared";

function HomePage({ stream, user, onNavigate, onUserUpdate }) {
  const content = streamContent[stream];

  return (
    <section className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <GlassCard className="overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-AuraPastels-mint px-4 py-2 text-sm font-semibold text-slate-600">
            <Sparkles className="h-4 w-4 text-AuraPastels-glow" />
            {content.badge}
          </div>

          <h2 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            {content.headline}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {content.summary}
          </p>

          <div className="mt-8 rounded-[1.75rem] bg-AuraPastels-cloud p-5">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
              Active student profile
            </p>
            <h3 className="mt-3 text-2xl font-bold text-slate-800">{user.fullName}</h3>
            <p className="mt-2 text-sm text-slate-600">
              Signed in as <span className="font-semibold">@{user.username}</span>. All
              suggestions on this dashboard are isolated to this account and this stream.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate("seminars")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              View stream sessions
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("teachers")}
              className="rounded-full border border-white/70 bg-white/80 px-6 py-4 text-base font-semibold text-slate-700 transition hover:-translate-y-0.5"
            >
              Meet stream mentors
            </button>
          </div>
        </GlassCard>

        <div className="grid gap-4">
          {content.careers.map((career, index) => (
            <FadeInCard key={career.title} delay={index * 0.08}>
              <GlassCard className="p-5">
                <p className="text-sm font-semibold text-slate-500">Recommended path</p>
                <p className="mt-3 text-2xl font-extrabold text-slate-800">{career.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{career.fit}</p>
              </GlassCard>
            </FadeInCard>
          ))}
        </div>
      </div>

      <GlassCard className="p-6 sm:p-8">
        <SectionHeading
          eyebrow="Stream-Based Career Suggestions"
          title={`Career options selected only for ${stream}`}
          description="These recommendations update immediately whenever the student's stream changes, so no other stream suggestions are mixed in."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {content.careers.map((career, index) => (
            <motion.article
              key={career.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="rounded-[1.8rem] bg-AuraPastels-cloud p-5"
            >
              <div className="inline-flex rounded-2xl bg-white p-3 text-slate-700 shadow-soft">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-2xl font-bold text-slate-800">{career.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{career.fit}</p>
              <div className="mt-5 flex items-start gap-3 rounded-[1.3rem] bg-white/80 p-4">
                <BadgeCheck className="mt-0.5 h-4 w-4 text-emerald-600" />
                <p className="text-sm leading-6 text-slate-600">{career.nextStep}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-6 sm:p-8">
        <SectionHeading
          eyebrow="Future Demand"
          title={`What looks best for the future in ${stream}`}
          description="This section highlights areas that look especially strong in long-term demand so students can compare present interest with future opportunity."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[1.8rem] bg-AuraPastels-cloud p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              {content.futureDemand.bestFitTitle}
            </p>
            <h3 className="mt-3 text-2xl font-bold text-slate-800">
              {content.futureDemand.bestFit}
            </h3>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {content.futureDemand.demandNote}
            </p>
          </div>

          <div className="grid gap-4">
            {content.futureDemand.hotRoles.map((role, index) => (
              <motion.article
                key={role}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="rounded-[1.6rem] border border-white/70 bg-white/85 p-5"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  High-demand role
                </p>
                <h4 className="mt-3 text-xl font-bold text-slate-800">{role}</h4>
              </motion.article>
            ))}
          </div>
        </div>
      </GlassCard>

      <ChatContainer
        stream={stream}
        user={user}
        onUserUpdate={onUserUpdate}
        onNavigate={onNavigate}
      />

      <Roadmap stream={stream} />
    </section>
  );
}

export default HomePage;
