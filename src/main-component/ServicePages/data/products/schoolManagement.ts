import type { ServicePageData } from "../../types";

export const schoolManagement: ServicePageData = {
  kind: "products",
  path: "/school-management-system",
  name: "School Management System",
  metaTitle: "School Management Software in Bangalore | WebTech Software Solutions",

  hero: {
    title: "One system for your school's",
    highlight: "entire administrative process",
    text: "School management software that connects students, parents, teachers and administrators, delivered as a server-based web application and mobile apps.",
    points: [
      "Separate logins for every role",
      "Server-based and mobile app access",
      "Instant reminders for every update",
    ],
  },

  overview: {
    heading: "School management software development",
    paragraphs: [
      "Many schools have modernised teaching but still run administration on paper, often because management software has been costly to adopt.",
      "We close that gap with a one-stop platform for academics, fees and campus operations, helping your institute run better and grow.",
    ],
    points: [
      "Server-based app for admin offices",
      "Mobile apps for students and parents",
      "Role-specific modules for six user types",
      "Fixed login IDs with changeable passwords",
      "Higher parent engagement and admissions",
    ],
  },

  services: {
    heading: "Core modules",
    text: "Every part of school administration, from the classroom to the accounts office, in one connected system.",
    items: [
      {
        title: "Student records and admissions",
        desc: "A complete profile for every student, updatable anytime, plus admission campaign tracking for each class.",
        features: [
          "Personal and academic profiles",
          "Class, section and blood group",
          "Admission advertising and spend",
          "Class-wise admission counts",
        ],
      },
      {
        title: "Academics and timetable",
        desc: "Plan the academic year by term and keep students and staff aligned with schedules and daily work.",
        features: [
          "Term-wise syllabus allocation",
          "Timetable with change alerts",
          "Academic calendar and holidays",
          "Daily assignments with reminders",
          "Extra and special class alerts",
        ],
      },
      {
        title: "Examinations and report cards",
        desc: "Schedule tests, publish results and share term progress reports, with dedicated support for board and competitive exams.",
        features: [
          "Test and exam schedules",
          "Results viewed online",
          "Term-wise progress reports",
          "Board exam model papers",
          "Competitive exam coaching details",
        ],
      },
      {
        title: "Attendance and discipline",
        desc: "Maintain a master attendance book and log disciplinary incidents, with parents notified as soon as records change.",
        features: [
          "Master attendance book",
          "Monthly attendance to parents",
          "Yearly to monthly summaries",
          "Rule violation reporting",
        ],
      },
      {
        title: "Fees and accounts",
        desc: "Digitised accounting that reduces workload and errors across fee collection, salaries and school expenditure.",
        features: [
          "Card, net banking, RTGS, mobile",
          "Annual to monthly instalments",
          "Invoices and payment history",
          "Fee reminders to parents",
          "Staff salaries and increments",
          "Furniture and expense tracking",
        ],
      },
      {
        title: "Library",
        desc: "Error-free library management where books are issued, returned and renewed against student or staff IDs.",
        features: [
          "Issue, return and renewal",
          "Stock and new purchases",
          "Edition-wise price updates",
          "Missing book reports to admin",
          "End-to-end library audits",
        ],
      },
      {
        title: "Transport",
        desc: "Assign buses by residential area and give families clear pick-up details while admin tracks the fleet.",
        features: [
          "Bus allocation by area",
          "Pick-up points and timings",
          "Unique ID for each bus",
          "Transportation charges",
          "Vehicle condition and future needs",
        ],
      },
      {
        title: "Hostel and inventory",
        desc: "Track hostel accommodation and keep department stock counts current, with audit reports to plan future demand.",
        features: [
          "Room availability and furniture",
          "Hostel strength and fees",
          "Pantry and laundry services",
          "Books, furniture and accessories stock",
          "Resource audit reports",
        ],
      },
      {
        title: "Communication and events",
        desc: "Dedicated channels for queries and announcements, plus updates on sports, seminars and projects throughout the year.",
        features: [
          "Interaction point for queries",
          "Message center with staff",
          "Sports and event notifications",
          "Seminar registration",
          "Teacher-assigned skill projects",
        ],
      },
    ],
  },

  apps: {
    heading: "Apps for every user",
    text: "Each stakeholder gets an authenticated login and a view built around their daily tasks.",
    items: [
      {
        title: "Student app",
        desc: "Closes the communication gap between students and management, so nothing waits on paperwork or delays.",
        features: [
          "Verify and update own details",
          "Timetable, exams and results",
          "Library and bus requests",
          "Seminar and event registration",
        ],
      },
      {
        title: "Parent app",
        desc: "Parents follow their child anywhere, anytime using the student ID and get alerts the moment something changes.",
        features: [
          "All student activity together",
          "Attendance and result updates",
          "Flexible online fee payment",
          "Transfer certificate details",
          "Chat with teachers and management",
        ],
      },
      {
        title: "Teacher app",
        desc: "Built for every teaching professional, including physical trainers and music teachers, to work without interruption.",
        features: [
          "Subjects and classes handled",
          "Student performance and remarks",
          "Exam cell access",
          "Edit admin-added syllabus",
          "Manage own staff profile",
        ],
      },
      {
        title: "Admin, accountant and librarian panels",
        desc: "The central control hub for students, staff and resources, with dedicated logins for the accounts and library teams.",
        features: [
          "Teaching and non-teaching staff hub",
          "Class and responsibility allocation",
          "Fee and salary ledgers",
          "Library stock and complaints",
          "Software and audit reports",
        ],
      },
    ],
  },

  process: {
    heading: "How the system works",
    steps: [
      { title: "Set up school data", desc: "Admin adds students, staff, classes, syllabus and fee structures to the central hub." },
      { title: "Issue role logins", desc: "Each student, parent and staff member receives a separate user ID with initial credentials they can personalise." },
      { title: "Verify access", desc: "Parents register and staff accounts are verified by the institution before full access is granted." },
      { title: "Run daily operations", desc: "Attendance, timetables, assignments, fees and notices reach each role with reminder alerts." },
      { title: "Review and report", desc: "Report cards, accounts and audit reports give management a clear view of progress and resources." },
    ],
  },

  reasons: {
    heading: "Why choose our school management system",
    items: [
      { title: "Fewer errors, lighter workload", desc: "Digitised accounts, records and library operations replace manual entry and cut down costly mistakes." },
      { title: "A clear competitive edge", desc: "A capable digital platform reflects your school's vision and approach to education, setting it apart for parents." },
      { title: "Feedback that drives improvement", desc: "Parents can share feedback easily, helping you spot setbacks in new services and fix them quickly." },
    ],
  },
};
