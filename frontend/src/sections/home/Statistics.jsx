
const statistics = [
  { title: "মোট প্রতিষ্ঠান", count: "250+", icon: "🏫" },
  { title: "স্কুল", count: "150+", icon: "📚" },
  { title: "কলেজ", count: "25+", icon: "🎓" },
  { title: "মাদ্রাসা", count: "50+", icon: "🕌" },
  { title: "কিন্ডারগার্টেন", count: "25+", icon: "🧒" },
];

export default function Statistics() {
  return (
    <section className="bg-slate-50 px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            সাঁথিয়ার শিক্ষা পরিসংখ্যান
          </h2>

          <p className="mt-3 text-slate-500">
            এক নজরে সাঁথিয়া উপজেলার শিক্ষাপ্রতিষ্ঠানের তথ্য
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {statistics.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
            >
              <div className="text-3xl">{item.icon}</div>

              <h3 className="mt-4 text-3xl font-bold text-blue-700">
                {item.count}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-600">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
