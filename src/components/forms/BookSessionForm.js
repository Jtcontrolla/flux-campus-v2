"use client";

import { FORM_TYPES } from "@/lib/forms";
import { Honeypot, SelectField, TextArea, TextField } from "./Field";
import { ErrorBanner, SubmitButton, SuccessPanel } from "./FormStatus";
import { COURSE_OPTIONS } from "./courseOptions";
import { useFormSubmit } from "./useFormSubmit";

export default function BookSessionForm() {
  const { bind, submit, status, message, reset, formRef } = useFormSubmit(FORM_TYPES.COURSE_ENROLLMENT);

  if (status === "success") {
    return <SuccessPanel title="Session requested" body="We'll confirm a time with you by email shortly." onReset={reset} resetLabel="Book another" />;
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative space-y-5" aria-label="Book a session">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" required autoComplete="name" {...bind("Name")} />
        <TextField label="Email" type="email" required autoComplete="email" hint="So we can confirm" {...bind("Email")} />
      </div>
      <SelectField label="Course interest" required options={COURSE_OPTIONS} placeholder="Choose a course" {...bind("CourseInterest")} />
      <TextField label="Preferred time" type="datetime-local" {...bind("PreferredTime")} />
      <TextArea label="Reason" rows={4} {...bind("Reason")} />
      <ErrorBanner status={status} message={message} />
      <SubmitButton status={status} loadingText="Booking…">
        Book Session
      </SubmitButton>
    </form>
  );
}
