import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Bell,
  BookOpenCheck,
  Bot,
  BriefcaseBusiness,
  GraduationCap,
  LoaderCircle,
  Sparkles,
  Target,
} from "lucide-react";
import { sendAuraMessage } from "../lib/auraApi";
import { streamContent } from "../data/streamData";
import { GlassCard, SectionHeading } from "./shared";

const mentorConfigs = {
  post12: {
    id: "post12",
    label: "Post-12th Explorer",
    systemInstruction: `
You are Aura Mentor acting as a Broad Future Guide.
Help the student explore foundation choices, entrance exams, degrees, and interests after 12th.
Focus on curiosity, academic fit, and long-term possibilities.
Use simple, warm language and encourage exploration over pressure.
    `,
    mentorName: "Dr. Meera Kapoor",
    mentorRole: "Broad Future Guide",
    mentorBio:
      "Focuses on academic potential, entrance pathways, and helping students explore broad possibilities before locking into one lane.",
    intro:
      "You chose the Post-12th Explorer path. We'll look at interests, entrance choices, and strong starting options without rushing decisions.",
    icon: GraduationCap,
    quickReplies: ["Best entrance options?", "What degree fits me?", "I am confused after 12th"],
    skillFocus: {
      clarity: 18,
      readiness: 22,
      networking: 8,
      execution: 14,
    },
  },
  graduation: {
    id: "graduation",
    label: "Degree/Graduation Pro",
    systemInstruction: `
You are Aura Mentor acting as a Career Transition Specialist.
Help the student with specialization choices, internships, upskilling, networking, and job-market entry.
Focus on portfolio building, employability, and practical next steps.
Keep the advice motivating, specific, and industry-aware.
    `,
    mentorName: "Rahul Verma",
    mentorRole: "Career Transition Specialist",
    mentorBio:
      "Focuses on industry trends, portfolio proof, internships, and helping students move from degree work into employable opportunities.",
    intro:
      "You chose the Degree/Graduation Pro path. We'll focus on specialization, internships, skill proof, and stronger market readiness.",
    icon: BriefcaseBusiness,
    quickReplies: ["Best internship strategy?", "Which specialization is strongest?", "How do I enter the job market?"],
    skillFocus: {
      clarity: 20,
      readiness: 28,
      networking: 20,
      execution: 24,
    },
  },
};

const discoveryFlows = {
  post12: [
    {
      id: "interests",
      prompt:
        "Which subjects or activities are making you most curious right now?",
      quickReplies: ["Math and tech", "Biology and health", "Business and finance"],
      progress: 25,
    },
    {
      id: "pathway",
      prompt:
        "Would you rather explore entrance exams, degree options, or fast skill-building paths first?",
      quickReplies: ["Entrance exams", "Degree options", "Skill-building"],
      progress: 55,
    },
    {
      id: "support",
      prompt:
        "What kind of help do you need most at this stage: clarity, preparation, or confidence?",
      quickReplies: ["Clarity", "Preparation", "Confidence"],
      progress: 100,
    },
  ],
  graduation: [
    {
      id: "specialization",
      prompt:
        "Which direction are you leaning toward right now: specialization depth, internships, or job preparation?",
      quickReplies: ["Specialization", "Internships", "Job preparation"],
      progress: 25,
    },
    {
      id: "proof",
      prompt:
        "What feels weakest in your current profile: portfolio, experience, or networking?",
      quickReplies: ["Portfolio", "Experience", "Networking"],
      progress: 55,
    },
    {
      id: "goal",
      prompt:
        "What outcome matters most over the next 6 to 12 months?",
      quickReplies: ["Internship", "Specialized role", "Higher studies"],
      progress: 100,
    },
  ],
};

const surveyQuestions = {
  post12: [
    {
      id: "interest_zone",
      question: "What are you most interested in right now?",
      options: ["Engineering and tech", "Medical and health", "Business and finance"],
    },
    {
      id: "decision_style",
      question: "What do you need most after 12th?",
      options: ["Entrance exam clarity", "Best degree options", "Skills and future direction"],
    },
    {
      id: "goal",
      question: "What feels most important for your next step?",
      options: ["Choose the right course", "Understand exams", "Find a strong future career"],
    },
  ],
  graduation: [
    {
      id: "focus_area",
      question: "What are you focusing on during graduation?",
      options: ["Specialization", "Internships", "Job preparation"],
    },
    {
      id: "gap",
      question: "What feels weakest in your current profile?",
      options: ["Portfolio", "Experience", "Networking"],
    },
    {
      id: "next_goal",
      question: "What do you want most after graduation?",
      options: ["Job role", "Higher studies", "Industry-ready profile"],
    },
  ],
};

