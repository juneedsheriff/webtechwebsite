import type { ServicePageData } from "../../types";

export const hospitalManagement: ServicePageData = {
  kind: "products",
  path: "/hospital-management-system",
  name: "Hospital Management System",
  metaTitle: "Hospital Management Software in Bangalore | WebTech Software Solutions",

  hero: {
    title: "Hospital management software that",
    highlight: "automates every department",
    text: "A fully automated hospital management system that replaces paperwork and connects admin, clinical staff, pharmacy, laboratory and billing in one platform.",
    points: [
      "8 role-based user accounts",
      "Paperless, fully automated workflows",
      "Every department on one platform",
    ],
  },

  overview: {
    heading: "Hospital management software development",
    paragraphs: [
      "Managing even a small clinic is tiring with outdated paperwork, and most hospitals are only semi-automated, covering areas like HR and billing.",
      "Complete automation ends that chaos. Our software brings every department onto one system so your management works as efficiently as possible.",
    ],
    points: [
      "Automation beyond HR and billing",
      "Easier doctor appointment booking",
      "Department profiles such as cardiology",
      "Notice board for events and programs",
      "Fixes traditional pharmacy and lab issues",
    ],
  },

  services: {
    heading: "Core modules",
    text: "Clinical, administrative and support functions, each managed from a single automated system.",
    items: [
      {
        title: "Admin dashboard",
        desc: "A single hub listing employees, patients, payments and medicine availability alongside key hospital reports.",
        features: [
          "Employee and patient overview",
          "Payment details at a glance",
          "Medicine availability status",
          "Operation reports",
          "Birth and death reports",
        ],
      },
      {
        title: "Patient records",
        desc: "Complete patient profiles with medical history and contact details, kept in one place for every case.",
        features: [
          "Photo, name and gender",
          "Date of birth and age",
          "Blood group",
          "Case history",
          "Phone and email",
        ],
      },
      {
        title: "Appointments",
        desc: "Schedule consultations and lab tests without phone tag, and let patients speak with doctors directly.",
        features: [
          "Doctor consultation scheduling",
          "Lab test appointment alerts",
          "One-to-one patient–doctor communication",
        ],
      },
      {
        title: "Staff and HR",
        desc: "Records for every doctor, nurse, pharmacist and technician, with shift planning and team visibility.",
        features: [
          "Qualifications and experience",
          "Weekly or monthly shifts",
          "Co-worker details by team",
          "Personal and contact details",
          "Monitoring of patient interactions",
        ],
      },
      {
        title: "Billing and payroll",
        desc: "Handle patient payments smoothly and run a simple, effective payroll for every staff role.",
        features: [
          "Hassle-free patient bill payment",
          "Payroll for all staff",
          "Accountant transaction records",
        ],
      },
      {
        title: "Pharmacy",
        desc: "Easy drug tracking, with pharmacists keeping availability and categories of medicinal items up to date.",
        features: [
          "Drug availability tracking",
          "Drug categories",
          "Other medicinal item stock",
        ],
      },
      {
        title: "Laboratory",
        desc: "Keep equipment ready for testing and maintain complete, accurate diagnostic records for every patient.",
        features: [
          "Equipment and test item stock",
          "Diagnostic report records",
        ],
      },
      {
        title: "Blood bank",
        desc: "An up-to-date record of every blood group in stock and the donors who supply it.",
        features: [
          "Available blood groups",
          "Quantity on hand",
          "Donor list management",
        ],
      },
      {
        title: "Facilities and front desk",
        desc: "Track accommodation and amenities, manage housekeeping teams and capture the front desk's daily activity.",
        features: [
          "Bed and accommodation tracking",
          "Amenities stock",
          "Housekeeping staff management",
          "Reception activity logs",
        ],
      },
    ],
  },

  apps: {
    heading: "Access for every role",
    text: "Eight user account types, each with functions matched to that role.",
    items: [
      {
        title: "Admin panel",
        desc: "Admin oversees every medical expert and staff member, keeping all departments coordinated.",
        features: [
          "Role-based user management",
          "Single view of all departments",
          "Professional activity monitoring",
          "Hospital-wide operations control",
        ],
      },
      {
        title: "Doctors and nurses",
        desc: "Clinical staff see their schedules, teams and patients without chasing paper rosters.",
        features: [
          "Own shift schedule",
          "Team member lists",
          "Patient appointment lists",
          "Qualification profile",
        ],
      },
      {
        title: "Pharmacists and lab technicians",
        desc: "Support teams keep stock current and stay informed about the tests patients have booked.",
        features: [
          "Drug and equipment stock updates",
          "Upcoming lab test notices",
          "Shift and payroll details",
        ],
      },
      {
        title: "Patients, receptionists and accountants",
        desc: "Patients connect with their doctors, while front-desk and accounts staff manage intake and transactions.",
        features: [
          "Patient registration and profile",
          "Direct messaging with doctors",
          "Front-desk daily updates",
          "Financial transaction handling",
        ],
      },
    ],
  },

  process: {
    heading: "How the automated system works",
    steps: [
      { title: "Centralise records", desc: "Hospital records move into the system, and admin brings in key users and assigns them to their positions." },
      { title: "Register staff and patients", desc: "Staff and patients register with complete details, which admin verifies before adding them to the system." },
      { title: "Add department stock", desc: "Pharmacy adds drugs and labs add instruments, helping admin balance demand and supply." },
      { title: "Allocate shifts", desc: "Admin assigns human resources by availability and slots them into shifts." },
      { title: "Automate payroll", desc: "Work schedules and working days are fully transparent, making payroll straightforward." },
      { title: "Run AI-assisted workflows", desc: "A structured process where an AI tool assists each employee in their role." },
    ],
  },

  reasons: {
    heading: "Why choose our hospital management system",
    items: [
      { title: "Tailor-made for every user", desc: "A fair automated platform built with dedicated functions for each of the eight user account types." },
      { title: "Coordinated departments", desc: "A complete automated package that helps every department work together effectively." },
      { title: "Accurate, complete records", desc: "Patient histories, diagnostic reports and blood stock stay complete and reliable, ready whenever staff need them." },
    ],
  },
};
