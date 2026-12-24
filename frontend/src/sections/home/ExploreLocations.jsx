
const unions = [
  "সাঁথিয়া পৌরসভা",
  "নাগডেমড়া",
  "ধুলাউড়ি",
  "কাশিনাথপুর",
  "করমজা",
  "ক্ষেতুপাড়া",
  "গৌরীগ্রাম",
  "ধোপাদহ",
  "ভুলবাড়িয়া",
  "আর-আতাইকুলা",
];

export default function ExploreLocations() {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            এলাকা অনুযায়ী প্রতিষ্ঠান খুঁজুন
          </h2>

          <p className="mt-3 text-slate-500">
            আপনার ইউনিয়ন নির্বাচন করে শিক্ষাপ্রতিষ্ঠান খুঁজে নিন
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            ইউনিয়ন নির্বাচন করুন
          </label>

          <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-600">
            <option value="">ইউনিয়ন নির্বাচন করুন</option>

            {unions.map((union) => (
              <option key={union} value={union}>
                {union}
              </option>
            ))}
          </select>

          <label className="mb-2 mt-5 block text-sm font-semibold text-slate-700">
            ওয়ার্ড নির্বাচন করুন
          </label>

          <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-600">
            <option value="">ওয়ার্ড নির্বাচন করুন</option>
            {Array.from({ length: 9 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                ওয়ার্ড {i + 1}
              </option>
            ))}
          </select>

          <button
            className="mt-6 w-full rounded-xl bg-blue-700 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-800"
          >
            প্রতিষ্ঠান খুঁজুন →
          </button>

        </div>
      </div>
    </section>
  );
}
