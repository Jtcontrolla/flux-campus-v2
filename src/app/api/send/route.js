import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// All form submissions land in this inbox regardless of which form sent them.
const TO_EMAIL = "info@fluxcreativetech.com";

// Resend sandbox sender — works without a verified domain. Swap for a
// fluxcreativetech.com address once that domain is verified in Resend.
const FROM_EMAIL = "onboarding@resend.dev";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The three form `type` values this endpoint understands. Any other value
// (or a missing one) is rejected before we look at the rest of the body.
const FORM_TYPES = {
  INSTRUCTOR: "Apply for instructor",
  INQUIRY: "flux Campus inquiry",
  COURSE_ENROLLMENT: "Flux campus Course enrollment",
};

// Checks that every field in `required` is present and non-blank on `body`.
// Returns an array of the missing field names (empty array = all present).
function findMissingFields(body, required) {
  return required.filter((field) => !String(body[field] ?? "").trim());
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const { type } = body ?? {};

  if (!type || typeof type !== "string") {
    return Response.json(
      { error: "Missing required field: type." },
      { status: 400 }
    );
  }

  // Each branch below validates the fields for its specific form, then
  // builds a subject/HTML body tailored to that form before sending.
  let subject;
  let html;

  if (type === FORM_TYPES.INSTRUCTOR) {
    // Instructor application form (src/app/become-instructor/page.js):
    // FullName, Email, Portfolio, Subject, message.
    const { FullName, Email, Portfolio, Subject, message } = body;

    const missing = findMissingFields(body, [
      "FullName",
      "Email",
      "Portfolio",
      "Subject",
      "message",
    ]);
    if (missing.length > 0) {
      return Response.json(
        { error: `Missing required field(s): ${missing.join(", ")}` },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(Email)) {
      return Response.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    subject = `New Instructor Application: ${FullName}`;
    html = `
      <h2>New Instructor Application</h2>
      <p><strong>Full Name:</strong> ${FullName}</p>
      <p><strong>Email:</strong> ${Email}</p>
      <p><strong>LinkedIn/Portfolio:</strong> ${Portfolio}</p>
      <p><strong>Track they want to teach:</strong> ${Subject}</p>
      <p><strong>Why they'd be a great fit:</strong></p>
      <p>${message}</p>
    `;
  } else if (type === FORM_TYPES.INQUIRY) {
    // General inquiry form, "Send a message" card (src/app/contact/page.js):
    // Name, Email, Message.
    const { Name, Email, Message } = body;

    const missing = findMissingFields(body, ["Name", "Email", "Message"]);
    if (missing.length > 0) {
      return Response.json(
        { error: `Missing required field(s): ${missing.join(", ")}` },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(Email)) {
      return Response.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    subject = `New General Inquiry: ${Name}`;
    html = `
      <h2>New General Inquiry</h2>
      <p><strong>Name:</strong> ${Name}</p>
      <p><strong>Email:</strong> ${Email}</p>
      <p><strong>Message:</strong></p>
      <p>${Message}</p>
    `;
  } else if (type === FORM_TYPES.COURSE_ENROLLMENT) {
    // Course interest form, "Book a session" card (src/app/contact/page.js):
    // Name and CourseInterest are required; PreferredTime and Reason are
    // optional on that form, so they're included only when present.
    const { Name, CourseInterest, PreferredTime, Reason } = body;

    const missing = findMissingFields(body, ["Name", "CourseInterest"]);
    if (missing.length > 0) {
      return Response.json(
        { error: `Missing required field(s): ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    subject = `New Course Session Booking: ${Name}`;
    html = `
      <h2>New Course Session Booking</h2>
      <p><strong>Name:</strong> ${Name}</p>
      <p><strong>Course interest:</strong> ${CourseInterest}</p>
      ${PreferredTime ? `<p><strong>Preferred time:</strong> ${PreferredTime}</p>` : ""}
      ${Reason ? `<p><strong>Reason:</strong></p><p>${Reason}</p>` : ""}
    `;
  } else {
    return Response.json(
      { error: `Unknown form type: "${type}".` },
      { status: 400 }
    );
  }

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      subject,
      html,
    });

    if (error) {
      return Response.json(
        { error: "Failed to send email." },
        { status: 500 }
      );
    }

    return Response.json({ success: true }, { status: 200 });
  } catch {
    return Response.json({ error: "Failed to send email." }, { status: 500 });
  }
}
