const STEPS = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    visual: (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-48 rounded-xl border border-black/8 bg-[#fafafa] p-4 shadow-sm">
          <div className="space-y-2">
            <div className="h-2.5 rounded-full bg-black/10 w-full" />
            <div className="h-2.5 rounded-full bg-black/10 w-4/5" />
            <div className="h-2.5 rounded-full bg-black/10 w-full" />
            <div className="h-2.5 rounded-full bg-black/10 w-3/5" />
            <div className="h-2.5 rounded-full bg-black/10 w-full" />
            <div className="h-2.5 rounded-full bg-black/10 w-2/3" />
          </div>
          <div className="mt-4 pt-3 border-t border-black/5 flex items-center gap-2">
            <div className="h-2 rounded-full bg-black/20 w-16" />
            <div className="ml-auto h-2 rounded-full bg-black/10 w-8" />
          </div>
        </div>
      </div>
    ),
    title: "Paste Anything",
    description: "Notes, emails, ideas, or messy text — any raw content works.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    visual: (
      <div className="w-full h-full flex items-center justify-center">
        <div className="flex flex-col gap-2 w-44">
          {["Summarize", "Email", "Tasks", "Rewrite"].map((label, i) => (
            <div
              key={label}
              className={`px-4 py-2.5 rounded-full text-sm font-medium text-center transition-all ${
                i === 0
                  ? "bg-black text-white shadow-sm"
                  : "bg-black/6 text-black/40"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    title: "Pick an Action",
    description: "Summarize, rewrite, extract tasks, or convert — one click.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    visual: (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-48 rounded-xl border border-black/8 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs text-black/40 font-medium">Output ready</span>
          </div>
          <div className="space-y-2">
            <div className="h-2.5 rounded-full bg-black/15 w-full" />
            <div className="h-2.5 rounded-full bg-black/15 w-5/6" />
            <div className="h-2.5 rounded-full bg-black/15 w-full" />
          </div>
          <div className="mt-4 flex justify-end">
            <div className="flex items-center gap-1.5 bg-black/5 rounded-full px-3 py-1">
              <div className="w-3 h-3 rounded-sm bg-black/20" />
              <span className="text-xs text-black/35">Copy</span>
            </div>
          </div>
        </div>
      </div>
    ),
    title: "Get Instant Results",
    description: "Clean, usable output — ready to copy wherever you need it.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-black/8 text-sm text-black/50 mb-8 shadow-sm">
            How It Works
          </div>
          <h2 className="text-4xl sm:text-5xl font-normal text-black tracking-tight leading-tight max-w-2xl">
            Three steps. Zero friction.
          </h2>
          <p className="mt-4 text-black/45 max-w-md text-base leading-relaxed">
            From raw text to polished output in seconds — no setup, no configuration.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="group rounded-3xl border border-black/8 bg-white overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.1)] transition-shadow duration-300"
            >
              {/* Visual area */}
              <div className="h-52 bg-[#f7f7f7] border-b border-black/5 p-6">
                {step.visual}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-black/5 text-black/50 mb-4">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-black mb-1.5">{step.title}</h3>
                <p className="text-sm text-black/45 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
