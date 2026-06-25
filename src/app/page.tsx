import Link from "next/link";

const features = [
  {
    title: "Shared shopping",
    description:
      "Build a shared list together. Add items as you think of them, check them off as you go. No more forgetting the one thing you needed.",
    icon: "🛒",
  },
  {
    title: "Gentle requests",
    description:
      "Ask your partner for something without it becoming a conversation. A soft nudge, left at the right moment.",
    icon: "✉️",
  },
  {
    title: "Notice board",
    description:
      "Leave things to notice around the home — a flickering light, a plant that needs water, something that needs attention.",
    icon: "📋",
  },
  {
    title: "Moments countdown",
    description:
      "Mark the things you're looking forward to together. A trip, a dinner, a quiet weekend. A shared sense of anticipation.",
    icon: "✨",
  },
];

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6">
      {/* Hero */}
      <section className="py-20 sm:py-28 text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold text-stone-800 leading-tight tracking-tight mb-5">
          A shared home app for two.
        </h1>
        <p className="text-lg sm:text-xl text-stone-500 max-w-xl mx-auto leading-relaxed mb-10">
          Couples helps partners manage shopping, gentle requests, things to
          notice at home, and moments they&apos;re looking forward to together.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/privacy"
            className="rounded-full border border-stone-200 bg-white px-6 py-2.5 text-sm text-stone-600 hover:border-stone-300 hover:text-stone-800 transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/support"
            className="rounded-full bg-stone-800 px-6 py-2.5 text-sm text-white hover:bg-stone-700 transition-colors"
          >
            Support
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="pb-20 sm:pb-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white border border-stone-100 p-7"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h2 className="text-base font-semibold text-stone-800 mb-2">
                {f.title}
              </h2>
              <p className="text-sm text-stone-500 leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
