
const categories = [
  {
    title: "স্কুল",
    subtitle: "Schools",
    icon: "🏫",
    description: "সাঁথিয়ার সকল স্কুল খুঁজে দেখুন",
  },
  {
    title: "কলেজ",
    subtitle: "Colleges",
    icon: "🎓",
    description: "সকল কলেজের তথ্য দেখুন",
  },
  {
    title: "মাদ্রাসা",
    subtitle: "Madrasas",
    icon: "🕌",
    description: "মাদ্রাসার তালিকা দেখুন",
  },
  {
    title: "কিন্ডারগার্টেন",
    subtitle: "Kindergartens",
    icon: "🧒",
    description: "সকল KG স্কুল খুঁজে দেখুন",
  },
];

export default function InstitutionCategories() {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            প্রতিষ্ঠানের ধরন
          </h2>

          <p className="mt-3 text-slate-500">
            আপনার পছন্দের শিক্ষাপ্রতিষ্ঠান খুঁজে নিন
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-200 bg-white p-7 text-center transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition group-hover:bg-blue-100">
                {item.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-blue-600">
                {item.subtitle}
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
