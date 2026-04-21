import { GraduationCap, MessageSquareShare } from "lucide-react";
import { streamContent } from "../data/streamData";
import { FadeInCard, GlassCard, SectionHeading } from "./shared";

function TeachersPage({ stream }) {
  const content = streamContent[stream];

  return (
    <section className="space-y-6">
      <GlassCard className="p-6 sm:p-8">
        <SectionHeading
          eyebrow="Mentors"
          title={`${stream} mentors for your next move`}
          description="Each mentor card stays tied to the logged-in user's stream so guidance remains relevant and private to that account."
        />
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-3">
        {content.mentors.map((mentor, index) => (
          <FadeInCard key={mentor} delay={index * 0.08}>
            <GlassCard className="h-full p-6">
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-AuraPastels-sky p-3 text-slate-700">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-AuraPastels-mint px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-600">
                  {stream}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-slate-800">{mentor}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Personalized support for students in the {stream} stream, including career
                planning, skill building, and decision support.
              </p>

              <div className="mt-4 rounded-[1.4rem] bg-AuraPastels-cloud p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  Best for
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Students who want tailored, stream-specific guidance instead of generic
                  suggestions.
                </p>
              </div>

              <button
                type="button"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <MessageSquareShare className="h-4 w-4" />
                Book mentorship
              </button>
            </GlassCard>
          </FadeInCard>
        ))}
      </div>
    </section>
  );
}

export default TeachersPage;
