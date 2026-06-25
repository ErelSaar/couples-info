export const metadata = {
  title: "Privacy Policy — Couples",
};

export default function Privacy() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold text-stone-800 mb-2">
        Privacy Policy
      </h1>
      <p className="text-sm text-stone-400 mb-10">Last updated: June 2026</p>

      <div className="space-y-8 text-stone-600 text-[15px] leading-relaxed">
        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            What is Couples?
          </h2>
          <p>
            Couples is a shared home app for two partners. It helps couples
            manage the everyday rhythm of their home together — shopping lists,
            gentle requests, things to notice around the home, and moments
            they&apos;re looking forward to.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Information we collect
          </h2>
          <p className="mb-3">
            To provide the Couples experience, we collect the following
            information when you use the app:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-stone-500">
            <li>Email address</li>
            <li>Display name</li>
            <li>Account identifier</li>
            <li>Couple and shared home information</li>
            <li>Shopping list items you add</li>
            <li>Requests you send or receive with your partner</li>
            <li>Notice board items</li>
            <li>Shared moments and event countdowns</li>
            <li>
              Basic technical information needed to operate and maintain the app
              (such as device type and app version)
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            How we use your information
          </h2>
          <p className="mb-3">We use the information we collect to:</p>
          <ul className="list-disc list-inside space-y-1.5 text-stone-500">
            <li>Create and manage your account</li>
            <li>Let you and your partner share a home space</li>
            <li>
              Sync shopping lists, requests, notices, and moments between
              partners
            </li>
            <li>Provide support when you need help</li>
            <li>Improve the reliability and experience of the app</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Data storage
          </h2>
          <p>
            Couples uses{" "}
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-700 underline underline-offset-2"
            >
              Supabase
            </a>{" "}
            to provide authentication, database hosting, and real-time syncing.
            Your data is stored on Supabase&apos;s infrastructure. By using
            Couples, you acknowledge that your data is processed through this
            service.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Data sharing
          </h2>
          <p className="mb-3">
            We do not sell your personal information. We do not use your data
            for advertising or tracking.
          </p>
          <p>
            A limited amount of data may be processed by third-party service
            providers that we rely on to operate the app (such as Supabase for
            data storage). These providers are only given access to the
            information necessary to perform their function.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Your content
          </h2>
          <p>
            You are responsible for the content you add to Couples — including
            shopping items, requests, notices, and moments. Please do not add
            sensitive personal information that you would not want stored in a
            shared app.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Account deletion
          </h2>
          <p className="mb-3">
            You can delete your Couples account directly from inside the app:
          </p>
          <p className="font-medium text-stone-700">
            Couples app → Settings → Delete Account
          </p>
          <p className="mt-3">
            You can also contact us at{" "}
            <a
              href="mailto:erelxsaar@gmail.com"
              className="text-stone-700 underline underline-offset-2"
            >
              erelxsaar@gmail.com
            </a>{" "}
            and we will assist you.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Children
          </h2>
          <p>
            Couples is not intended for children under the age of 13. We do not
            knowingly collect information from children. If you believe a child
            has provided us with personal data, please contact us and we will
            take appropriate steps.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Security
          </h2>
          <p>
            We take reasonable steps to protect your information. However, no
            system is perfectly secure, and we cannot guarantee the absolute
            security of data transmitted or stored.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Changes to this policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. If we make
            meaningful changes, we will update the date at the top of this page.
            Continued use of the app after changes have been made indicates your
            acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-800 mb-2">
            Contact
          </h2>
          <p>
            If you have questions or concerns about this Privacy Policy, please
            reach out at{" "}
            <a
              href="mailto:erelxsaar@gmail.com"
              className="text-stone-700 underline underline-offset-2"
            >
              erelxsaar@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
