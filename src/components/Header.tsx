import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-stone-100 bg-[#fdf8f4]">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-stone-800 font-semibold text-lg tracking-tight">
          Couples
        </Link>
        <nav className="flex gap-6 text-sm text-stone-500">
          <Link href="/support" className="hover:text-stone-800 transition-colors">
            Support
          </Link>
          <Link href="/privacy" className="hover:text-stone-800 transition-colors">
            Privacy
          </Link>
        </nav>
      </div>
    </header>
  );
}
