// Single source of truth for contact details, enrollment links and socials.
// Values here come from the existing site. Social profiles that could not be
// verified are read from env vars so nobody gets sent to the wrong account.

export const SITE_NAME = "Flux Campus";
export const SITE_TAGLINE = "Build Skills. Build Things. Build the Future.";
export const SITE_DESCRIPTION =
  "Flux Campus is the online-first academy replicating the live classroom in the digital era. Real tutors, real community, real outcomes in AI, design, development and more.";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const CONTACT_EMAIL = "info@fluxcreativetech.com";

export const WHATSAPP_NUMBER = "2349019338724";
export const WHATSAPP_ENROLL_MESSAGE =
  "Hello Flux Campus, I'm interested in enrolling in one of your courses. I would like to know more about the available programs and enrollment process.";

export function whatsappLink(message = WHATSAPP_ENROLL_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/FxCKf6bnbl62iUsse8yz0s?mode=gi_t";

export const SCHOLARSHIP_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeU6jEECXj5r7TLSf2STjiWv5lkW1zTrT53vOuJjeUqIK7wnA/viewform?usp=sharing&ouid=103802511792012202931";

export const MEDIUM_URL = "https://medium.com/@fluxcreativetech";

// Official profiles (@fluxcampus). Each can be overridden in Vercel with the
// matching NEXT_PUBLIC_* variable. A platform without a URL is not rendered.
export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/fluxcampus" },
  { id: "x", label: "X", href: process.env.NEXT_PUBLIC_X_URL || "https://x.com/fluxcampus" },
  { id: "tiktok", label: "TikTok", href: process.env.NEXT_PUBLIC_TIKTOK_URL || "https://www.tiktok.com/@fluxcampus" },
  { id: "facebook", label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/fluxcampus" },
  { id: "linkedin", label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "" },
  { id: "medium", label: "Medium", href: MEDIUM_URL },
  { id: "whatsapp", label: "WhatsApp community", href: WHATSAPP_COMMUNITY_URL }
].filter((link) => link.href);
