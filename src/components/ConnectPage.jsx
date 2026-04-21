import {
  Bell,
  Bookmark,
  BriefcaseBusiness,
  ChartNoAxesColumn,
  Clock3,
  Compass,
  UserCircle2,
} from "lucide-react";
import { FadeInCard, GlassCard, SectionHeading } from "./shared";

function ProgressBar({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        <p className="text-sm font-semibold text-slate-500">{value}%</p>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200/70">
        <div
          className="h-full rounded-full bg-[#111827]"
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}

function ConnectPage({ user }) {
  const savedSessions = user.savedSessions ?? [];
  const careerShortlist = user.careerShortlist ?? [];
  const mentorNotifications = user.mentorNotifications ?? [];
  const activityLog = user.activityLog ?? [];
  const skillProgress = user.skillProgress ?? {
    clarity: 20,
    readiness: 20,
    networking: 20,
    execution: 20,
  };

  const unreadCount = mentorNotifications.filter((item) => item.unread).length;

  return (
    <section className="space-y-6">
      <GlassCard className="p-6 sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <SectionHeading
            eyebrow="Career Passport"
            title="My Activity profile hub"
            description="Track the path you selected, the sessions you saved, careers you shortlisted, and how ready you are becoming through your Aura activity."
          />

          <div className="rounded-[1.8rem] bg-AuraPastels-cloud p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                  Student
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-800">{user.fullName}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  @{user.username} · Stream: <span className="font-semibold">{user.stream}</span>
                </p>
              </div>
              <div className="relative rounded-2xl bg-white p-3 text-slate-700 shadow-soft">
                <Bell className="h-5 w-5" />
                {unreadCount ? (
                  <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#111827] px-1.5 text-xs font-bold text-white">
                    {unreadCount}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="mt-5 rounded-[1.4rem] bg-white/85 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                Active path
              </p>
              <p className="mt-2 text-lg font-bold text-slate-800">
                {user.userPath === "graduation"
                  ? "Degree/Graduation Pro"
                  : user.userPath === "post12"
                    ? "Post-12th Explorer"
                    : "Path not selected yet"}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-6 xl:grid-cols-2">
        <GlassCard className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
              <Bookmark className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800">My Saved Sessions</h3>
              <p className="text-sm text-slate-500">
                Session cards with summaries of what you explored
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            {savedSessions.length ? (
              savedSessions.map((session, index) => (
                <FadeInCard key={session.id} delay={index * 0.05}>
                  <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4">
                    <p className="text-sm font-bold text-slate-800">{session.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{session.summary}</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {session.mentorName}
                    </p>
                  </div>
                </FadeInCard>
              ))
            ) : (
              <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4 text-sm text-slate-600">
                No sessions saved yet. Complete a mentor session and click “Save this session.”
              </div>
            )}
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
              <BriefcaseBusiness className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800">Career Shortlist</h3>
              <p className="text-sm text-slate-500">
                Careers you marked during your sessions
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {careerShortlist.length ? (
              careerShortlist.map((career) => (
                <span
                  key={career}
                  className="rounded-full bg-[#111827] px-4 py-2 text-sm font-semibold text-white"
                >
                  {career}
                </span>
              ))
            ) : (
              <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4 text-sm text-slate-600">
                No shortlisted careers yet. Add them from the mentor session reveal cards.
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <GlassCard className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800">Mentor Notifications</h3>
              <p className="text-sm text-slate-500">
                Session updates and new mentor insights triggered by your activity
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            {mentorNotifications.length ? (
              mentorNotifications.map((notification, index) => (
                <FadeInCard key={notification.id} delay={index * 0.05}>
                  <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-bold text-slate-800">{notification.title}</p>
                      {notification.unread ? (
                        <span className="rounded-full bg-[#111827] px-2.5 py-1 text-xs font-semibold text-white">
                          New
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{notification.detail}</p>
                  </div>
                </FadeInCard>
              ))
            ) : (
              <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4 text-sm text-slate-600">
                No mentor notifications yet. They’ll appear when sessions update or new mentor insights are generated.
              </div>
            )}
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
              <ChartNoAxesColumn className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800">Skill Progress Tracker</h3>
              <p className="text-sm text-slate-500">
                Readiness signals based on the activity you’ve logged in Aura
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <ProgressBar label="Clarity" value={skillProgress.clarity ?? 0} />
            <ProgressBar label="Career Readiness" value={skillProgress.readiness ?? 0} />
            <ProgressBar label="Networking" value={skillProgress.networking ?? 0} />
            <ProgressBar label="Execution" value={skillProgress.execution ?? 0} />
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-AuraPastels-cloud p-3 text-slate-700">
            <Clock3 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Activity Log</h3>
            <p className="text-sm text-slate-500">
              Timestamps of the actions you’ve taken across Aura
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4">
            <div className="flex items-center gap-2 text-slate-700">
              <Compass className="h-4 w-4" />
              <p className="text-sm font-semibold">Path actions</p>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-800">
              {activityLog.filter((item) => item.type === "path_selected").length}
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4">
            <div className="flex items-center gap-2 text-slate-700">
              <Bookmark className="h-4 w-4" />
              <p className="text-sm font-semibold">Saved sessions</p>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-800">{savedSessions.length}</p>
          </div>

          <div className="rounded-[1.5rem] bg-AuraPastels-cloud p-4">
            <div className="flex items-center gap-2 text-slate-700">
              <UserCircle2 className="h-4 w-4" />
              <p className="text-sm font-semibold">Logged activities</p>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-800">{activityLog.length}</p>
          </div>
        </div>
      </GlassCard>
    </section>
  );
}

export default ConnectPage;
