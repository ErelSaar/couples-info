export const metadata = {
  title: "Support — Couples",
};

const topics = [
  {
    title: "Account access",
    body: "If you cannot sign in or have lost access to your account, contact us at the email below and we will help you recover it.",
  },
  {
    title: "Joining a shared home",
    body: "To join your partner's shared home, one of you creates the home and shares the invite code. The other partner enters it from the app to connect.",
  },
  {
    title: "Invite codes",
    body: "Invite codes are generated inside the app. Go to your home settings to find or regenerate your invite code.",
  },
  {
    title: "Sync issues",
    body: "If your lists or requests are not syncing, try closing and reopening the app. Make sure both devices have an active internet connection.",
  },
  {
    title: "Deleting an account",
    body: "You can delete your account from inside the app: Settings → Delete Account. You can also contact us directly for help.",
  },
];

export default function Support() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold text-stone-800 mb-2">Support</h1>
      <p className="text-stone-500 mb-10">Need help with Couples?</p>

      <div className="space-y-4 mb-12">
        {topics.map((t) => (
          <div
            key={t.title}
            className="rounded-2xl bg-white border border-stone-100 p-6"
          >
            <h2 className="text-sm font-semibold text-stone-800 mb-1.5">
              {t.title}
            </h2>
            <p className="text-sm text-stone-500 leading-relaxed">{t.body}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-stone-50 border border-stone-100 p-6">
        <h2 className="text-sm font-semibold text-stone-800 mb-1.5">
          Still need help?
        </h2>
        <p className="text-sm text-stone-500 leading-relaxed mb-4">
          Send us an email and we&apos;ll get back to you as soon as we can.
        </p>
        <a
          href="mailto:erelxsaar@gmail.com"
          className="inline-block rounded-full bg-stone-800 px-5 py-2.5 text-sm text-white hover:bg-stone-700 transition-colors"
        >
          erelxsaar@gmail.com
        </a>
      </div>
    </div>
  );
}
