import { CalendarRange, PartyPopper } from "lucide-react";
import { streamContent } from "../data/streamData";
import { FadeInCard, GlassCard, SectionHeading } from "./shared";

function EventsPage({ stream }) {
  const content = streamContent[stream];

  return (
    <section className="space-y-6">
      <GlassCard className="p-6 sm:p-8">
        <SectionHeading
          eyebrow="Stream Events"
          title={`${stream}-aligned opportunities`}
          description="Students only see events relevant to their stream, which prevents unrelated recommendations from appearing after a login switch."
        />
      </GlassCard>

      <div className="grid gap-5 xl:grid-cols-3">
        {content.careers.map((career, index) => (
          <FadeInCard key={career.title} delay={index * 0.08}>
            <GlassCard className="h-full p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-AuraPastels-blush px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-600">
                  {stream}
                </span>
                <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
                  <PartyPopper className="h-5 w-5" />
                </div>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-slate-800">{career.title} Spotlight</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">{career.fit}</p>

              <div className="mt-6 flex items-center gap-3 rounded-[1.3rem] bg-AuraPastels-cloud px-4 py-3">
                <CalendarRange className="h-4 w-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-700">
                  Recommended next action: {career.nextStep}
                </span>
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5"
              >
                Save this pathway
              </button>
            </GlassCard>
          </FadeInCard>
        ))}
      </div>
    </section>
  );
}

export default EventsPage;
