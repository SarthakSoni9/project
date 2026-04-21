export const journeyOptions = [
  {
    id: "career",
    label: "Career Guidance",
    shortLabel: "Career",
    description: "For students exploring careers, skills, internships, and long-term growth.",
  },
  {
    id: "after12",
    label: "After 12th Guidance",
    shortLabel: "After 12th",
    description: "For students choosing courses, colleges, entrance paths, and next steps.",
  },
];

export const journeyContent = {
  career: {
    heroBadge: "Interactive guidance for career exploration",
    heroTitle:
      "Help students explore careers, build confidence, and choose smarter next steps.",
    heroDescription:
      "Students can compare career paths, attend skill-building sessions, talk to mentors, and understand how interests connect to real opportunities.",
    heroPrimaryCta: "Explore career guidance",
    heroSecondaryCta: "Meet mentors",
    highlightTitle: "Career Launch Sprint",
    highlightDescription:
      "A guided series on choosing a direction, building proof of skills, and preparing for internships and early opportunities.",
    stats: [
      { label: "Career sessions this week", value: "18" },
      { label: "Mentors available today", value: "24" },
      { label: "Students building plans", value: "2.4k" },
    ],
    spotlightMoments: [
      "Explore career guidance sessions without digging through random notices.",
      "Find industry events, fairs, and networking opportunities in one place.",
      "Book time with mentors who can guide your next academic or career move.",
    ],
    pathGuides: [
      {
        eyebrow: "Career exploration",
        title: "Compare paths that fit you",
        description:
          "Understand roles across tech, business, design, healthcare, law, media, and public service before committing.",
      },
      {
        eyebrow: "Skill-building",
        title: "Know what to build next",
        description:
          "See which projects, certifications, internships, and habits can strengthen your profile for each path.",
      },
      {
        eyebrow: "Action roadmap",
        title: "Move from confusion to momentum",
        description:
          "Turn broad interests into a practical next-step plan with sessions, mentors, and real opportunities.",
      },
    ],
    decisionSteps: [
      {
        title: "Start with your interests",
        detail:
          "Choose areas you enjoy, subjects you perform well in, and work styles that feel natural to you.",
      },
      {
        title: "Compare real career options",
        detail:
          "See what different roles actually involve, what skills they need, and what growth they offer.",
      },
      {
        title: "Build a focused plan",
        detail:
          "Join the right sessions, speak with a mentor, and begin building proof through projects and experience.",
      },
    ],
  },
  after12: {
    heroBadge: "Career guidance for students after 12th",
    heroTitle:
      "Help confused students choose the right career path, college, and next step after 12th.",
    heroDescription:
      "Students who are unsure after school can compare courses, colleges, entrance paths, and future careers before making a high-pressure decision.",
    heroPrimaryCta: "Explore after-12th guidance",
    heroSecondaryCta: "Talk to a mentor",
    highlightTitle: "After 12th Decision Sprint",
    highlightDescription:
      "A focused guidance series on shortlisting courses, comparing colleges, planning admissions, and choosing with more clarity.",
    stats: [
      { label: "After-12th sessions this week", value: "18" },
      { label: "College and career mentors", value: "24" },
      { label: "Students building plans", value: "2.4k" },
    ],
    spotlightMoments: [
      "Understand what to do after 12th with clearer career and college guidance.",
      "Compare courses, colleges, and future options in one student-friendly place.",
      "Book time with mentors who can guide your next academic or career move.",
    ],
    pathGuides: [
      {
        eyebrow: "Course planning",
        title: "Choose the right course",
        description:
          "Compare degrees like BTech, BBA, BCA, BA, BCom, Design, Law, and more based on interests and long-term fit.",
      },
      {
        eyebrow: "College guidance",
        title: "Understand college options",
        description:
          "Think about college quality, fees, location, placements, faculty, campus environment, and future opportunities.",
      },
      {
        eyebrow: "Action roadmap",
        title: "Plan the next steps",
        description:
          "Get clarity on entrance exams, applications, scholarships, financial planning, and the skills to build alongside academics.",
      },
    ],
    decisionSteps: [
      {
        title: "Understand your stream and interests",
        detail:
          "Look at your subjects, strengths, personality, and what kind of future work actually excites you.",
      },
      {
        title: "Compare colleges and courses carefully",
        detail:
          "Do not choose only by name. Compare course quality, costs, city, placement support, and career flexibility.",
      },
      {
        title: "Make a practical admission plan",
        detail:
          "Track applications, entrance exams, scholarships, deadlines, and backup options so decisions feel less overwhelming.",
      },
    ],
  },
};

