
const rankings = [
  {
    position: 1,
    name: "সাঁথিয়া সরকারি পাইলট উচ্চ বিদ্যালয়",
    passRate: "98%",
    gpa: "45",
  },
  {
    position: 2,
    name: "সাঁথিয়া সরকারি কলেজ",
    passRate: "95%",
    gpa: "38",
  },
  {
    position: 3,
    name: "নাগডেমড়া উচ্চ বিদ্যালয়",
    passRate: "92%",
    gpa: "30",
  },
];

export default function EducationRankings() {
  return (
    <section className="bg-slate-950 px-5 py-16 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Academic Excellence
          </span>

          <h2 className="mt-3 text-3xl font-bold">
            শিক্ষা ফলাফল ও র‍্যাংকিং
          </h2>

          <p className="mt-3 text-slate-400">
            ফলাফলের ভিত্তিতে শিক্ষাপ্রতিষ্ঠানের অগ্রগতি দেখুন
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">সর্বোচ্চ পাসের হার</p>
            <h3 className="mt-3 text-4xl font-bold text-green-400">
              98%
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Demo Statistics
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">মোট GPA-5</p>
            <h3 className="mt-3 text-4xl font-bold text-blue-400">
              113
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Demo Statistics
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-slate-400">র‍্যাংকিং তালিকা</p>
            <h3 className="mt-3 text-4xl font-bold text-yellow-400">
              Top 3
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Featured Institutions
            </p>
          </div>

        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
          <div className="border-b border-white/10 bg-white/5 px-6 py-5">
            <h3 className="text-lg font-bold">
              শীর্ষ শিক্ষাপ্রতিষ্ঠান
            </h3>
          </div>

          <div className="divide-y divide-white/10">
            {rankings.map((item) => (
              <div
                key={item.position}
                className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold">
                    {item.position}
                  </span>

                  <h4 className="font-semibold">
                    {item.name}
                  </h4>
                </div>

                <div className="flex gap-6 pl-14 text-sm sm:pl-0">
                  <p>
                    <span className="text-slate-400">পাসের হার </span>
                    <span className="font-bold text-green-400">
                      {item.passRate}
                    </span>
                  </p>

                  <p>
                    <span className="text-slate-400">GPA-5 </span>
                    <span className="font-bold text-blue-400">
                      {item.gpa}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
