/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — the one place for business details.
 *  Edit text here and every page updates.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Fresh Start Decluttering",
  legalName: "Fresh Start Decluttering LLC",
  founder: "Kyra",
  tagline: "Professional Organizer",
  city: "Charlottesville",
  region: "VA",
  serviceAreaNote:
    "I serve Charlottesville, VA, and the surrounding areas, and I’m happy to travel across the state to assist you.",
  footerNote:
    "Fresh Start Decluttering LLC is a founder-led, insured company based in Charlottesville, VA.",

  rate: {
    perHour: 95,
    minimumHours: 4,
  },

  social: {
    instagram: "https://www.instagram.com/freshstartdeclutteringllc/",
    facebook: "https://www.facebook.com/profile.php?id=61560540691687",
  },

  /** Default social-share image (relative to /public). */
  ogImage: "images/people/kyra.jpg",
} as const;

/**
 * CONTACT FORM
 * ------------
 * GitHub Pages can only serve static files, so form submissions are sent to
 * Web3Forms (https://web3forms.com), which emails them to the business inbox.
 *
 * To set up or change the destination email:
 *   1. Go to https://web3forms.com, enter the email that should receive inquiries.
 *   2. Copy the Access Key they email you and paste it below.
 * The access key is designed to be public; it can only send mail to that one inbox.
 */
export const contactForm = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  /**
   * Show an hCaptcha "I am human" check (free with Web3Forms, replaces the old
   * site's reCAPTCHA). For it to be *required*, also turn on hCaptcha for the
   * form in the Web3Forms dashboard. Set to false to hide it.
   */
  captcha: true,
  subject: "New inquiry from freshstartdecluttering.net",
  fromName: "Fresh Start Decluttering Website",
  successMessage: "Thank you! Your submission has been received!",
  errorMessage: "Oops! Something went wrong while submitting the form. Please try again.",
} as const;

/** Main navigation. `href` values are relative to the site root. */
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Results", href: "/#results" },
  { label: "About", href: "/about" },
] as const;