export const seminarsByJourney = {
  career: [
    {
      title: "Choosing Between Tech, Product, and Data Careers",
      time: "Monday, 10:00 AM",
      host: "Dr. Meera Kapoor",
      seats: "42 seats left",
      tag: "Career Clarity",
      focus:
        "Compare software, data, AI, and product roles before choosing your next skill track.",
    },
    {
      title: "How to Prepare for Internships",
      time: "Tuesday, 1:30 PM",
      host: "Arjun Malhotra",
      seats: "18 seats left",
      tag: "Placement Prep",
      focus:
        "Learn what companies look for in resumes, projects, communication, and interview readiness.",
    },
    {
      title: "Building a Portfolio That Gets Noticed",
      time: "Wednesday, 4:00 PM",
      host: "Prof. Nisha Rao",
      seats: "65 seats left",
      tag: "Portfolio Lab",
      focus:
        "Turn coursework and side projects into proof that supports design, product, and creative applications.",
    },
    {
      title: "Communication Skills for Career Growth",
      time: "Friday, 11:00 AM",
      host: "Ishita Sen",
      seats: "27 seats left",
      tag: "Soft Skills",
      focus:
        "Practice speaking, presenting, and confidence-building for interviews, teamwork, and leadership.",
    },
  ],
  after12: [
    {
      title: "What to Do After 12th if You Feel Confused",
      time: "Monday, 10:00 AM",
      host: "Dr. Meera Kapoor",
      seats: "42 seats left",
      tag: "After 12th",
      focus:
        "Understand how to shortlist careers based on interests, strengths, and subjects instead of outside pressure.",
    },
    {
      title: "How to Choose the Right College",
      time: "Tuesday, 1:30 PM",
      host: "Arjun Malhotra",
      seats: "18 seats left",
      tag: "College Choice",
      focus:
        "Learn how to compare colleges by course quality, costs, location, placement support, and future opportunities.",
    },
    {
      title: "Best Career Paths by Interest Area",
      time: "Wednesday, 4:00 PM",
      host: "Prof. Nisha Rao",
      seats: "65 seats left",
      tag: "Career Mapping",
      focus:
        "Explore paths in engineering, business, design, healthcare, law, media, and public service with clearer comparisons.",
    },
    {
      title: "Entrance Exams, Scholarships, and Planning Ahead",
      time: "Friday, 11:00 AM",
      host: "Ishita Sen",
      seats: "27 seats left",
      tag: "Next Steps",
      focus:
        "Get a practical roadmap for applications, entrance exams, financial planning, and early preparation.",
    },
  ],
};

export const eventsByJourney = {
  career: [
    {
      title: "Career Fair 2026",
      date: "April 24",
      location: "Main Auditorium",
      description:
        "Meet recruiters, alumni, and industry guests to explore internships and first-job opportunities.",
    },
    {
      title: "Mentor Talk Series",
      date: "April 26",
      location: "Hall B",
      description:
        "Guidance mentors share advice on higher studies, placements, and building a smart career roadmap.",
    },
    {
      title: "Internship Networking Night",
      date: "April 30",
      location: "Open Courtyard",
      description:
        "Talk to seniors and alumni about internships, projects, referrals, and early-career mistakes to avoid.",
    },
  ],
  after12: [
    {
      title: "After 12th Career Expo",
      date: "April 24",
      location: "Main Auditorium",
      description:
        "Meet counselors, college representatives, alumni, and professionals to compare paths before choosing a degree.",
    },
    {
      title: "College Decision Workshop",
      date: "April 26",
      location: "Hall B",
      description:
        "A practical session on how to shortlist colleges, avoid common mistakes, and make smarter admission decisions.",
    },
    {
      title: "Parents and Students Guidance Evening",
      date: "April 30",
      location: "Open Courtyard",
      description:
        "An open discussion for families and students about courses, careers, job realities, and decision-making after 12th.",
    },
  ],
};

