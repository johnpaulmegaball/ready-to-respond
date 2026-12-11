// =========================================================
// Ready to Respond — Editable campaign data
// Everything a non-developer should be able to update lives here:
// sources/citations, impact counters, events, partners, and team.
// Nothing in this file should be invented — leave a field as the
// literal string "[TODO: ...]" (or null, where noted) until the
// HOSA team has a real value to put in its place.
// =========================================================

// ---- Sources & citations ----
// Every numbered citation used next to a stat on the page should
// point to one of these by id. Stats with no real source yet are
// marked needsSource: true and should show "[SOURCE NEEDED]" instead
// of a working link until a real one is added here.
var SOURCES = [
  {
    id: 1,
    label: "University of Hawaiʻi News (Dec. 2025) — peer-reviewed study on Hawaiʻi household emergency preparedness",
    url: "https://www.hawaii.edu/news/2025/12/02/emergency-preparedness-standards-publication/"
  },
  {
    id: 2,
    label: "Hawaii Tribune-Herald — “Most Hawaii households not prepared for natural disaster”",
    url: "https://www.hawaiitribune-herald.com/?p=305978"
  },
  {
    id: 3,
    label: "Honolulu Star-Advertiser editorial — most households learn about preparedness from family and friends",
    url: "https://staradvertiser.com/?p=1262736"
  },
  {
    id: 4,
    label: "State of Hawaiʻi — Increased Food Security and Food Self-Sufficiency Strategy (about 85–90% of Hawaiʻi's food is imported)",
    url: "https://files.hawaii.gov/dbedt/op/spb/INCREASED_FOOD_SECURITY_AND_FOOD_SELF_SUFFICIENCY_STRATEGY.pdf"
  },
  {
    id: 5,
    label: "Hawaiʻi Sea Grant, citing HI-EMA — “How Food Secure Are We if Natural Disaster Strikes?” (commercial food stocks last about 5–7 days)",
    url: "https://seagrant.soest.hawaii.edu/how-food-secure-are-we-if-natural-disaster-strikes/"
  },
  {
    id: 6,
    label: "State of Hawaiʻi Dept. of Defense — 2018 All-Hazards Preparedness Improvement Action Plan and Report, p.7 (port damage requiring heavy salvage/dredging equipment “will result in the loss of mass importation for 19–30 days”)",
    url: "https://dod.hawaii.gov/hiema/files/2018/02/Preparedness-Report-18FEB2018.pdf"
  },
  {
    id: 7,
    label: "Hawaiʻi Sea Grant, citing HI-EMA — “How Food Secure Are We if Natural Disaster Strikes?” (about 3,000 tons of food and 400 shipping containers arrive at Honolulu Harbor daily)",
    url: "https://seagrant.soest.hawaii.edu/how-food-secure-are-we-if-natural-disaster-strikes/"
  },
  {
    id: 8,
    label: "State of Hawaiʻi Dept. of Defense — 2018 All-Hazards Preparedness Improvement Action Plan and Report, p.7 (“After five days of no food importation, the market capacity will be below forty percent”)",
    url: "https://dod.hawaii.gov/hiema/files/2018/02/Preparedness-Report-18FEB2018.pdf"
  },
  {
    id: 9,
    label: "Hawaiʻi Emergency Management Agency — 2 Weeks Ready in Hawaiʻi",
    url: "https://dod.hawaii.gov/hiema/2-weeks-ready-in-hawai%ca%bbi/"
  },
  {
    id: 10,
    label: "Hawaiʻi State Energy Office — Energy Facts & Figures (Hawaiʻi relies on imported fossil fuel for roughly 90% of its energy)",
    url: "https://energy.hawaii.gov/wp-content/uploads/2020/11/HSEO_FactsAndFigures-2020.pdf"
  }
];

// ---- Verified official links ----
// Checked against each agency's own site. Keep these centralized so
// the team only has to update a URL in one place if it ever changes.
// Anything still marked [TODO] below could not be confirmed and
// should not be trusted until someone checks it directly.
var OFFICIAL_LINKS = {
  alertSignup: "https://www.honolulu.gov/dem/hnl-alert/",
  hiEmaHome: "https://dod.hawaii.gov/hiema/",
  twoWeeksReady: "https://dod.hawaii.gov/hiema/2-weeks-ready-in-hawai%ca%bbi/",
  hurricane: "https://dod.hawaii.gov/hiema/hurricane/",
  tsunami: "https://dod.hawaii.gov/hiema/tsunami/",
  flashFlood: "https://dod.hawaii.gov/hiema/types-of-disaster/",
  wildfire: "https://dod.hawaii.gov/hiema/wildfire/"
};

