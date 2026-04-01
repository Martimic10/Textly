export default function Differentiator() {
  return (
    <section className="py-16 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-black/8 text-sm text-black/50 mb-8 shadow-sm">
            The Textly difference
          </div>
          <h2 className="text-4xl sm:text-5xl font-normal text-black tracking-tight leading-tight max-w-2xl">
            Stop prompting AI
          </h2>
          <p className="mt-4 text-black/45 max-w-lg text-base leading-relaxed">
            Most tools make you think harder. Textly does the thinking for you.
          </p>
        </div>

        {/* Comparison cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {/* Without Textly */}
          <div className="rounded-3xl border border-black/8 bg-white overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <div className="px-6 pt-6 pb-4 border-b border-black/5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-black/20" />
                <span className="text-xs font-semibold text-black/40 uppercase tracking-wider">Without Textly</span>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {[
                  "Open ChatGPT",
                  "Write the perfect prompt",
                  "Tweak it three times",
                  "Copy, reformat, edit",
                  "15 minutes later…",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-black/40">
                    <span className="w-5 h-5 rounded-full border border-black/10 flex items-center justify-center shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* With Textly */}
          <div className="rounded-3xl border border-black/8 bg-black overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.12)]">
            <div className="px-6 pt-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs font-semibold text-white/50 uppercase tracking-wider">With Textly</span>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {[
                  "Paste your text",
                  "Click one button",
                  "Done.",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white/70">
                    <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
