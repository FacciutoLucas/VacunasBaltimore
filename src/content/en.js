export const en = {
  lang: "en",
  otherLang: "es",
  otherLangLabel: "Español",
  currentLangLabel: "English",

  heroTitle: "Free vaccines and vaccine records in Baltimore",
  heroSubtitle: "For families, adults, and children. You don't need insurance.",

  doorVaccines: "I need vaccines",
  doorRecords: "I need my vaccine records",

  // Clinic finder
  finderTitle: "Find clinics near you",
  finderSubtitle: "Tell us where you live and we'll show you the closest options.",
  finderStart: "Find clinics",
  finderRestart: "Start over",
  finderQ1: "Where do you live?",
  finderQ1a: "Baltimore City",
  finderQ1b: "Baltimore County",
  finderQ1c: "Not sure",
  finderResultCity: "Here are the Baltimore City vaccine clinics:",
  finderResultCounty: "Baltimore County Health Department has 8 locations that offer vaccines:",
  finderResultAll: "Here are all vaccine clinics in the Baltimore area:",
  finderCallNow: "Call to book",
  finderGetDirections: "Get directions",
  finderShowLocations: "Show all locations",

  // Vaccines section
  vaccinesTitle: "Free or low-cost vaccines",
  vaccinesIntro: "There are clinics in Baltimore City and Baltimore County where you can get free or low-cost vaccines. All locations welcome everyone regardless of immigration status.",
  regionCity: "Baltimore City",
  regionCounty: "Baltimore County",

  // City clinics
  clinics: {
    city: [
      {
        id: "tike",
        name: "Baltimore City Health Department — TIKE Clinic",
        shortName: "TIKE Clinic",
        for: "Children and adults who don't have insurance, or children with Medicaid or MCHP. Open to everyone regardless of immigration status.",
        address: "1200 E. Fayette St., 1st Floor, Baltimore, MD 21202",
        addressQuery: "1200+E.+Fayette+St.,+1st+Floor,+Baltimore,+MD+21202",
        phone: "410-396-4454",
        phoneTel: "+14103964454",
        hours: "Monday–Thursday, 8:30 AM – 4:30 PM (by appointment). Friday: adult walk-ins accepted.",
        cost: "Vaccines are free. A small fee may apply based on your income. No one is turned away if they can't pay.",
        spanish: "Yes, bilingual staff available.",
        appointmentType: "appointment",
        walkInNote: "Walk-ins Fridays (adults only)",
        transit: "Bus routes: #20, #5 to E. Fayette & Central Ave. CityLink Gold to Shot Tower.",
      },
      {
        id: "ebmc",
        name: "East Baltimore Medical Center",
        shortName: "East Baltimore Medical Center",
        for: "Must be a patient at the center. Open to the community — set up an appointment to become a patient.",
        address: "1000 E. Eager St, Baltimore, MD 21202",
        addressQuery: "1000+E.+Eager+St,+Baltimore,+MD+21202",
        phone: "(410) 732-8800",
        phoneTel: "+14107328800",
        hours: "Monday–Friday, 8:00 AM – 5:00 PM. Closed Saturday & Sunday.",
        cost: "Pay is based on income.",
        spanish: null,
        appointmentType: "appointment-only",
        transit: null,
      },
    ],
    county: {
      org: "Baltimore County Health Department",
      description: "Baltimore County runs 8 health centers that offer vaccines. All locations are immigrant-friendly — no one is asked about immigration status.",
      immigrantFriendly: true,
      cost: "Fees are based on income. No one is turned away for inability to pay.",
      appointmentInfo: "Call the location nearest you to schedule an appointment.",
      locations: [
        { id: "highlands", name: "Baltimore Highlands–Lansdowne", address: "3902 Annapolis Road, Baltimore, MD 21227", addressQuery: "3902+Annapolis+Road,+Baltimore,+MD+21227", phone: "410-887-1003", phoneTel: "+14108871003", note: null },
        { id: "dundalk", name: "Dundalk Health Center", address: "7700 Dunmanway, Baltimore, MD 21222", addressQuery: "7700+Dunmanway,+Baltimore,+MD+21222", phone: "410-887-7182", phoneTel: "+14108877182", note: null },
        { id: "eastern", name: "Eastern Family Resource Center", address: "9150 Franklin Square Drive, Baltimore, MD 21237", addressQuery: "9150+Franklin+Square+Drive,+Baltimore,+MD+21237", phone: "410-887-6452", phoneTel: "+14108876452", note: null },
        { id: "towson", name: "Towson Health Center", address: "1046 Taylor Avenue, Baltimore, MD 21286", addressQuery: "1046+Taylor+Avenue,+Baltimore,+MD+21286", phone: "410-887-6000", phoneTel: "+14108876000", note: null, warning: "WIC and HIV clinics only at this location." },
        { id: "essex", name: "Essex Health Center", address: "201 Back River Neck Road, Baltimore, MD 21221", addressQuery: "201+Back+River+Neck+Road,+Baltimore,+MD+21221", phone: "410-887-0246", phoneTel: "+14108870246", note: null },
        { id: "hannah-more", name: "Hannah More Health Center", address: "12035 Reisterstown Road, Reisterstown, MD 21136", addressQuery: "12035+Reisterstown+Road,+Reisterstown,+MD+21136", phone: "410-887-1152", phoneTel: "+14108871152", note: null },
        { id: "liberty", name: "Liberty Family Resource Center", address: "3525 Resource Drive, Randallstown, MD 21133", addressQuery: "3525+Resource+Drive,+Randallstown,+MD+21133", phone: "410-887-0600", phoneTel: "+14108870600", note: null },
        { id: "woodlawn", name: "Woodlawn Health Center at O.W.E Center", address: "6901 Security Boulevard, Suite 100, Baltimore, MD 21244", addressQuery: "6901+Security+Boulevard,+Suite+100,+Baltimore,+MD+21244", phone: "410-887-1332", phoneTel: "+14108871332", note: "Entrance is on the back side of the mall, across from the movie theater. Park in Lot 18." },
      ],
    },
  },

  // Related resources (non-vaccine)
  relatedTitle: "Need primary care?",
  relatedResources: [
    {
      id: "esperanza",
      name: "Esperanza Center Health Services",
      description: "Primary care clinic for immigrants without insurance who can't get Medicaid or ACA because of their immigration status.",
      notVaccines: "Does not offer vaccines — primary care only.",
      address: "430 S. Broadway, Baltimore, MD 21231",
      addressQuery: "430+S.+Broadway,+Baltimore,+MD+21231",
      phone: "667-600-2942",
      phoneTel: "+16676002942",
      spanish: "Yes — primary language of service.",
    },
  ],

  labelFor: "For:",
  labelAddress: "Address:",
  labelPhone: "Phone:",
  labelHours: "Hours:",
  labelCost: "Cost:",
  labelSpanish: "Spanish:",
  labelTransit: "Transit:",
  badgeAppointment: "By appointment",
  badgeWalkIn: "Walk-ins Fri",
  badgeAppointmentOnly: "Appointment only",
  badgeImmigrantFriendly: "Immigrant friendly",
  badgeWarning: "Limited services",
  callNow: "Call now",
  callForHours: "Call for hours and availability",
  showAllLocations: "Show all 8 locations",
  hideLocations: "Hide locations",

  schoolTitle: "What does my child need for school?",
  schoolText: "Maryland updates the required school vaccines every year. For the current list by grade, check the official Maryland Department of Health page:",
  schoolLink: "Maryland School Vaccine Requirements",
  schoolTimeline: "School starts in late August. If your child needs multiple doses, start by June to make sure they finish the series on time.",

  ageTitle: "Vaccine requirements by age",
  ageText: "The CDC publishes recommended vaccines for every age group — from birth through adulthood. Check what's recommended for you or your child:",
  ageLink: "CDC Vaccines by Age",
  ageLinkUrl: "https://www.cdc.gov/vaccines/es/by-age/vacunas-por-edad.html",
  ageNote: "(Page available in Spanish.)",

  bringTitle: "What to bring to your appointment",
  bringItems: [
    "Photo ID (yours, if it's for you; yours and the child's, if you have one)",
    "Your child's old shot record, if you have one",
    "Insurance card, if you have one (not required)",
    "A list of any medications or allergies",
  ],
  bringNoId: "Don't have a photo ID? Go anyway. These clinics will not turn you away for lack of ID. Bring whatever you have — a utility bill, a foreign ID, anything with your name.",

  expectTitle: "What to expect",
  expectText: "A typical visit takes about 30 minutes. Staff will check you in, ask a few health questions, give the shot(s), and have you wait 15 minutes to make sure you feel fine. Then you're done.",
  expectTips: [
    "Bring a snack and a book or toy for kids — there may be a short wait.",
    "Wear a short-sleeved shirt for easier access to your arm.",
    "If your child is nervous, let them know the shot is quick and it's okay to feel scared.",
  ],
  expectTipsTitle: "Tips",

  // FAQ
  faqTitle: "Common questions",
  faqItems: [
    {
      q: "Will I be asked about my immigration status?",
      a: "No. None of these clinics ask about immigration status. The TIKE Clinic, East Baltimore Medical Center, and all Baltimore County Health Department locations serve everyone regardless of status. Your information is not shared with immigration authorities.",
    },
    {
      q: "What if I can't pay?",
      a: "No one is turned away for inability to pay. At the TIKE Clinic, vaccines are free and any fees are based on income. Baltimore County clinics also charge based on income. East Baltimore Medical Center sets fees based on your income as well.",
    },
    {
      q: "What if I don't have an ID?",
      a: "Go anyway. These clinics do not require a government-issued photo ID. Bring whatever identification you have — a foreign passport, consular ID, utility bill, or anything with your name. Staff will work with you.",
    },
    {
      q: "Do I need to speak English?",
      a: "No. The TIKE Clinic has bilingual staff available. Many Baltimore County locations can also assist in Spanish. Call ahead to confirm language services at your preferred location.",
    },
    {
      q: "Can I get vaccines for my whole family in one visit?",
      a: "Yes. These clinics can vaccinate children and adults in the same appointment. Just let them know when you call to book.",
    },
    {
      q: "How do I know which vaccines I need?",
      a: "The clinic staff will check your records and tell you exactly what's needed. You don't have to figure it out in advance.",
    },
    {
      q: "What's the difference between Baltimore City and Baltimore County clinics?",
      a: "Baltimore City clinics (TIKE and East Baltimore Medical Center) are inside the city limits. Baltimore County Health Department runs 8 clinics in the surrounding county. They all offer vaccines and serve everyone regardless of immigration status. Pick whichever is closest to you.",
    },
  ],

  recordsTitle: "Get your vaccine records",
  recordsIntro: "If you or your child got vaccines in Maryland, you can download an official record for school, camp, daycare, work, or travel — free, online, in Spanish or English.",
  recordsCta: "Get my records on MyIRMobile",
  recordsNote: "You need to be 18 or older to register. Parents can add their children after signing up.",
  recordsFallback: "Can't get MyIRMobile to work? Call Baltimore City Health Department's records line directly:",
  recordsPhone: "410-545-3048",
  recordsPhoneTel: "+14105453048",

  footer: "VacunasBaltimore is an independent community resource. We are not affiliated with the Baltimore City Health Department, East Baltimore Medical Center, the Baltimore County Health Department, the Esperanza Center, or the Maryland Department of Health. All phone numbers and links go directly to those organizations.",
  lastVerified: "Information last verified: April 2026",
};
