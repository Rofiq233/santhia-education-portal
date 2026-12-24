
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-blue-700">
          Santia<span className="text-slate-800">Edu.</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-blue-700">
            হোম
          </Link>

          <Link href="/institutions" className="text-sm font-medium text-slate-600 hover:text-blue-700">
            প্রতিষ্ঠানসমূহ
          </Link>

          <Link href="/teachers" className="text-sm font-medium text-slate-600 hover:text-blue-700">
            শিক্ষকবৃন্দ
          </Link>

          <Link href="/results" className="text-sm font-medium text-slate-600 hover:text-blue-700">
            ফলাফল
          </Link>
        </nav>

        {/* Language */}
        <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700">
          বাংলা | EN
        </button>

      </div>
    </header>
  );
}
