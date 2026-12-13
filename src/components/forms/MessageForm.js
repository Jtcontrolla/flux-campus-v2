"use client";

import { FORM_TYPES } from "@/lib/forms";
import { Honeypot, TextArea, TextField } from "./Field";
import { ErrorBanner, SubmitButton, SuccessPanel } from "./FormStatus";
import { useFormSubmit } from "./useFormSubmit";

export default function MessageForm() {
  const { bind, submit, status, message, reset, formRef } = useFormSubmit(FORM_TYPES.INQUIRY);

  if (status === "success") {
    return <SuccessPanel title="Message sent" body="Thanks for reaching out. We'll get back to you by email soon." onReset={reset} />;
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative space-y-5" aria-label="Send a message">
      <Honeypot />
      <TextField label="Name" required autoComplete="name" {...bind("Name")} />
      <TextField label="Email" type="email" required autoComplete="email" {...bind("Email")} />
      <TextArea label="Message" required rows={5} {...bind("Message")} />
      <ErrorBanner status={status} message={message} />
      <SubmitButton status={status}>Send Message</SubmitButton>
    </form>
  );
}
