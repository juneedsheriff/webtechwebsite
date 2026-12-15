import type { ServicePageData } from "../../types";

export const onlineExam: ServicePageData = {
  kind: "products",
  path: "/online-exam-software",
  name: "Online Exam Software",
  metaTitle: "Online Exam Software in Bangalore | WebTech Software Solutions",

  hero: {
    title: "Online exam software for",
    highlight: "secure digital assessments at scale",
    text: "An end-to-end platform for schools, colleges and coaching institutes, covering question banks, proctored exams, auto-grading and instant results.",
    points: [
      "Built-in AI proctoring",
      "Objective and subjective questions",
      "Instant results and rank lists",
      "Cloud or on-premise",
    ],
  },

  overview: {
    heading: "Conduct exams remotely without compromising integrity",
    paragraphs: [
      "Schools, colleges, universities and coaching centres need a reliable way to run exams remotely. Our software delivers secure, scalable assessments with flexible question types and automated result processing.",
      "WebTech builds custom online examination platforms in Bangalore, from question bank management and timed delivery to hall tickets and results.",
    ],
    points: [
      "Hall tickets with photo and seat",
      "Pre-exam browser and webcam checks",
      "Answers auto-saved every few seconds",
      "Downloadable certificates with QR verification",
      "Online revaluation requests",
      "Tamper-proof audit trails",
    ],
  },

  apps: {
    heading: "Portals for every user",
    text: "Dedicated portals for administrators, examiners and students, connected in one examination platform.",
    items: [
      {
        title: "Admin dashboard",
        desc: "Central control for institutions to configure exams, manage users, schedule sessions and monitor live activity.",
        features: [
          "Campus, department and batch setup",
          "Role-based user permissions",
          "Live exam monitoring",
          "Email, SMS and in-app alerts",
          "Activity logs for accreditation",
        ],
      },
      {
        title: "Examiner portal",
        desc: "Gives faculty the tools for question bank management, paper setting, live invigilation and manual evaluation.",
        features: [
          "Question authoring and review",
          "Paper setting",
          "Live invigilator view",
          "On-screen answer annotation",
        ],
      },
      {
        title: "Student portal",
        desc: "A clean, distraction-free interface for candidates to access exams, view schedules and check results.",
        features: [
          "Upcoming and completed exams",
          "Question palette and timer",
          "Scores, rank and percentile",
          "Answer keys and solutions",
          "Topic-wise performance tracking",
          "Mobile exam access",
        ],
      },
    ],
  },

  services: {
    heading: "Core modules",
    text: "Integrated modules covering question management, exam delivery, proctoring and result processing.",
    items: [
      {
        title: "Question bank",
        desc: "A rich repository of questions organised by subject, topic, difficulty and type.",
        features: [
          "MCQ and descriptive questions",
          "Fill-blanks and match-the-following",
          "Images, audio and video",
          "Excel, Word and QTI import",
          "Expert review and approval",
          "Revision history and archiving",
        ],
      },
      {
        title: "Exam scheduling and registration",
        desc: "Set exam windows and enrol candidates in bulk with credentials generated automatically.",
        features: [
          "Start and end windows",
          "Slot booking",
          "CSV and Excel bulk import",
          "Auto-generated login credentials",
          "Automated candidate reminders",
        ],
      },
      {
        title: "Exam engine",
        desc: "Delivers secure, timed exams with flexible paper structures and configurable marking.",
        features: [
          "Overall and section-wise timers",
          "Shuffled questions and options",
          "Negative and partial marking",
          "Auto submit on timeout",
          "Offline mode with sync",
          "Multi-language question display",
        ],
      },
      {
        title: "Proctoring and security",
        desc: "Anti-malpractice controls that keep online exams fair and secure, even at large scale.",
        features: [
          "AI behaviour and face detection",
          "Tab switch and fullscreen lock",
          "Browser lockdown",
          "IP and device restrictions",
          "Photo ID and OTP verification",
          "Screen and webcam recording",
        ],
      },
      {
        title: "Practice and adaptive testing",
        desc: "Help candidates prepare for competitive exams with unlimited practice and difficulty that adapts to performance.",
        features: [
          "Unlimited practice tests",
          "Timed mock exams",
          "Instant feedback options",
          "Adaptive difficulty",
        ],
      },
      {
        title: "Evaluation and grading",
        desc: "Automated scoring for objective answers and structured workflows for subjective evaluation.",
        features: [
          "Instant MCQ auto-grading",
          "Rubric-based scoring",
          "Multi-level moderation",
          "Marks locked before publishing",
        ],
      },
      {
        title: "Results and analytics",
        desc: "Process, publish and analyse results for students, faculty and institution management.",
        features: [
          "Totals, grades and pass status",
          "Controlled result release",
          "Merit lists and toppers reports",
          "Difficulty and discrimination indices",
          "Excel, PDF and ERP export",
        ],
      },
    ],
  },

  process: {
    heading: "How the online exam platform works",
    steps: [
      {
        title: "Setup and configuration",
        desc: "Administrators configure institution details, user roles, exam policies and security settings.",
      },
      {
        title: "Question bank creation",
        desc: "Subject experts build and review question banks organised by topic, difficulty and type.",
      },
      {
        title: "Exam scheduling",
        desc: "Exams are created with paper structure, timing, proctoring rules and candidate assignments.",
      },
      {
        title: "Student registration",
        desc: "Candidates are registered, hall tickets issued and pre-exam compatibility checks completed.",
      },
      {
        title: "Exam conduct",
        desc: "Students take timed exams with proctoring active while invigilators monitor live sessions.",
      },
      {
        title: "Evaluation and results",
        desc: "Answers are graded automatically or by evaluators, then results are processed and published.",
      },
    ],
  },

  reasons: {
    heading: "Why choose our online exam software",
    items: [
      {
        title: "Everything in one system",
        desc: "Question bank, exam delivery, proctoring and results run on a single platform instead of separate tools.",
      },
      {
        title: "Integrity at scale",
        desc: "Randomised papers, shuffled options and real-time malpractice alerts protect results across large candidate groups.",
      },
      {
        title: "Fits existing systems",
        desc: "Connects with your LMS, ERP or SIS through REST APIs and SSO authentication.",
      },
      {
        title: "Flexible deployment",
        desc: "Choose cloud hosting or on-premise installation to match your institution's policies.",
      },
      {
        title: "Mobile-ready for candidates",
        desc: "A responsive student interface and mobile app support for exams taken on handheld devices.",
      },
      {
        title: "Built for every institution",
        desc: "Designed for schools, colleges, universities and competitive exam coaching centres.",
      },
    ],
  },
};
