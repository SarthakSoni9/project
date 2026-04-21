import { Compass, GraduationCap } from "lucide-react";
import Roadmap from "./Roadmap";
import { GlassCard, SectionHeading } from "./shared";

function CareerRoadmapPage({ stream, user, onNavigate }) {
  return (
    <section className="space-y-6">
      <GlassCard className="p-6 sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow="Career Roadmap"
              title="Two clear paths from school to career growth"
              description="Aura maps your stream into two practical tracks: immediate options after 12th and the longer graduation-to-career journey."
            />

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-4 text-base font-semibold text-white transition hover:bg-slate-800"
              >
                <Compass className="h-4 w-4" />
                Back to Home
              </button>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-AuraPastels-cloud p-5">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
              Active profile
            </p>
            <h3 className="mt-3 text-2xl font-bold text-slate-800">{user.fullName}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Stream selected: <span className="font-semibold">{stream}</span>. This roadmap
              updates automatically when the student changes stream.
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-[1.3rem] bg-white/85 p-4">
              <div className="rounded-2xl bg-[#111827] p-3 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <p className="text-sm leading-6 text-slate-600">
                Path A focuses on entrance exams, diplomas, and immediate entry options.
                Path B focuses on degree specialization, internships, and post-grad roles.
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      <Roadmap stream={stream} />
    </section>
  );
}

export default CareerRoadmapPage;
