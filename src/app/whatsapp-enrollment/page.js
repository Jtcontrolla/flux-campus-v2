import WhatsAppEnrollment from "@/components/enrollment/WhatsAppEnrollment";

export const metadata = {
  title: "Enroll via WhatsApp",
  description:
    "Enrollment at Flux Campus is handled personally by our admin team on WhatsApp — no checkout, just a real human walking you through it.",
  alternates: { canonical: "/whatsapp-enrollment" }
};

export default function Page() {
  return <WhatsAppEnrollment />;
}
