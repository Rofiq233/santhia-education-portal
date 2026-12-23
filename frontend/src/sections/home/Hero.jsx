
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 px-5 py-24 text-white">

      <div className="relative z-10 mx-auto max-w-7xl text-center">

        <span className="inline-block rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-sm text-blue-100">
          Education Information Platform
        </span>

        <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Discover Every Educational Institution in Santhia
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
          Find schools, colleges, madrasas and teachers across Santhia Upazila, Pabna.
        </p>

        <div className="mx-auto mt-10 max-w-2xl">
          <input
            type="text"
            placeholder="Search institution by name..."
            className="w-full rounded-xl bg-white px-6 py-4 text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>

      </div>
    </section>
  );
}
