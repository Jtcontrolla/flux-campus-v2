"use client";

import { FORM_TYPES } from "@/lib/forms";
import { Honeypot, SelectField, TextArea, TextField } from "./Field";
import { ErrorBanner, SubmitButton, SuccessPanel } from "./FormStatus";
import { COURSE_OPTIONS } from "./courseOptions";
import { useFormSubmit } from "./useFormSubmit";

export default function StudentInquiryForm({ defaultCourse = "" }) {
  const { bind, submit, status, message, reset, formRef } = useFormSubmit(FORM_TYPES.STUDENT_INQUIRY, {
    initialValues: { course: defaultCourse }
  });

  if (status === "success") {
    return (
      <SuccessPanel
        title="Inquiry received"
        body="Thanks — our admissions team will reply by email or WhatsApp, usually within one working day."
        onReset={reset}
        resetLabel="Send another inquiry"
      />
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative space-y-5" aria-label="Student inquiry">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full name" required autoComplete="name" placeholder="Ada Okafor" {...bind("fullName")} />
        <TextField label="Email" type="email" required autoComplete="email" placeholder="you@example.com" {...bind("email")} />
        <TextField
          label="Phone / WhatsApp"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder="+234 800 000 0000"
          hint="Include country code"
          {...bind("phone")}
        />
        <TextField label="Country / location" required autoComplete="country-name" placeholder="Lagos, Nigeria" {...bind("location")} />
      </div>
      <SelectField label="Course of interest" required options={COURSE_OPTIONS} placeholder="Choose a course" {...bind("course")} />
      <TextArea label="Why did you choose this course?" required rows={3} placeholder="What drew you to it?" {...bind("reason")} />
      <TextArea label="What do you want to learn?" required rows={3} placeholder="Skills, tools or outcomes you're after" {...bind("goals")} />
      <TextArea label="Additional message" rows={3} placeholder="Anything else we should know" {...bind("message")} />
      <ErrorBanner status={status} message={message} />
      <SubmitButton status={status}>Send inquiry</SubmitButton>
      <p className="text-center text-xs text-subtle">We only use your details to respond to this inquiry.</p>
    </form>
  );
}