export const mentorsByJourney = {
  career: [
    {
      name: "Dr. Meera Kapoor",
      department: "Computer Science",
      specialty: "Career mapping for tech students, AI roles, research options",
      availability: "Today, 3:00 PM to 5:00 PM",
      support:
        "Best for students choosing between coding, data, research, and product paths.",
    },
    {
      name: "Prof. Nisha Rao",
      department: "Design and Media",
      specialty: "Portfolio reviews, design careers, creative industry guidance",
      availability: "Tomorrow, 11:00 AM to 1:00 PM",
      support:
        "Best for students preparing portfolios, internships, and creative applications.",
    },
    {
      name: "Rahul Verma",
      department: "Business and Entrepreneurship",
      specialty: "Startup careers, business roles, product strategy mentoring",
      availability: "Thursday, 2:30 PM to 4:30 PM",
      support:
        "Best for students interested in entrepreneurship, consulting, and product careers.",
    },
  ],
  after12: [
    {
      name: "Dr. Meera Kapoor",
      department: "Computer Science",
      specialty: "After-12th planning, tech careers, degree selection, future-ready skills",
      availability: "Today, 3:00 PM to 5:00 PM",
      support:
        "Best for students confused between engineering, BCA, data fields, and technical career options.",
    },
    {
      name: "Prof. Nisha Rao",
      department: "Design and Media",
      specialty:
        "Creative careers, portfolio-building, design and media education guidance",
      availability: "Tomorrow, 11:00 AM to 1:00 PM",
      support:
        "Best for students considering design, animation, media, fashion, or other creative college paths.",
    },
    {
      name: "Rahul Verma",
      department: "Business and Entrepreneurship",
      specialty:
        "Business degrees, entrepreneurship, management careers, college decision support",
      availability: "Thursday, 2:30 PM to 4:30 PM",
      support:
        "Best for students exploring BBA, BCom, startups, management, consulting, and commerce-linked careers.",
    },
  ],
};

export const discussionChannelsByJourney = {
  career: [
    {
      title: "Career Questions",
      detail:
        "Ask about career paths, skills, internships, projects, and what steps make sense next.",
    },
    {
      title: "Guidance Circles",
      detail:
        "Discuss sessions, share takeaways, and compare what different students are learning about careers.",
    },
    {
      title: "Opportunity Board",
      detail:
        "Share internships, competitions, bootcamps, fellowships, and skill-building opportunities.",
    },
  ],
  after12: [
    {
      title: "After 12th Questions",
      detail:
        "Ask about courses after 12th, college choices, careers, and what path might suit you best.",
    },
    {
      title: "College Guidance Circles",
      detail:
        "Discuss doubts, share session takeaways, and compare experiences with courses and colleges.",
    },
    {
      title: "Exam and Scholarship Board",
      detail:
        "Share entrance exam updates, scholarship alerts, bootcamps, and useful opportunities.",
    },
  ],
};

export const supportTilesByJourney = {
  career: [
    {
      title: "Mentor inbox",
      description:
        "Let students send career questions before a mentorship session so advice can be focused and useful.",
    },
    {
      title: "Peer guidance groups",
      description:
        "Create focused groups for placements, coding, higher studies, portfolios, and career exploration.",
    },
    {
      title: "Career notes and action plans",
      description:
        "Save session takeaways, internship deadlines, mentor advice, and personal next steps in one place.",
    },
  ],
  after12: [
    {
      title: "Mentor inbox",
      description:
        "Let students send course and college questions before speaking to a mentor, so the session starts with clarity.",
    },
    {
      title: "Student guidance groups",
      description:
        "Create groups for PCM, PCB, Commerce, Arts, design, law, and college application support.",
    },
    {
      title: "College notes and action plans",
      description:
        "Save shortlists, entrance dates, scholarship notes, mentor suggestions, and backup plans in one place.",
    },
  ],
};
