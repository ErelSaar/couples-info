export const metadata = {
  title: "Delete Account — Couples",
};

export default function DeleteAccount() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold text-stone-800 mb-2">
        Delete Account
      </h1>
      <p className="text-stone-500 mb-10">
        You can delete your Couples account at any time.
      </p>

      <div className="space-y-4">
        <div className="rounded-2xl bg-white border border-stone-100 p-6">
          <h2 className="text-sm font-semibold text-stone-800 mb-2">
            From inside the app
          </h2>
          <p className="text-sm text-stone-500 leading-relaxed mb-4">
            The easiest way to delete your account is directly from the Couples
            app:
          </p>
          <div className="rounded-xl bg-stone-50 border border-stone-100 px-4 py-3 text-sm font-medium text-stone-700">
            Couples app → Settings → Delete Account
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-stone-100 p-6">
          <h2 className="text-sm font-semibold text-stone-800 mb-2">
            Need help?
          </h2>
          <p className="text-sm text-stone-500 leading-relaxed mb-4">
            If you have trouble deleting your account from the app, or would
            like us to handle it for you, reach out by email and we will take
            care of it.
          </p>
          <a
            href="mailto:erelxsaar@gmail.com"
            className="inline-block rounded-full bg-stone-800 px-5 py-2.5 text-sm text-white hover:bg-stone-700 transition-colors"
          >
            erelxsaar@gmail.com
          </a>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
          <h2 className="text-sm font-semibold text-stone-800 mb-2">
            Things to know before deleting
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Deleting your account will remove your access to the Couples app and
            your shared home. This may also affect shared data connected to your
            couple space, including lists, requests, and moments you have created
            together. This action cannot be undone.
          </p>
        </div>
      </div>
    </div>
  );
}
