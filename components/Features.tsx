const FEATURES = [
  {
    num: "01",
    title: "Summarize Anything Instantly",
    description: "Compress long documents, threads, and notes into sharp, scannable summaries.",
  },
  {
    num: "02",
    title: "Turn Notes Into Emails",
    description: "Convert your rough bullet points into professional, ready-to-send emails.",
  },
  {
    num: "03",
    title: "Extract Action Items",
    description: "Pull every task and next step from meetings, emails, or docs automatically.",
  },
  {
    num: "04",
    title: "Convert Ideas Into Checklists",
    description: "Take a brain dump and get a structured, prioritized checklist in return.",
  },
  {
    num: "05",
    title: "Generate SOPs",
    description: "Turn process notes into clear, repeatable standard operating procedures.",
  },
  {
    num: "06",
    title: "Rewrite With Clarity",
    description: "Polish unclear or verbose text into concise, confident writing instantly.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-black/8 text-sm text-black/50 mb-8 shadow-sm">
            Features
          </div>
          <h2 className="text-4xl sm:text-5xl font-normal text-black tracking-tight leading-tight max-w-3xl">
            Intelligent features built for modern teams
          </h2>
          <p className="mt-4 text-black/45 max-w-md text-base leading-relaxed">
            Six powerful transformations that cover 90% of what knowledge workers do all day.
          </p>
        </div>

        {/* Grid — matches screenshot 3: tall cards with number badge, then title + desc at bottom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.num}
              className="group relative rounded-3xl border border-black/8 bg-white overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.1)] transition-shadow duration-300 flex flex-col"
            >
              {/* Top area — number badge + generous space */}
              <div className="flex-1 p-6 min-h-40">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-black/5 text-black/40 text-sm font-mono font-semibold">
                  {feature.num}
                </span>
              </div>

              {/* Bottom content */}
              <div className="p-6 pt-0">
                <h3 className="text-lg font-bold text-black mb-2">{feature.title}</h3>
                <p className="text-sm text-black/45 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
