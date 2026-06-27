import {
  MessageCircle,
  Users,
  ShieldCheck,
  Clock3,
} from "lucide-react";

export default function WhatsAppEnrollmentPage() {
  const steps = [
    {
      number: "01",
      title: "Click WhatsApp",
      description: "Tap continue below.",
    },
    {
      number: "02",
      title: "Chat with admin",
      description: "Tell us your course.",
    },
    {
      number: "03",
      title: "Get onboarded",
      description: "We set you up.",
    },
    {
      number: "04",
      title: "Join class",
      description: "You're in the community.",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 px-4 py-2 text-sm text-gray-700">
            <MessageCircle size={16} className="text-purple-600" />
            Manual Onboarding
          </div>

          {/* Heading */}
          <h1 className="mt-8 text-4xl md:text-6xl font-bold text-gray-900">
            Continue on{" "}
            <span className="text-purple-600">WhatsApp.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl mx-auto text-gray-500 leading-7">
            Enrollment is manually handled by our admin team to ensure
            proper onboarding. No spam, no checkout — just a real human
            walking you through it.
          </p>

          {/* Steps */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm hover:shadow-md transition"
              >
                <p className="text-xl font-bold text-purple-600">
                  {step.number}
                </p>

                <h3 className="mt-4 font-semibold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/8801XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-7 py-3 font-medium text-white transition hover:scale-105"
            >
              Continue to WhatsApp →
            </a>

            <button className="rounded-full border border-gray-300 px-7 py-3 font-medium text-gray-700 hover:bg-gray-50">
              Join Community
            </button>
          </div>

          {/* Bottom Features */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-10 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Users size={16} className="text-purple-600" />
              Real people
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck
                size={16}
                className="text-purple-600"
              />
              Verified admin
            </div>

            <div className="flex items-center gap-2">
              <Clock3 size={16} className="text-purple-600" />
              Instant chat
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

