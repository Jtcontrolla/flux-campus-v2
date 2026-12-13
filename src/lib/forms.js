// Shared form definitions and validation. Imported by the browser forms (for
// instant feedback) and by /api/send (the authority). Never trust the client.

import { COURSES } from "@/lib/courses";

export const FORM_TYPES = {
  STUDENT_INQUIRY: "Flux Campus student inquiry",
  INSTRUCTOR: "Apply for instructor",
  INQUIRY: "flux Campus inquiry",
  COURSE_ENROLLMENT: "Flux campus Course enrollment"
};

export const COURSE_TITLES = COURSES.map((course) => course.title);

export const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

// International numbers: optional +, then 7–15 digits with spaces, dashes,
// dots or brackets between them.
export function isValidPhone(value) {
  const v = String(value || "").trim();
  if (!/^\+?[\d\s().-]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

const req = (label, max, extra) => ({ label, required: true, max, ...extra });
const opt = (label, max, extra) => ({ label, required: false, max, ...extra });

// Field schema per form type. Keys are the JSON body keys.
export const FORM_SCHEMAS = {
  [FORM_TYPES.STUDENT_INQUIRY]: {
    fullName: req("Full name", 100),
    email: req("Email", 200, { kind: "email" }),
    phone: req("Phone / WhatsApp", 40, { kind: "phone" }),
    location: req("Country / location", 100),
    course: req("Course of interest", 120, { kind: "course" }),
    reason: req("Reason for choosing this course", 2000, { multiline: true }),
    goals: req("What you want to learn", 2000, { multiline: true }),
    message: opt("Additional message", 3000, { multiline: true })
  },
  [FORM_TYPES.INQUIRY]: {
    Name: req("Name", 100),
    Email: req("Email", 200, { kind: "email" }),
    Message: req("Message", 3000, { multiline: true })
  },
  [FORM_TYPES.COURSE_ENROLLMENT]: {
    Name: req("Name", 100),
    Email: req("Email", 200, { kind: "email" }),
    CourseInterest: req("Course interest", 120, { kind: "course" }),
    PreferredTime: opt("Preferred time", 40),
    Reason: opt("Reason", 2000, { multiline: true })
  },
  [FORM_TYPES.INSTRUCTOR]: {
    FullName: req("Full name", 100),
    Email: req("Email", 200, { kind: "email" }),
    Portfolio: req("LinkedIn / portfolio", 300),
    Subject: req("Track to teach", 120),
    message: req("Why you'd be a great fit", 3000, { multiline: true })
  }
};

// Returns { values, errors } where values are trimmed strings limited to the
// schema's keys, and errors maps field -> message.
export function validateForm(type, input) {
  const schema = FORM_SCHEMAS[type];
  const values = {};
  const errors = {};
  if (!schema) return { values, errors: { type: "Unknown form type." } };

  for (const [key, rule] of Object.entries(schema)) {
    const raw = input?.[key];
    const value = typeof raw === "string" ? raw.trim() : raw == null ? "" : String(raw).trim();
    values[key] = value;

    if (!value) {
      if (rule.required) errors[key] = `${rule.label} is required.`;
      continue;
    }
    if (value.length > rule.max) {
      errors[key] = `${rule.label} must be ${rule.max} characters or fewer.`;
      continue;
    }
    if (rule.kind === "email" && !EMAIL_REGEX.test(value)) errors[key] = "Enter a valid email address.";
    if (rule.kind === "phone" && !isValidPhone(value)) errors[key] = "Enter a valid phone number, including country code.";
    if (rule.kind === "course" && !COURSE_TITLES.includes(value)) errors[key] = "Choose a course from the list.";
  }
  return { values, errors };
}
