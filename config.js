/**
 * THASLEENA & FAVAS — Wedding Invitation Configuration
 * ---------------------------------------------------
 * Edit this single file to customize every detail on the website.
 * No need to touch index.html or script.js.
 */

window.WEDDING_CONFIG = {
  // Couple Details
  bride: "Thasleena",
  groom: "Favas",
  monogram: "T & F",
  coupleTitle: "THASLEENA & FAVAS",

  // Opening & Closing Text
  openingArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  tagline: "Two hearts, One beautiful journey…",
  blessingLine: "With the blessings of Allah,",
  eyebrow: "SAVE THE DATE",
  inviteMessage:
    "Together with our families, we invite you to celebrate our special day.",
  closingArabic: "إِنْ شَاءَ اللَّهُ",
  closingLine: "Our Forever Begins…",

  // Save the Date Video (local .mp4, YouTube embed, or Google Drive embed)
  // For completely zero Drive chrome during playback, drop your .mp4 in assets/
  // and set mp4Url: "assets/save-the-date.mp4" (leave "" to use embedUrl on click).
  video: {
    show: true,
    eyebrow: "A Little Preview",
    heading: "Save the Date Film",
    subtext: "Press play to share in the joy of our upcoming celebration.",
    mp4Url: "",
    poster: "assets/rings-flatlay.jpg",
    embedUrl:
      "https://drive.google.com/file/d/1W0XOO3eNibHvPUqxC913qiBZvEvF2Q0B/preview",
    directUrl:
      "https://drive.google.com/file/d/1W0XOO3eNibHvPUqxC913qiBZvEvF2Q0B/view?usp=sharing",
    // Set to "portrait" for vertical (9:16) reels or "landscape" for horizontal (16:9)
    orientation: "portrait",
  },

  // Optional Quranic / Blessing Quote (set text to "" to hide)
  quote: {
    text: "And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them; and He placed between you affection and mercy.",
    source: "Surah Ar-Rum · 30:21",
  },

  // Optional Parents / Families Names (leave empty strings to hide this block)
  families: {
    show: false, // Change to true once you fill in the names below
    brideHeading: "Bride",
    brideParents: "Daughter of [Mother's Name] & [Father's Name]",
    groomHeading: "Groom",
    groomParents: "Son of [Mother's Name] & [Father's Name]",
  },

  // Primary Wedding Date & Time (IST = +05:30)
  dateISO: "2027-01-07T10:30:00+05:30",
  endDateISO: "2027-01-07T14:30:00+05:30",
  displayDate: "07 • 01 • 2027",
  displayDayTime: "Thursday · 10:30 AM IST",

  // Venue Details
  venue: {
    name: "GRETNA GREEN",
    city: "Malayamma, Kozhikode, Kerala",
    fullAddress: "Gretna Green, Malayamma, Kozhikode, Kerala",
    note: "Join us at Gretna Green in Malayamma, Kozhikode as we begin our new chapter together. Parking and guest assistance will be available at the entrance.",
    // Google Maps link & embed for Gretna Green, Malayamma
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gretna+Green+Malayamma+Kozhikode+Kerala",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Gretna+Green+Malayamma+Kozhikode+Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },

  // Events Schedule (edit, add, or remove items freely)
  events: [
    {
      badge: "Thursday · 07 Jan 2027",
      title: "Guest Arrival & Welcome",
      time: "10:00 AM IST",
      venue: "Gretna Green, Malayamma, Kozhikode",
      description:
        "Warm welcomes, refreshments, and time to gather with family and loved ones before the ceremony.",
      dressNote: "Festive / Traditional Attire",
    },
    {
      badge: "Main Ceremony",
      title: "The Wedding Celebration",
      time: "10:30 AM IST",
      venue: "Gretna Green, Malayamma, Kozhikode",
      description:
        "With the blessings of Allah and our families, we unite in faith, love, and gratitude.",
      dressNote: "Warm Ivory, Gold & Pastel Tones",
      featured: true,
    },
    {
      badge: "Following the Ceremony",
      title: "Wedding Feast & Blessings",
      time: "12:30 PM IST",
      venue: "Gretna Green, Malayamma, Kozhikode",
      description:
        "Share a joyful meal, capture memories together, and shower the newlyweds with your prayers and duas.",
      dressNote: "Family Portraits & Dining",
    },
  ],

  // Our Story Timeline (customize with your real milestones!)
  story: [
    {
      date: "The Beginning",
      title: "Written in Qadr",
      text: "Two lives guided by grace crossed paths at the right time, turning quiet conversations into a shared dream.",
    },
    {
      date: "Family Blessings",
      title: "Two Families Become One",
      text: "Surrounded by laughter, prayers, and the warmth of our loved ones, both families joyfully celebrated this union.",
    },
    {
      date: "07 • 01 • 2027",
      title: "Our Forever Begins",
      text: "With thankful hearts, we step into a lifetime of companionship, mercy, and adventure — Insha'Allah.",
    },
  ],

  // Gallery Photos
  // Drop your real photos into the assets/ folder and update src/caption below.
  gallery: [
    {
      src: "assets/rings-flatlay.jpg",
      alt: "Gold wedding rings resting on warm ivory cotton paper with jasmine",
      caption: "With faith & gratitude",
    },
    {
      src: "assets/venue-pavilion.jpg",
      alt: "Warm ivory and gold editorial illustration of a serene Kerala garden wedding courtyard",
      caption: "Gretna Green · Malayamma, Kozhikode",
    },
    {
      src: "assets/quran-verse-card.jpg",
      alt: "Surah Ar-Rum 30:21 calligraphy on ivory floral card — And He placed between you affection and mercy",
      caption: "Surah Ar-Rum · 30:21",
    },
  ],

  // RSVP Configuration
  rsvp: {
    heading: "Kindly Respond",
    subtext:
      "Your presence and prayers are the greatest gifts we could ask for. Let us know if you will be joining us.",
    // Add your WhatsApp number WITH country code, digits only (e.g., "919876543210")
    // Leave "" until you are ready — guests will get a one-click copy message option in the meantime.
    whatsappNumber: "",
    contactName: "Family RSVP Desk",
    deadlineText: "Please confirm your attendance at your earliest convenience",
    // Optional: paste a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx") to also save responses by email
    formspreeUrl: "",
  },

  // Shareable Invitation Message
  // Supports WhatsApp formatting (*bold*, _italic_).
  // Use {url} where you want the live website link placed.
  shareMessage: [
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "",
    "_Two hearts, One beautiful journey…_",
    "With the blessings of Allah,",
    "",
    "*SAVE THE DATE*",
    "*THASLEENA & FAVAS*",
    "",
    "📅 *07 • 01 • 2027*",
    "Thursday · 10:30 AM IST",
    "",
    "📍 *GRETNA GREEN, Malayamma*",
    "Kozhikode, Kerala",
    "🗺️ Map: https://www.google.com/maps/search/?api=1&query=Gretna+Green+Malayamma+Kozhikode+Kerala",
    "",
    "Together with our families, we invite you to celebrate our special day.",
    "",
    "إِنْ شَاءَ اللَّهُ",
    "_Our Forever Begins…_",
    "",
    "✨ View invitation, venue map & RSVP:",
    "{url}",
  ].join("\n"),

  // Subtle decorative background music is intentionally omitted by default
  // to keep the static experience fast, clean, and respectful of guest devices.
  footerNote: "Made with love & prayers for Thasleena & Favas",
};