// ---- Partners ----
// Only list an organization here once it is a confirmed real partner
// of the campaign.
var PARTNERS = [
  { name: "Longs Drugs", logo: "images/partners/longs-drugs.png" },
  { name: "Hawai‘i Community Foundation", logo: "images/partners/hawaii-community-foundation.jpg" }
];

// ---- Past events ----
// Each event renders as one Instagram-post-style card with a photo
// carousel. "date" is left as a TODO string (not invented) until the
// HOSA team confirms it.
var EVENTS = [
  {
    id: "middle-school-workshop",
    title: "Middle School Emergency Preparedness Workshop",
    date: null,
    caption: "Middle school students learned how to be 2 weeks ready, why neighbors matter in a disaster and the basic skills to act when it counts. Students reviewed the importance of having a checklist.",
    images: [
      {
        src: "images/events/middle-school-workshop-1.jpeg",
        alt: "A TV screen displays a \"Ready to Respond — HOSA Community Awareness\" emergency preparedness poster, with a hand fanning out a stack of printed brochures in front of it."
      },
      {
        src: "images/events/middle-school-workshop-2.jpeg",
        alt: "A HOSA member hands a student a Ready to Respond brochure at the classroom doorway, under a \"Ready to Respond Workshop\" sign."
      },
      {
        src: "images/events/middle-school-workshop-3.jpeg",
        alt: "Middle school students raise their hands to answer questions during the workshop in a science classroom."
      },
      {
        src: "images/events/middle-school-workshop-4.jpeg",
        alt: "A student holds open a Ready to Respond tri-fold brochure next to a laptop showing the Ready to Respond preparedness quiz."
      },
      {
        src: "images/events/middle-school-workshop-5.jpeg",
        alt: "Students and a HOSA member gather around laptops and brochures, working through emergency preparedness materials together."
      },
      {
        src: "images/events/middle-school-workshop-6.jpeg",
        alt: "Three middle school students smile while holding up their Ready to Respond emergency preparedness brochures."
      }
    ]
  },
  {
    id: "poster-making",
    title: "Preparedness Awareness Poster Making",
    date: null,
    caption: "Students turned the 3 pillars into posters to share around campus, so preparedness reminders are everywhere people look.",
    images: [
      {
        src: "images/events/poster-making-1.jpeg",
        alt: "A collage of finished student posters covering the 3 pillars of preparedness, including Be 2 Weeks Ready, Know Your Neighbors, and Learn the Skills."
      },
      {
        src: "images/events/poster-making-2.jpeg",
        alt: "A HOSA member presents poster-making options on a classroom screen while students raise their hands to ask questions."
      },
      {
        src: "images/events/poster-making-3.jpeg",
        alt: "A HOSA member hands out candy to students as they work together on their preparedness posters."
      },
      {
        src: "images/events/poster-making-4.jpeg",
        alt: "A HOSA member checks in with a group of students drawing a \"Know Your Neighbors\" poster."
      }
    ]
  },
  {
    id: "emergency-training",
    title: "Emergency Training",
    date: null,
    caption: "Together we covered the 3 pillars of preparedness:\n\n" +
      "✅ Be 2 Weeks Ready: build a kit with enough supplies for your household to last 14 days\n" +
      "🤝 Know Your Neighbors: in an emergency, the people next door are your first responders\n" +
      "🩹 Learn Skills: hands-on CPR and first aid practice",
    images: [
      {
        src: "images/events/emergency-training-1.jpeg",
        alt: "HOSA members gather around a table of emergency supplies, including a first aid kit and flashlight, during a demonstration."
      },
      {
        src: "images/events/emergency-training-2.jpeg",
        alt: "Students practice hands-only CPR on training manikins laid out across desks."
      },
      {
        src: "images/events/emergency-training-3.jpeg",
        alt: "A small group of HOSA members plan together around a table covered in notes and handouts."
      },
      {
        src: "images/events/emergency-training-4.jpeg",
        alt: "HOSA members lead a classroom discussion with an emergency-scenario quiz slide shown on the TV behind them."
      },
      {
        src: "images/events/emergency-training-6.jpeg",
        alt: "Students role-play a CPR scenario on the floor, one practicing chest compressions while another calls for help, as classmates watch."
      },
      {
        src: "images/events/emergency-training-5.jpeg",
        alt: "Two students read through a Ready to Respond tri-fold brochure together at their desk."
      }
    ]
  }
];