function buildInitialMessages(pathKey) {
  const mentor = mentorConfigs[pathKey];
  const steps = discoveryFlows[pathKey];

  return [
    {
      id: `intro-${pathKey}`,
      role: "assistant",
      content: mentor.intro,
    },
    {
      id: `step-${steps[0].id}`,
      role: "assistant",
      content: steps[0].prompt,
    },
  ];
}

function buildSessionSummary({ stream, mentor, userPath, messages }) {
  const userMessages = messages.filter((message) => message.role === "user");
  const latestUserInput = userMessages[userMessages.length - 1]?.content ?? "Initial exploration";

  return `${mentor.label}: ${stream} student explored ${userPath === "post12" ? "post-12th options" : "graduation strategy"} around "${latestUserInput}".`;
}

function PathSelector({ onSelect }) {
  return (
    <GlassCard className="overflow-hidden p-6 sm:p-8 lg:p-10">
      <SectionHeading
        eyebrow="Start Here"
        title="Choose your Aura path before the mentor session begins"
        description="Pick the path that matches where you are right now. Aura will switch mentor style, guidance logic, and session focus based on this choice."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {Object.values(mentorConfigs).map((path) => {
          const Icon = path.icon;

          return (
            <motion.button
              key={path.id}
              type="button"
              onClick={() => onSelect(path.id)}
              whileHover={{ y: -4 }}
              className="rounded-[1.9rem] border border-white/70 bg-AuraPastels-cloud p-6 text-left shadow-soft transition"
            >
              <div className="w-fit rounded-2xl bg-white p-3 text-slate-700 shadow-soft">
                <Icon className="h-5 w-5" />
              </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-800">
                  {path.id === "post12" ? "Post 12" : "Pursuing Graduation"}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{path.mentorBio}</p>
              </motion.button>
            );
          })}
        </div>
      </GlassCard>
    );
}

function SurveyPanel({ pathKey, onComplete }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [responses, setResponses] = useState([]);
  const questions = surveyQuestions[pathKey];
  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    setQuestionIndex(0);
    setResponses([]);
  }, [pathKey]);

  const handleSelect = (answer) => {
    const nextResponses = [
      ...responses,
      {
        id: currentQuestion.id,
        question: currentQuestion.question,
        answer,
      },
    ];

    if (questionIndex === questions.length - 1) {
      onComplete(nextResponses);
      return;
    }

    setResponses(nextResponses);
    setQuestionIndex((previous) => previous + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <GlassCard className="p-6 sm:p-8 lg:p-10">
        <SectionHeading
          eyebrow="Interest Survey"
          title={currentQuestion.question}
          description="Choose the option that feels closest to you. Aura will open a more helpful page after this short survey."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleSelect(option)}
              className="rounded-[1.7rem] border border-white/70 bg-AuraPastels-cloud p-5 text-left text-base font-semibold text-slate-700 shadow-soft transition hover:-translate-y-1 hover:bg-white"
            >
              {option}
            </button>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}

function MentorIdentity({ mentor }) {
  const Icon = mentor.icon;

  return (
    <GlassCard className="p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111827] text-white shadow-soft">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
            Mentor Persona
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">{mentor.mentorName}</h3>
          <p className="mt-1 text-sm font-semibold text-slate-500">{mentor.mentorRole}</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">{mentor.mentorBio}</p>
        </div>
      </div>
    </GlassCard>
  );
}

