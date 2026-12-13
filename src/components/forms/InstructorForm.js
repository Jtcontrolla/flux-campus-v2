"use client";

import { FORM_TYPES } from "@/lib/forms";
import { Honeypot, TextArea, TextField } from "./Field";
import { ErrorBanner, SubmitButton, SuccessPanel } from "./FormStatus";
import { useFormSubmit } from "./useFormSubmit";

// Existing rule from the original form: applications must use a Gmail address.
const gmailOnly = (values, errors) =>
  !errors.Email && values.Email && !values.Email.trim().toLowerCase().endsWith("@gmail.com")
    ? { Email: "Please enter a valid email ending with @gmail.com" }
    : {};

export default function InstructorForm() {
  const { bind, submit, status, message, reset, values, formRef } = useFormSubmit(FORM_TYPES.INSTRUCTOR, {
    extraValidate: gmailOnly
  });

  if (status === "success") {
    return (
      <SuccessPanel
        title="Application Received!"
        body={`Thanks for applying${values.FullName ? `, ${values.FullName}` : ""}! Our team will review your details and get back to you soon.`}
        onReset={reset}
        resetLabel="Submit another application"
      />
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative space-y-5" aria-label="Instructor application">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full Name" required autoComplete="name" {...bind("FullName")} />
        <TextField label="Email" type="email" required autoComplete="email" hint="Gmail address" {...bind("Email")} />
      </div>
      <TextField label="Linkedin/Portfolio" required type="url" inputMode="url" placeholder="https://" {...bind("Portfolio")} />
      <TextField label="Track you want to teach" required placeholder="e.g. Product Design" {...bind("Subject")} />
      <TextArea label="Why you will be a great fit" required rows={5} {...bind("message")} />
      <ErrorBanner status={status} message={message} />
      <SubmitButton status={status} loadingText="Submitting…">
        Apply as instructor
      </SubmitButton>
    </form>
  );
}
