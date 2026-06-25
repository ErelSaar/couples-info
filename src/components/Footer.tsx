import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-100 mt-16">
      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-400">
        <span className="font-medium text-stone-500">Couples</span>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/privacy" className="hover:text-stone-600 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/support" className="hover:text-stone-600 transition-colors">
            Support
          </Link>
          <Link href="/delete-account" className="hover:text-stone-600 transition-colors">
            Delete Account
          </Link>
          <a
            href="mailto:erelxsaar@gmail.com"
            className="hover:text-stone-600 transition-colors"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
