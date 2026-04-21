import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CalendarDays, Compass, Menu, MessageSquareText, UsersRound, X } from "lucide-react";
import HomePage from "./components/HomePage";
import CareerRoadmapPage from "./components/CareerRoadmapPage";
import HelpfulPage from "./components/HelpfulPage";
import SeminarsPage from "./components/SeminarsPage";
import EventsPage from "./components/EventsPage";
import TeachersPage from "./components/TeachersPage";
import ConnectPage from "./components/ConnectPage";
import { streamOptions } from "./data/streamData";
import { getStoredUser, persistUser } from "./lib/authApi";

const navigationItems = [
  { id: "home", label: "Home", icon: Compass },
  { id: "quiz", label: "Career Quiz", icon: Brain },
  { id: "helpful", label: "Helpful", icon: Lightbulb },
  { id: "roadmap", label: "Roadmap", icon: Target },
  { id: "seminars", label: "Sessions", icon: Bell },
  { id: "teachers", label: "Mentors", icon: UsersRound },
  { id: "connect", label: "Activity", icon: MessageSquareText },
];

const pageComponents = {
  home: HomePage,
  quiz: QuizEngine,
  helpful: HelpfulPage,
  roadmap: CareerRoadmapPage,
  seminars: SeminarsPage,
  events: EventsPage,
  teachers: TeachersPage,
  connect: ConnectPage,
};

const defaultUser = {
  id: "local-student",
  fullName: "Aura Student",
  username: "aura_student",
  stream: "PCM",
  userPath: "",
  savedSessions: [],
  careerShortlist: [],
  mentorNotifications: [],
  activityLog: [],
  surveyResponses: [],
  skillProgress: {
    clarity: 12,
    readiness: 12,
    networking: 10,
    execution: 10,
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const defaultRoute = "home";

function normalizeRoute(route = "") {
  if (route === "dashboard") {
    return "home";
  }

  return route;
}

function getPageFromHash() {
  const hashValue = window.location.hash.replace("#", "");
  const normalizedRoute = normalizeRoute(hashValue);

  return pageComponents[normalizedRoute] ? normalizedRoute : defaultRoute;
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => getPageFromHash());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => getStoredUser() ?? defaultUser);
  const [isStreamSaving, setIsStreamSaving] = useState(false);
  const unreadNotifications = (currentUser.mentorNotifications ?? []).filter(
    (item) => item.unread,
  ).length;

  useEffect(() => {
    persistUser(currentUser);
  }, [currentUser]);

  useEffect(() => {
    const syncPageWithHash = () => {
      setCurrentPage(getPageFromHash());
    };

    window.addEventListener("hashchange", syncPageWithHash);
    return () => window.removeEventListener("hashchange", syncPageWithHash);
  }, []);

  const handleNavigate = (pageId) => {
    const normalizedRoute = normalizeRoute(pageId);
    window.location.hash = normalizedRoute;
    setCurrentPage(normalizedRoute);
    setIsMobileMenuOpen(false);
  };

  const handleStreamChange = async (nextStream) => {
    if (nextStream === currentUser.stream) {
      return;
    }

    setIsStreamSaving(true);

    setCurrentUser((previous) => ({
      ...previous,
      stream: nextStream,
      updatedAt: new Date().toISOString(),
    }));

    setTimeout(() => {
      setIsStreamSaving(false);
    }, 200);
  };

  const handleUserUpdate = (updater) => {
    setCurrentUser((previous) => {
      const baseUser = previous ?? defaultUser;
      const nextState = typeof updater === "function" ? updater(baseUser) : updater;

      return {
        ...baseUser,
        ...nextState,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const ActivePage = pageComponents[currentPage];

  return (
    <main className="min-h-screen bg-campus-gradient text-AuraPastels-ink">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-40 rounded-[2rem] border border-white/60 bg-white/80 px-4 py-4 shadow-aura backdrop-blur-xl sm:px-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleNavigate("home")}
                className="flex items-center gap-3 text-left"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-AuraPastels-glow to-AuraPastels-teal text-white shadow-soft">
                  <Compass className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-slate-500">
                    Career Guidance
                  </p>
                  <h1 className="text-lg font-extrabold text-slate-800 sm:text-xl">
                    Student Success Hub
                  </h1>
                </div>
              </button>

              <nav className="hidden items-center gap-2 lg:flex">
                {navigationItems.map(({ id, label, icon: Icon }) => {
                  const isActive = currentPage === id;

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleNavigate(id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? "bg-slate-900 text-white shadow-soft"
                          : "bg-white/75 text-slate-600 hover:-translate-y-0.5 hover:bg-AuraPastels-cloud"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </button>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNavigate("connect")}
                  className="relative hidden h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-slate-700 shadow-soft lg:flex"
                  aria-label="Open notifications"
                >
                  <Bell className="h-5 w-5" />
                  {unreadNotifications ? (
                    <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#111827] px-1.5 text-xs font-bold text-white">
                      {unreadNotifications}
                    </span>
                  ) : null}
                </button>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen((previous) => !previous)}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-slate-700 shadow-soft lg:hidden"
                  aria-label="Toggle navigation"
                >
                  {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-slate-500">
                  Student Profile
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {currentUser.fullName} ({currentUser.username}) is exploring stream-based
                  guidance directly from the home page.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="text-sm font-semibold text-slate-600">
                  Stream
                  <select
                    value={currentUser.stream}
                    onChange={(event) => handleStreamChange(event.target.value)}
                    disabled={isStreamSaving}
                    className="ml-3 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none disabled:cursor-not-allowed"
                  >
                    {streamOptions.map((stream) => (
                      <option key={stream} value={stream}>
                        {stream}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="rounded-full bg-AuraPastels-cloud px-4 py-2 text-sm font-semibold text-slate-600">
                  {isStreamSaving ? "Updating stream..." : `Current stream: ${currentUser.stream}`}
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 grid gap-2 lg:hidden"
              >
                {navigationItems.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold ${
                      currentPage === id
                        ? "bg-slate-900 text-white"
                        : "bg-white/75 text-slate-700"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${currentUser.stream}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="py-6"
          >
            <ActivePage
              stream={currentUser.stream}
              user={currentUser}
              onNavigate={handleNavigate}
              onUserUpdate={handleUserUpdate}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}

export default App;
