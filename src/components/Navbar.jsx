import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-[#fbfaf6]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-base font-bold text-stone-950">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-700 text-sm text-white">AI</span>
          Nutrition
        </Link>
        <nav className="flex items-center gap-2 text-sm font-medium text-stone-700">
          <Link href="/dashboard" className="rounded-md px-3 py-2 hover:bg-white">
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
