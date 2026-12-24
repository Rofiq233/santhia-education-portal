
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-5 pt-16 text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Portal Info */}
        <div>
          <Link href="/" className="text-2xl font-bold text-white">
            সাঁথিয়া<span className="text-blue-400"> শিক্ষা</span>
          </Link>

          <p className="mt-5 text-sm leading-7 text-slate-400">
            সাঁথিয়া উপজেলার সকল শিক্ষাপ্রতিষ্ঠানের তথ্য, ফলাফল,
            শিক্ষক ও শিক্ষাবিষয়ক গুরুত্বপূর্ণ তথ্যের একটি নির্ভরযোগ্য
            ডিজিটাল প্ল্যাটফর্ম।
          </p>
        </div>

        {/* Important Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            গুরুত্বপূর্ণ লিংক
          </h3>

          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-blue-400">হোম</Link></li>
            <li><Link href="/institutions" className="hover:text-blue-400">সকল প্রতিষ্ঠান</Link></li>
            <li><Link href="/teachers" className="hover:text-blue-400">শিক্ষক তালিকা</Link></li>
            <li><Link href="/results" className="hover:text-blue-400">পরীক্ষার ফলাফল</Link></li>
            <li><Link href="/rankings" className="hover:text-blue-400">প্রতিষ্ঠানের র‍্যাংকিং</Link></li>
          </ul>
        </div>

        {/* Institution Types */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            প্রতিষ্ঠানের ধরন
          </h3>

          <ul className="space-y-3 text-sm">
            <li>স্কুল ও উচ্চ বিদ্যালয়</li>
            <li>কলেজ</li>
            <li>মাদ্রাসা</li>
            <li>কিন্ডারগার্টেন</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold text-white">
            যোগাযোগ
          </h3>

          <ul className="space-y-3 text-sm text-slate-400">
            <li>📍 সাঁথিয়া, পাবনা, বাংলাদেশ</li>
            <li>✉️ যোগাযোগের ইমেইল: [ইমেইল যুক্ত হবে]</li>
            <li>🌐 সাঁথিয়া শিক্ষা পোর্টাল</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-sm text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} সাঁথিয়া শিক্ষা পোর্টাল। সর্বস্বত্ব সংরক্ষিত।
          </p>

          <p>
            শিক্ষার তথ্য সবার জন্য সহজলভ্য করার উদ্যোগ।
          </p>
        </div>
      </div>
    </footer>
  );
}