function ChatBubble({ role, content, mentor }) {
  const isAssistant = role === "assistant";
  const Icon = mentor.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-end gap-3 ${isAssistant ? "" : "justify-end"}`}
    >
      {isAssistant ? (
        <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#111827] text-white shadow-soft">
          <Icon className="h-5 w-5" />
        </div>
      ) : null}

      <div
        className={`max-w-[85%] rounded-[1.6rem] px-4 py-3 text-sm leading-6 shadow-soft sm:text-[15px] ${
          isAssistant
            ? "rounded-bl-md bg-gradient-to-br from-AuraPastels-sky to-AuraPastels-lilac/80 text-slate-700"
            : "rounded-br-md bg-white text-slate-700"
        }`}
      >
        {content}
      </div>
    </motion.div>
  );
}

function TypingIndicator({ mentor }) {
  const Icon = mentor.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex max-w-[85%] items-end gap-3"
    >
      <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#111827] text-white shadow-soft">
        <Icon className="h-5 w-5" />
      </div>
      <div className="rounded-[1.6rem] rounded-bl-md bg-AuraPastels-sky/80 px-4 py-3 shadow-soft">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span>{mentor.mentorName} is typing</span>
          <LoaderCircle className="h-4 w-4 animate-spin" />
        </div>
      </div>
    </motion.div>
  );
}

function CareerReveal({ stream, onShortlist, shortlist }) {
  const content = streamContent[stream];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-[1.75rem] bg-[#111827] px-5 py-4 text-white shadow-aura">
        <Sparkles className="h-5 w-5 text-AuraPastels-teal" />
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-white/70">Recommended Focus</p>
          <h3 className="text-lg font-bold">Career paths worth shortlisting</h3>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {content.careers.map((career, index) => {
          const isSaved = shortlist.includes(career.title);

          return (
            <motion.article
              key={career.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 * index }}
              className="rounded-[1.9rem] border border-white/60 bg-white/80 p-5 shadow-soft backdrop-blur-xl"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-AuraPastels-teal/70 p-3 text-slate-700">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <h4 className="text-xl font-bold text-slate-800">{career.title}</h4>
              <p className="mt-3 text-sm leading-6 text-slate-600">{career.fit}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{career.nextStep}</p>
              <button
                type="button"
                onClick={() => onShortlist(career.title)}
                className={`mt-5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isSaved
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-[#111827] text-white hover:bg-slate-800"
                }`}
              >
                {isSaved ? "Saved to shortlist" : "Add to shortlist"}
              </button>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

function ChatContainer({ user, stream, onUserUpdate, onNavigate }) {
  const pathKey = user.userPath;
  const mentor = mentorConfigs[pathKey];
  const steps = discoveryFlows[pathKey];
  const [messages, setMessages] = useState(() => (pathKey ? buildInitialMessages(pathKey) : []));
  const [inputValue, setInputValue] = useState("");
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [apiStatus, setApiStatus] = useState("idle");
  const [isSessionSaved, setIsSessionSaved] = useState(false);
  const messageListRef = useRef(null);

  const activeStep = pathKey ? steps[currentStepIndex] : null;
  const progressValue = activeStep?.progress ?? 0;
  const isRevealVisible = pathKey ? currentStepIndex >= steps.length : false;

  const shortlist = useMemo(() => user.careerShortlist ?? [], [user.careerShortlist]);
  const MentorAvatarIcon = mentor?.icon ?? Bot;
  const hasCompletedSurvey = (user.surveyResponses ?? []).length > 0;

  useEffect(() => {
    if (!pathKey) {
      setMessages([]);
      setCurrentStepIndex(0);
      setInputValue("");
      setIsSessionSaved(false);
      return;
    }

    setMessages(buildInitialMessages(pathKey));
    setCurrentStepIndex(0);
    setInputValue("");
    setIsSessionSaved(false);
  }, [pathKey]);

  useEffect(() => {
    const container = messageListRef.current;

    if (!container) {
      return;
    }

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping, isRevealVisible]);

  const updateProfile = (updater) => {
    onUserUpdate((previous) => {
      const nextState = typeof updater === "function" ? updater(previous) : updater;

      return {
        ...previous,
        ...nextState,
      };
    });
  };

  const logActivity = (type, detail) => ({
    id: `${type}-${Date.now()}`,
    type,
    detail,
    timestamp: new Date().toISOString(),
  });

  const pushNotification = (title, detail) => ({
    id: `notification-${Date.now()}`,
    title,
    detail,
    unread: true,
    timestamp: new Date().toISOString(),
  });

  const handleSelectPath = (nextPath) => {
    const selectedMentor = mentorConfigs[nextPath];

    updateProfile((previous) => ({
      userPath: nextPath,
      surveyResponses: [],
      mentorNotifications: [
        pushNotification(
          "Mentor insight ready",
          `${selectedMentor.mentorName} is now guiding your ${selectedMentor.label} journey.`,
        ),
        ...(previous.mentorNotifications ?? []),
      ],
      activityLog: [
        logActivity("path_selected", selectedMentor.label),
        ...(previous.activityLog ?? []),
      ],
      skillProgress: {
        ...(previous.skillProgress ?? { clarity: 10, readiness: 10, networking: 10, execution: 10 }),
        ...selectedMentor.skillFocus,
      },
    }));
  };

  const handleSurveyComplete = (responses) => {
    updateProfile((previous) => ({
      surveyResponses: responses,
      mentorNotifications: [
        pushNotification(
          "Helpful page ready",
          `Aura prepared a helpful page based on your ${previous.userPath === "graduation" ? "graduation" : "post-12th"} survey answers.`,
        ),
        ...(previous.mentorNotifications ?? []),
      ],
      activityLog: [
        logActivity("survey_completed", responses.map((item) => item.answer).join(", ")),
        ...(previous.activityLog ?? []),
      ],
      skillProgress: {
        ...(previous.skillProgress ?? {}),
        clarity: Math.min((previous.skillProgress?.clarity ?? 0) + 14, 100),
        readiness: Math.min((previous.skillProgress?.readiness ?? 0) + 8, 100),
      },
    }));

    setTimeout(() => {
      onNavigate("helpful");
    }, 300);
  };

  const queueAuraResponse = async (conversationSnapshot, stepIndex) => {
    setIsTyping(true);
    setApiStatus("idle");
    let apiReply = "";

    try {
      const response = await sendAuraMessage({
        conversation: conversationSnapshot,
        systemMessage: mentor.systemInstruction,
      });
      apiReply = response.reply ?? "";
      setApiStatus("connected");
    } catch (error) {
      console.error("Aura API request failed:", error);
      setApiStatus("offline");
    }

    setTimeout(() => {
      setIsTyping(false);

      const nextIndex = stepIndex + 1;

      if (nextIndex < steps.length) {
        setMessages((previous) => [
          ...previous,
          ...(apiReply
            ? [
                {
                  id: `reflection-${Date.now()}`,
                  role: "assistant",
                  content: apiReply,
                },
              ]
            : []),
          {
            id: `step-${steps[nextIndex].id}`,
            role: "assistant",
            content: steps[nextIndex].prompt,
          },
        ]);
      } else {
        setMessages((previous) => [
          ...previous,
          ...(apiReply
            ? [
                {
                  id: `reflection-${Date.now()}`,
                  role: "assistant",
                  content: apiReply,
                },
              ]
            : []),
          {
            id: `reveal-message-${Date.now()}`,
            role: "assistant",
            content:
              "You've given me enough signal to suggest focused next moves. I also highlighted paths you can shortlist below.",
          },
        ]);

        updateProfile((previous) => ({
          mentorNotifications: [
            pushNotification(
              "Session updated",
              `${mentor.mentorName} generated a new mentor insight for your ${stream} profile.`,
            ),
            ...(previous.mentorNotifications ?? []),
          ],
          activityLog: [
            logActivity("mentor_insight", `${mentor.label} session completed`),
            ...(previous.activityLog ?? []),
          ],
          skillProgress: {
            ...(previous.skillProgress ?? {}),
            clarity: Math.min((previous.skillProgress?.clarity ?? 0) + 12, 100),
            readiness: Math.min((previous.skillProgress?.readiness ?? 0) + 10, 100),
            execution: Math.min((previous.skillProgress?.execution ?? 0) + 8, 100),
          },
        }));
      }

      setCurrentStepIndex(nextIndex);
    }, 850);
  };

  const submitMessage = (messageText) => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || currentStepIndex >= steps.length || isTyping) {
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmedMessage,
    };
    const nextConversation = [...messages, userMessage];

    setMessages(nextConversation);
    setInputValue("");

    updateProfile((previous) => ({
      activityLog: [
        logActivity("chat_message", trimmedMessage),
        ...(previous.activityLog ?? []),
      ],
    }));

    queueAuraResponse(nextConversation, currentStepIndex);
  };

  const saveSession = () => {
    if (isSessionSaved) {
      return;
    }

    const summary = buildSessionSummary({
      stream,
      mentor,
      userPath: pathKey,
      messages,
    });

    updateProfile((previous) => ({
      savedSessions: [
        {
          id: `session-${Date.now()}`,
          title: `Session ${((previous.savedSessions?.length ?? 0) + 1).toString()}: ${mentor.label}`,
          summary,
          mentorName: mentor.mentorName,
          timestamp: new Date().toISOString(),
        },
        ...(previous.savedSessions ?? []),
      ],
      mentorNotifications: [
        pushNotification("Session saved", summary),
        ...(previous.mentorNotifications ?? []),
      ],
      activityLog: [
        logActivity("session_saved", summary),
        ...(previous.activityLog ?? []),
      ],
      skillProgress: {
        ...(previous.skillProgress ?? {}),
        readiness: Math.min((previous.skillProgress?.readiness ?? 0) + 10, 100),
        execution: Math.min((previous.skillProgress?.execution ?? 0) + 6, 100),
      },
    }));

    setIsSessionSaved(true);
  };

  const handleShortlist = (careerTitle) => {
    if (shortlist.includes(careerTitle)) {
      return;
    }

    updateProfile((previous) => ({
      careerShortlist: [careerTitle, ...(previous.careerShortlist ?? [])],
      mentorNotifications: [
        pushNotification("Career shortlisted", `${careerTitle} was added to your watchlist.`),
        ...(previous.mentorNotifications ?? []),
      ],
      activityLog: [
        logActivity("career_shortlisted", careerTitle),
        ...(previous.activityLog ?? []),
      ],
      skillProgress: {
        ...(previous.skillProgress ?? {}),
        clarity: Math.min((previous.skillProgress?.clarity ?? 0) + 6, 100),
      },
    }));
  };

  if (!pathKey) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <PathSelector onSelect={handleSelectPath} />
      </motion.div>
    );
  }

  if (!hasCompletedSurvey) {
    return <SurveyPanel pathKey={pathKey} onComplete={handleSurveyComplete} />;
  }

  return (
    <motion.section
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="space-y-6"
    >
      <MentorIdentity mentor={mentor} />

      <section className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="order-2 space-y-4 lg:order-1">
          <div className="rounded-4xl border border-white/60 bg-white/75 p-5 shadow-soft backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
              Session Progress
            </p>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200/70">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progressValue, 100)}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-AuraPastels-glow via-AuraPastels-iris to-AuraPastels-teal shadow-[0_0_22px_rgba(139,140,248,0.45)]"
              />
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Aura is tailoring your guidance as a {mentor.mentorRole.toLowerCase()} for the{" "}
              {mentor.label} path.
            </p>
          </div>

          {isRevealVisible ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={saveSession}
                className={`w-full rounded-full px-5 py-3 text-sm font-semibold transition ${
                  isSessionSaved
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-[#111827] text-white hover:bg-slate-800"
                }`}
              >
                {isSessionSaved ? "Session saved in My Activity" : "Save this session"}
              </button>

              <CareerReveal
                stream={stream}
                shortlist={shortlist}
                onShortlist={handleShortlist}
              />
            </div>
          ) : null}
        </aside>

        <div className="order-1 rounded-[2rem] border border-white/60 bg-white/70 shadow-aura backdrop-blur-xl lg:order-2">
          <div className="border-b border-slate-200/70 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#111827] text-white">
                  <MentorAvatarIcon className="h-5 w-5" />
                </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">{mentor.mentorName}</h2>
                <p className="text-sm text-slate-500">{mentor.mentorRole}</p>
                {apiStatus === "offline" ? (
                  <p className="mt-1 text-xs text-amber-600">
                    Demo mode: using local reflections until `/api/aura-chat` is connected.
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="flex h-[72vh] min-h-[480px] flex-col sm:min-h-[560px] sm:max-h-[760px]">
            <div
              ref={messageListRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6"
            >
              {messages.map((message) => (
                <ChatBubble
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  mentor={mentor}
                />
              ))}

              <AnimatePresence>{isTyping ? <TypingIndicator mentor={mentor} /> : null}</AnimatePresence>
            </div>

            {activeStep && !isRevealVisible ? (
              <div className="border-t border-slate-200/70 px-4 py-4 sm:px-6">
                <div className="mb-3 flex flex-wrap gap-2">
                  {activeStep.quickReplies.map((reply) => (
                    <button
                      key={reply}
                      type="button"
                      onClick={() => submitMessage(reply)}
                      disabled={isTyping}
                      className="rounded-full border border-white/80 bg-AuraPastels-cloud px-4 py-2 text-sm font-semibold text-slate-600 shadow-soft transition hover:-translate-y-0.5 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {reply}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    submitMessage(inputValue);
                  }}
                  className="flex items-center gap-3 rounded-full border border-white/70 bg-white px-3 py-2 shadow-soft"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    placeholder="Type your question or doubt..."
                    disabled={isTyping}
                    className="w-full bg-transparent px-2 text-sm text-slate-700 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
                  />
                  <button
                    type="submit"
                    disabled={isTyping}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111827] text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                    aria-label="Send message"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="border-t border-slate-200/70 px-4 py-5 text-sm text-slate-500 sm:px-6">
                Session complete. Save it to My Activity, shortlist careers, or switch stream for a new session.
              </div>
            )}
          </div>
        </div>
      </section>
    </motion.section>
  );
}

export default ChatContainer;
