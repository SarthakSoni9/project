import { Clock3, Video } from "lucide-react";
import { streamContent } from "../data/streamData";
import { FadeInCard, GlassCard, SectionHeading } from "./shared";

function SeminarsPage({ stream }) {
  const content = streamContent[stream];

  return (
    <section className="space-y-6">
      <GlassCard className="p-6 sm:p-8">
        <SectionHeading
          eyebrow="Career Sessions"
          title={`${stream} guidance sessions`}
          description="These sessions are filtered to the active stream only, so students see relevant workshops instead of mixed recommendations."
        />
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-3">
        {content.sessions.map((session, index) => (
          <FadeInCard key={session} delay={index * 0.07}>
            <GlassCard className="h-full p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-AuraPastels-mint px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-600">
                    {stream}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-slate-800">{session}</h3>
                </div>
                <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
                  <Video className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-6 rounded-[1.4rem] bg-AuraPastels-cloud p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Clock3 className="h-4 w-4" />
                  <p className="text-sm font-semibold">Why it matters</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  This session helps {stream} students make better next-step decisions with
                  guidance that stays aligned to their current stream.
                </p>
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Reserve your seat
              </button>
            </GlassCard>
          </FadeInCard>
        ))}
      </div>
    </section>
  );
}

export default SeminarsPage;
