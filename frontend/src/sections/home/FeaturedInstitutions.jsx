
const institutions = [
  {
    name: "সাঁথিয়া সরকারি পাইলট উচ্চ বিদ্যালয়",
    type: "মাধ্যমিক বিদ্যালয়",
    location: "সাঁথিয়া পৌরসভা",
    eiin: "125001",
  },
  {
    name: "সাঁথিয়া সরকারি কলেজ",
    type: "কলেজ",
    location: "সাঁথিয়া পৌরসভা",
    eiin: "125002",
  },
  {
    name: "সাঁথিয়া দারুল উলুম মাদ্রাসা",
    type: "মাদ্রাসা",
    location: "সাঁথিয়া",
    eiin: "125003",
  },
];

export default function FeaturedInstitutions() {
  return (
    <section className="bg-slate-50 px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              উল্লেখযোগ্য শিক্ষাপ্রতিষ্ঠান
            </h2>
            <p className="mt-3 text-slate-500">
              সাঁথিয়া উপজেলার কিছু শিক্ষাপ্রতিষ্ঠান এক নজরে
            </p>
          </div>

          <button className="w-fit rounded-lg border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white">
            সব প্রতিষ্ঠান দেখুন →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {institutions.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                🏫
              </div>

              <h3 className="mt-5 text-lg font-bold leading-7 text-slate-900">
                {item.name}
              </h3>

              <span className="mt-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {item.type}
              </span>

              <div className="mt-5 space-y-2 text-sm text-slate-500">
                <p>📍 অবস্থান: {item.location}</p>
                <p>EIIN: {item.eiin}</p>
              </div>

              <button className="mt-6 w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                বিস্তারিত দেখুন →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
