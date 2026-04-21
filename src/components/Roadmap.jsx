import { ArrowRight, GraduationCap, Landmark, Route } from "lucide-react";
import { streamContent } from "../data/streamData";
import { GlassCard, SectionHeading } from "./shared";

function RoadmapColumn({ title, subtitle, icon: Icon, steps }) {
  return (
    <div className="rounded-[1.8rem] bg-AuraPastels-cloud p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-soft">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">{subtitle}</h3>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {steps.map((step, index) => (
          <div key={step.title} className="relative pl-14">
            {index < steps.length - 1 ? (
              <div className="absolute left-[1.05rem] top-10 h-[calc(100%+0.75rem)] w-px bg-slate-300" />
            ) : null}
            <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#111827] text-sm font-bold text-white">
              {index + 1}
            </div>
            <div className="rounded-[1.4rem] border border-white/70 bg-white/85 p-4">
              <h4 className="text-lg font-bold text-slate-800">{step.title}</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Roadmap({ stream }) {
  const roadmap = streamContent[stream]?.roadmap;

  if (!roadmap) {
    return null;
  }

  return (
    <GlassCard className="p-6 sm:p-8">
      <SectionHeading
        eyebrow="Stream-Based Roadmap"
        title={`${stream} roadmap from school to long-term career growth`}
        description="This roadmap is rendered from the signed-in student's stream data and shows two clear paths: immediate options after 12th and the longer graduation-to-career route."
      />

      <div className="mt-8 grid gap-5 xl:grid-cols-[1fr_auto_1fr] xl:items-start">
        <RoadmapColumn
          title="Path A"
          subtitle="Post-12th Grade"
          icon={Landmark}
          steps={roadmap.post12th}
        />

        <div className="hidden h-full items-center justify-center xl:flex">
          <div className="rounded-full bg-white px-4 py-3 text-slate-600 shadow-soft">
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>

        <RoadmapColumn
          title="Path B"
          subtitle="Graduation & Post-Graduation"
          icon={GraduationCap}
          steps={roadmap.graduation}
        />
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-[1.5rem] bg-white/80 p-4">
        <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
          <Route className="h-5 w-5" />
        </div>
        <p className="text-sm leading-6 text-slate-600">
          Change the stream in the header any time and this roadmap updates instantly for the
          active student account.
        </p>
      </div>
    </GlassCard>
  );
}

export default Roadmap;
