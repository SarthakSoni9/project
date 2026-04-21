import { ArrowRight, BookOpenCheck, Compass, Lightbulb, Target } from "lucide-react";
import { GlassCard, SectionHeading } from "./shared";

function buildHelpfulCards(user, stream) {
  const pathLabel =
    user.userPath === "graduation" ? "Pursuing Graduation" : "Post 12";
  const responses = user.surveyResponses ?? [];
  const primaryInterests = responses.map((item) => item.answer).filter(Boolean).slice(0, 3);

  return [
    {
      title: "Best next focus",
      description:
        user.userPath === "graduation"
          ? `Because you are pursuing graduation, Aura suggests focusing first on specialization, internship proof, and industry-ready skill building in ${stream}.`
          : `Because you selected Post 12, Aura suggests focusing first on entrance options, foundational degree choices, and exploration pathways in ${stream}.`,
    },
    {
      title: "Your survey signals",
      description:
        primaryInterests.length > 0
          ? `Your strongest survey signals were: ${primaryInterests.join(", ")}. These answers shape the guidance shown on this page.`
          : `Complete the survey to generate clearer signals for your personalized helpful page.`,
    },
    {
      title: "Helpful direction",
      description:
        user.userPath === "graduation"
          ? "Prioritize internships, project proof, networking, and narrowing into one target domain instead of staying too broad."
          : "Prioritize clarity, exam planning, degree comparison, and skill discovery before committing to one long-term route.",
    },
    {
      title: "Recommended support",
      description:
        user.userPath === "graduation"
          ? "Meet mentors, save sessions, and build a shortlist of roles or domains you want to target over the next 6 to 12 months."
          : "Use roadmap guidance, compare colleges or exams, and build a shortlist of courses and career areas that genuinely fit your interests.",
    },
    {
      title: "Chosen path",
      description: `You are currently on the ${pathLabel} track, and Aura will keep future recommendations aligned with that stage.`,
    },
    {
      title: "Best action today",
      description:
        user.userPath === "graduation"
          ? "Choose one specialization goal, one internship target, and one portfolio proof item to work on this week."
          : "Choose one exam or course path to research deeply this week, and one interest area to explore through mentors or sessions.",
    },
  ];
}

function HelpfulPage({ user, stream, onNavigate }) {
  const cards = buildHelpfulCards(user, stream);

  return (
    <section className="space-y-6">
      <GlassCard className="p-6 sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <SectionHeading
            eyebrow="Helpful Page"
            title="Guidance opened from your survey answers"
            description="Aura used your selected path and survey responses to open this helpful page with more relevant next steps."
          />

          <div className="rounded-[1.8rem] bg-AuraPastels-cloud p-5">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-white p-3 text-slate-700 shadow-soft">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                  Based on your survey
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-800">{stream} guidance</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Aura has opened a more helpful page based on your stage, interests, and stream.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate("roadmap")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-4 text-base font-semibold text-white transition hover:bg-slate-800"
              >
                <Target className="h-4 w-4" />
                Open Roadmap
              </button>
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/70 bg-white/80 px-6 py-4 text-base font-semibold text-slate-700 transition hover:-translate-y-0.5"
              >
                <Compass className="h-4 w-4" />
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <GlassCard key={card.title} className="h-full p-6">
            <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700 shadow-soft w-fit">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-slate-800">{card.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
              Continue
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-800">
              Use this page as your next-step guide
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("connect")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            My Activity
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </GlassCard>
    </section>
  );
}

export default HelpfulPage;
