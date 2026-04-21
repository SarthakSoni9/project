export const streamOptions = ["PCM", "PCB", "Commerce", "Arts", "Humanities", "Vocational"];

export const streamContent = {
  PCM: {
    badge: "STEM exploration for PCM students",
    headline: "Build a future around mathematics, problem solving, and technology.",
    summary:
      "Your dashboard focuses on analytical careers that grow from Physics, Chemistry, and Mathematics foundations.",
    careers: [
      {
        title: "Software Engineer",
        fit: "Best for students who enjoy logic, coding, and building digital products.",
        nextStep: "Start with programming projects, DSA practice, and problem-solving contests.",
      },
      {
        title: "Mechanical or Civil Engineer",
        fit: "Strong match if you like applied physics, machines, design systems, or infrastructure.",
        nextStep: "Explore CAD tools, engineering basics, and entrance-exam preparation.",
      },
      {
        title: "Data Analyst",
        fit: "Useful for students who like maths, patterns, and making decisions from numbers.",
        nextStep: "Practice Excel, statistics, Python, and real-world dashboard projects.",
      },
    ],
    sessions: [
      "Engineering entrance strategy workshop",
      "Intro to coding, AI, and app development",
      "Math-driven careers beyond traditional engineering",
    ],
    mentors: ["Engineering mentor", "Coding coach", "Data careers advisor"],
    futureDemand: {
      bestFitTitle: "Best future-facing path",
      bestFit: "AI, software, data, and automation-linked engineering roles",
      demandNote:
        "PCM students are especially well placed for future demand because maths and technical problem-solving remain central to fast-growing industries.",
      hotRoles: ["AI Engineer", "Data Scientist", "Robotics Engineer"],
    },
    roadmap: {
      post12th: [
        {
          title: "Choose your first launch track",
          detail:
            "Shortlist JEE-style entrance prep, coding bootcamps, diploma engineering, or applied mathematics certificate programs.",
        },
        {
          title: "Build technical proof",
          detail:
            "Start Python, web development, CAD, robotics, or electronics mini-projects that show practical skill early.",
        },
        {
          title: "Pick an immediate next step",
          detail:
            "Move into diploma programs, certification pathways, or entrance-driven college admissions based on your score and interest.",
        },
      ],
      graduation: [
        {
          title: "Select a degree specialization",
          detail:
            "Choose BTech, BSc, BCA, or related degrees with focus areas like AI, software, mechanical, civil, or data science.",
        },
        {
          title: "Use college years strategically",
          detail:
            "Layer internships, hackathons, research projects, and open-source work during graduation to sharpen your profile.",
        },
        {
          title: "Advance after graduation",
          detail:
            "Target MTech, MS, MBA Tech, or job roles such as software engineer, analyst, product associate, or design engineer.",
        },
      ],
    },
  },
  PCB: {
    badge: "Healthcare and life sciences guidance",
    headline: "Explore paths centered on biology, care, research, and medical impact.",
    summary:
      "Your suggestions stay aligned with Biology-based routes, healthcare careers, and research-focused opportunities.",
    careers: [
      {
        title: "Doctor",
        fit: "Ideal for students committed to patient care, science depth, and long-term study.",
        nextStep: "Prepare for NEET-style pathways, clinical exposure, and disciplined study plans.",
      },
      {
        title: "Pharmacist",
        fit: "A great path if you enjoy chemistry, medicine systems, and health support roles.",
        nextStep: "Explore pharmacy programs, lab foundations, and drug-safety fundamentals.",
      },
      {
        title: "Biotech Researcher",
        fit: "Strong option for students drawn to labs, genetics, innovation, and scientific discovery.",
        nextStep: "Build research curiosity through biology projects and science competitions.",
      },
    ],
    sessions: [
      "Medical careers and entrance roadmap",
      "Life sciences and biotech opportunities",
      "Clinical vs research career comparison",
    ],
    mentors: ["Medical entrance mentor", "Biology faculty guide", "Healthcare careers counselor"],
    futureDemand: {
      bestFitTitle: "Best future-facing path",
      bestFit: "Healthcare, biotech, diagnostics, and research-led careers",
      demandNote:
        "PCB stays strong because healthcare demand, biotech innovation, and preventive medicine are expected to keep growing.",
      hotRoles: ["Clinical Specialist", "Biotech Researcher", "Public Health Analyst"],
    },
    roadmap: {
      post12th: [
        {
          title: "Decide your healthcare entry route",
          detail:
            "Compare NEET-style medical preparation, paramedical diplomas, pharmacy pathways, nursing, and allied health certifications.",
        },
        {
          title: "Strengthen biology-focused readiness",
          detail:
            "Build subject mastery, anatomy basics, lab awareness, and disciplined exam prep habits right after school.",
        },
        {
          title: "Enter a practical first program",
          detail:
            "Take the route that fits your score and timeline, from direct healthcare diplomas to entrance-based admission tracks.",
        },
      ],
      graduation: [
        {
          title: "Choose a degree pathway",
          detail:
            "Select MBBS, BDS, BPharm, BSc Nursing, Biotechnology, Microbiology, or other life-science specializations.",
        },
        {
          title: "Add field experience during college",
          detail:
            "Pursue hospital observations, laboratory internships, research assistance, and health outreach experiences.",
        },
        {
          title: "Plan higher studies or roles",
          detail:
            "Move toward MD/MS, MPharm, MSc, public health, clinical research, or roles in care delivery, pharma, and biotech.",
        },
      ],
    },
  },
  Commerce: {
    badge: "Business, finance, and enterprise guidance",
    headline: "Turn financial awareness, analysis, and communication into career direction.",
    summary:
      "Your dashboard focuses on commerce-linked careers in finance, business operations, and entrepreneurship.",
    careers: [
      {
        title: "Chartered Accountant",
        fit: "Great for students who enjoy numbers, compliance, structure, and financial clarity.",
        nextStep: "Plan for accountancy foundations, taxation basics, and audit-oriented learning.",
      },
      {
        title: "Financial Analyst",
        fit: "A strong route if you like markets, forecasting, and data-backed decision making.",
        nextStep: "Build Excel, business maths, and financial modeling skills.",
      },
      {
        title: "Entrepreneur or Business Manager",
        fit: "Well suited to students interested in growth, strategy, and leading projects or teams.",
        nextStep: "Explore startup case studies, communication, and business-plan building.",
      },
    ],
    sessions: [
      "CA, CS, CMA and finance career comparison",
      "Business analytics and management pathways",
      "Startup readiness for commerce students",
    ],
    mentors: ["Finance mentor", "Business strategy guide", "Entrepreneurship coach"],
    futureDemand: {
      bestFitTitle: "Best future-facing path",
      bestFit: "Finance, analytics, fintech, and business strategy roles",
      demandNote:
        "Commerce has a strong future in digital finance, consulting, analytics, and startup ecosystems where business understanding matters.",
      hotRoles: ["Financial Analyst", "Business Analyst", "Fintech Operations Specialist"],
    },
    roadmap: {
      post12th: [
        {
          title: "Start with industry-ready basics",
          detail:
            "Explore Tally, GST, Excel, bookkeeping, stock market basics, and short certifications in finance or business operations.",
        },
        {
          title: "Pick an entrance or professional route",
          detail:
            "Prepare for BBA/BCom entrance exams or early-stage pathways like CA Foundation, CS Executive Entrance, or CMA.",
        },
        {
          title: "Build a practical business profile",
          detail:
            "Take small internships, freelancing, family business projects, or finance practice work to gain commercial exposure.",
        },
      ],
      graduation: [
        {
          title: "Choose your specialization",
          detail:
            "Focus on accounting, finance, economics, marketing, business analytics, management, or entrepreneurship.",
        },
        {
          title: "Use college for experience",
          detail:
            "Secure internships in audit firms, banks, startups, consulting teams, or sales and analytics roles.",
        },
        {
          title: "Move into advanced study or jobs",
          detail:
            "Progress to MBA, MCom, CFA, CA, business analytics programs, or jobs in finance, operations, consulting, and growth.",
        },
      ],
    },
  },
  Arts: {
    badge: "Creative and expressive career direction",
    headline: "Shape your future through communication, design, storytelling, and culture.",
    summary:
      "Your recommendations stay focused on creative, media, and people-centered careers linked to Arts.",
    careers: [
      {
        title: "Graphic or UX Designer",
        fit: "Strong fit if you enjoy visuals, storytelling, aesthetics, and digital interfaces.",
        nextStep: "Start a portfolio with posters, app screens, and brand or illustration work.",
      },
      {
        title: "Journalist or Content Strategist",
        fit: "Good for students who like writing, research, media, and shaping public conversations.",
        nextStep: "Practice interviews, writing samples, and editorial storytelling.",
      },
      {
        title: "Psychology or Social Work Professional",
        fit: "A meaningful route for students drawn to people, empathy, and social impact.",
        nextStep: "Explore foundations in behavior, counseling, and community work.",
      },
    ],
    sessions: [
      "Creative portfolio and media careers workshop",
      "Journalism, psychology, and communication careers",
      "Design and storytelling pathways after school",
    ],
    mentors: ["Creative mentor", "Media guide", "Psychology and social impact advisor"],
    futureDemand: {
      bestFitTitle: "Best future-facing path",
      bestFit: "Digital design, content strategy, psychology, and communication careers",
      demandNote:
        "Arts students have strong long-term potential in creator-led industries, design systems, media, and people-focused professions.",
      hotRoles: ["UX Designer", "Content Strategist", "Counseling Professional"],
    },
    roadmap: {
      post12th: [
        {
          title: "Pick a creative starting lane",
          detail:
            "Begin with design, writing, media, language, psychology, animation, or communication certificates and entrance prep.",
        },
        {
          title: "Create visible proof of skill",
          detail:
            "Build a portfolio, writing samples, social campaigns, visual work, or community projects that show your voice.",
        },
        {
          title: "Choose your immediate launch option",
          detail:
            "Move into diploma courses, portfolio-based admissions, or applied skill programs that fit your creative direction.",
        },
      ],
      graduation: [
        {
          title: "Select a focused degree",
          detail:
            "Choose BA, BDes, BJMC, Psychology, English, Fine Arts, or communication-led specializations aligned to your strengths.",
        },
        {
          title: "Use college to build reputation",
          detail:
            "Add internships in media houses, agencies, NGOs, studios, editorial teams, or social impact organizations.",
        },
        {
          title: "Advance into roles or post-grad",
          detail:
            "Target MA, MDes, MSW, MSc Psychology, or roles like designer, writer, counselor, journalist, and communications specialist.",
        },
      ],
    },
  },
  Humanities: {
    badge: "Social sciences and public-impact guidance",
    headline: "Explore careers built on analysis of people, society, policy, and ideas.",
    summary:
      "Your dashboard stays aligned with Humanities-driven careers in law, public policy, education, and research.",
    careers: [
      {
        title: "Lawyer",
        fit: "Strong path for students who enjoy argument, reading, civic issues, and structured reasoning.",
        nextStep: "Build legal awareness, debate practice, and entrance-exam preparation.",
      },
      {
        title: "Civil Services Aspirant",
        fit: "Good match if you care about governance, public systems, and large-scale social impact.",
        nextStep: "Strengthen current affairs, writing, and long-term discipline.",
      },
      {
        title: "Teacher or Academic Researcher",
        fit: "Well suited to students who love explaining concepts and exploring big ideas deeply.",
        nextStep: "Develop subject depth, writing habits, and public-speaking confidence.",
      },
    ],
    sessions: [
      "Law, public policy, and governance careers",
      "Teaching and research pathways",
      "How humanities students build strong career plans",
    ],
    mentors: ["Law mentor", "Public policy guide", "Education advisor"],
    futureDemand: {
      bestFitTitle: "Best future-facing path",
      bestFit: "Law, policy, governance, research, and education-linked careers",
      demandNote:
        "Humanities remains important for future-facing roles that require analysis, communication, ethics, policy thinking, and civic understanding.",
      hotRoles: ["Policy Analyst", "Legal Associate", "Research Consultant"],
    },
    roadmap: {
      post12th: [
        {
          title: "Choose a social-science direction",
          detail:
            "Compare law entrances, language and writing certificates, public policy exposure, and foundation courses in social sciences.",
        },
        {
          title: "Build analysis and communication",
          detail:
            "Develop debate, essay writing, current affairs understanding, and public speaking through competitions and projects.",
        },
        {
          title: "Enter a stream-aligned program",
          detail:
            "Take the next step through integrated law, BA programs, certificates, or skill-based social sector pathways.",
        },
      ],
      graduation: [
        {
          title: "Pick a higher-education focus",
          detail:
            "Specialize in political science, sociology, history, literature, economics, education, or integrated law pathways.",
        },
        {
          title: "Gain field experience in college",
          detail:
            "Pursue internships with legal teams, NGOs, policy groups, think tanks, media teams, or teaching initiatives.",
        },
        {
          title: "Plan post-grad or employment",
          detail:
            "Move toward LLM, MA, public policy, civil services prep, teaching, research, content, governance, or development roles.",
        },
      ],
    },
  },
  Vocational: {
    badge: "Skill-first career planning",
    headline: "Move from practical skills to employable, industry-aligned opportunities.",
    summary:
      "Your suggestions focus on hands-on careers, certifications, and direct skill-to-job pathways.",
    careers: [
      {
        title: "Digital Marketing Specialist",
        fit: "Ideal if you like communication, campaigns, content, and measurable growth.",
        nextStep: "Practice SEO, social media campaigns, and portfolio-based client projects.",
      },
      {
        title: "UI Developer or Web Technician",
        fit: "Great for students who want practical tech skills and quicker product-building experience.",
        nextStep: "Build websites, learn frontend tools, and take short technical certifications.",
      },
      {
        title: "Operations or Technical Support Professional",
        fit: "Useful for students who are organized, dependable, and process oriented.",
        nextStep: "Develop communication, workflow tools, and domain-specific certifications.",
      },
    ],
    sessions: [
      "Job-ready digital skills roadmap",
      "Short certifications with strong placement value",
      "Practical portfolio building for vocational students",
    ],
    mentors: ["Placement mentor", "Skills coach", "Industry readiness advisor"],
    futureDemand: {
      bestFitTitle: "Best future-facing path",
      bestFit: "Skill-first digital work, operations, and practical tech roles",
      demandNote:
        "Vocational paths can stay highly in demand because employers increasingly value job-ready skills, certifications, and practical execution.",
      hotRoles: ["UI Developer", "Digital Marketing Specialist", "Operations Analyst"],
    },
    roadmap: {
      post12th: [
        {
          title: "Choose a fast skill pathway",
          detail:
            "Start with certifications in digital marketing, frontend development, UI tools, hardware, logistics, or operations software.",
        },
        {
          title: "Practice on real tasks",
          detail:
            "Build websites, ad campaigns, customer support samples, operations dashboards, or trade-specific practical work.",
        },
        {
          title: "Enter paid work faster",
          detail:
            "Use certifications plus portfolio evidence to move into internships, apprenticeships, trainee roles, or diploma programs.",
        },
      ],
      graduation: [
        {
          title: "Pair skills with a degree if needed",
          detail:
            "Choose BVoc, BBA, BCA, BA, or domain-specific degrees that strengthen your practical specialization.",
        },
        {
          title: "Stay industry linked throughout college",
          detail:
            "Keep stacking internships, client work, freelance projects, and software certifications while studying.",
        },
        {
          title: "Progress to specialized careers",
          detail:
            "Move into advanced certificates, management tracks, or jobs like UI developer, digital marketer, support analyst, and operations lead.",
        },
      ],
    },
  },
};
