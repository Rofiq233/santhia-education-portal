
const notices = [
  {
    category: "পরীক্ষার নোটিশ",
    date: "১৫ ডিসেম্বর, ২০২৬",
    title: "বার্ষিক পরীক্ষার ফলাফল প্রকাশ সংক্রান্ত বিজ্ঞপ্তি",
    description: "শিক্ষার্থীদের বার্ষিক পরীক্ষার ফলাফল প্রকাশের সময়সূচি ও নির্দেশনা।",
  },
  {
    category: "ভর্তি বিজ্ঞপ্তি",
    date: "১০ ডিসেম্বর, ২০২৬",
    title: "নতুন শিক্ষাবর্ষে শিক্ষার্থী ভর্তি সংক্রান্ত বিজ্ঞপ্তি",
    description: "নতুন শিক্ষাবর্ষে শিক্ষার্থী ভর্তির আবেদন ও প্রয়োজনীয় তথ্য।",
  },
  {
    category: "সাধারণ নোটিশ",
    date: "০৫ ডিসেম্বর, ২০২৬",
    title: "শিক্ষাপ্রতিষ্ঠানের তথ্য হালনাগাদ সংক্রান্ত বিজ্ঞপ্তি",
    description: "সকল শিক্ষাপ্রতিষ্ঠানকে নিজ নিজ তথ্য হালনাগাদ করার অনুরোধ।",
  },
];

export default function LatestNotices() {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            সর্বশেষ নোটিশ ও শিক্ষাবিষয়ক খবর
          </h2>

          <p className="mt-3 text-slate-500">
            সাঁথিয়ার শিক্ষা সংক্রান্ত গুরুত্বপূর্ণ বিজ্ঞপ্তি ও খবর
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {notices.map((notice, index) => (
            <article
              key={index}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {notice.category}
                </span>

                <span className="text-xs text-slate-400">
                  {notice.date}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold leading-7 text-slate-900">
                {notice.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {notice.description}
              </p>

              <button className="mt-6 text-sm font-semibold text-blue-700 hover:text-blue-900">
                বিস্তারিত পড়ুন →
              </button>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
