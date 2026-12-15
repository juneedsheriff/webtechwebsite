import type { ServicePageData } from "../../types";

export const foodDelivery: ServicePageData = {
  kind: "products",
  path: "/food-delivery-website-app",
  name: "Food Delivery Website & App",
  metaTitle: "Food Delivery Website & App Development in Bangalore | WebTech Software Solutions",

  hero: {
    title: "Food delivery website and app for",
    highlight: "multi-vendor restaurants",
    text: "A complete food ordering and delivery platform that takes diners from menu discovery to doorstep, with dedicated apps for every role.",
    points: [
      "Customer, delivery, merchant, admin apps",
      "Live tracking from kitchen to door",
      "Wallet payments and invoices",
      "Dine-in table booking",
    ],
  },

  overview: {
    heading: "Food delivery app development company",
    paragraphs: [
      "Food delivery has changed how people discover, order and enjoy meals. Our multi-vendor restaurant platform, in the style of Swiggy, Zomato and Uber Eats, connects customers, delivery partners, merchants and administrators in one ecosystem.",
      "Every role gets its own app, with deep search, tracking and payment features built in, so restaurants can take orders online and manage dine-in bookings from the same system.",
    ],
    points: [
      "Multi-vendor and multi-chain ready",
      "Website plus mobile apps",
      "Social login and OTP for all roles",
      "Online orders and dine-in in one place",
    ],
  },

  apps: {
    heading: "Apps for every stakeholder",
    text: "Each user role gets its own app, tailored to how it works.",
    items: [
      {
        title: "Customer app",
        desc: "Diners sign up through social media or a custom form, then browse restaurants, place orders and manage their profile.",
        features: [
          "Social or custom registration",
          "Profile management",
          "Favourite restaurants list",
          "Cancel before pickup",
        ],
      },
      {
        title: "Delivery app",
        desc: "Delivery partners enrol with OTP verification and get a dashboard of assigned pickups, addresses and completed tasks.",
        features: [
          "Three-step enrolment with OTP",
          "Dashboard with assigned spots",
          "Per-km earnings and incentives",
          "Daily cancellation limits",
        ],
      },
      {
        title: "Merchant app",
        desc: "Restaurants manage incoming online orders and table bookings end to end, with payment mode and tax shown for each order.",
        features: [
          "Incoming order queue",
          "Online and table-booking orders",
          "Payment mode and tax view",
          "Instant cancellation alerts",
        ],
      },
      {
        title: "Admin panel",
        desc: "Central control for onboarding restaurants, setting commercial terms and managing platform-wide settings.",
        features: [
          "New merchant registration",
          "Per-restaurant commission setup",
          "Merchant contact directory",
          "Social media settings",
          "Email and SMS notification settings",
        ],
      },
    ],
  },

  services: {
    heading: "Core modules",
    text: "The features that power ordering, delivery and restaurant operations across the platform.",
    items: [
      {
        title: "Restaurant search",
        desc: "Help diners find the right meal fast with search by cuisine, dish or locality.",
        features: [
          "Cuisine-based search",
          "Food-based search",
          "Area-based search",
          "Discover new restaurants nearby",
        ],
      },
      {
        title: "Ordering and table booking",
        desc: "Customers search for a dish, see every restaurant serving it, and order online or reserve a table.",
        features: [
          "Find a dish across restaurants",
          "Multiple ordering options",
          "Pre-book restaurant tables",
        ],
      },
      {
        title: "Live order tracking",
        desc: "Minute-by-minute updates show where each order is and who is bringing it.",
        features: [
          "Real-time order location",
          "Delivery partner name and photo",
          "Live route map",
          "Guide driver if they miss",
        ],
      },
      {
        title: "Delivery dispatch",
        desc: "Orders go to the nearest available delivery partner, either instantly or at a time the customer chooses.",
        features: [
          "Spot bookings by proximity",
          "Scheduled delivery slots",
          "GPS shortest-route navigation",
          "Low-traffic route guidance",
        ],
      },
      {
        title: "Wallet payments and invoicing",
        desc: "Fully digital payments with a detailed invoice for every order and clear records for merchants.",
        features: [
          "Digital wallet payments",
          "Detailed invoice per order",
          "Merchant payment management",
          "Separate admin invoice copy",
        ],
      },
      {
        title: "Calling and alerts",
        desc: "Built-in calling and messaging keep customers, drivers and restaurants in touch throughout each order.",
        features: [
          "Customer-to-driver calling",
          "Driver-to-restaurant calling",
          "Email and SMS offer updates",
        ],
      },
      {
        title: "Offers and coupons",
        desc: "Admin-created promotions with set validity periods help both customers and merchants.",
        features: [
          "Admin-generated coupons",
          "Validity period per offer",
          "Discounts applied at checkout",
        ],
      },
      {
        title: "Reviews and ratings",
        desc: "Peer reviews and star ratings guide future diners toward better restaurants.",
        features: [
          "Customer restaurant reviews",
          "Star-rated restaurant listings",
          "Peer-to-peer recommendations",
        ],
      },
    ],
  },

  process: {
    heading: "How the platform works",
    steps: [
      {
        title: "Customer discovery",
        desc: "Users register, verify by OTP and explore restaurants by cuisine, dish or area.",
      },
      {
        title: "Order placement",
        desc: "Customers add items to the cart, apply offers, pay from the wallet and receive an invoice by email and SMS.",
      },
      {
        title: "Restaurant processing",
        desc: "The merchant receives the order in their panel and prepares it alongside any table bookings.",
      },
      {
        title: "Delivery assignment",
        desc: "A spot or scheduled booking goes to the nearest available delivery partner, with navigation to the restaurant.",
      },
      {
        title: "Live tracking",
        desc: "Customers follow the order in real time while the driver uses GPS navigation and in-app calling.",
      },
      {
        title: "Completion and feedback",
        desc: "The order is delivered, commissions are settled and the customer leaves a review for future diners.",
      },
    ],
  },

  reasons: {
    heading: "Why choose WebTech for food delivery",
    items: [
      {
        title: "High-end technology",
        desc: "We use high-end technology frameworks to build an engaging multi-chain restaurant app for every type of user.",
      },
      {
        title: "Device-friendly on every platform",
        desc: "The application runs across multiple platforms and adapts to the devices your diners, drivers and merchants use.",
      },
      {
        title: "Cost-effective build",
        desc: "A cost-effective food delivery application that still delivers the benefits each user group expects.",
      },
    ],
  },
};
