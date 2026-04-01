"use client";

import { useState } from "react";

const FAQS = [
  {
    question: "What exactly does Textly do?",
    answer: "Textly takes any raw text you paste — meeting notes, emails, ideas, articles — and instantly transforms it into a more useful format. Summarize, extract tasks, generate emails, create checklists, or rewrite for clarity. No prompts needed.",
  },
  {
    question: "Do I need any AI or technical experience?",
    answer: "None at all. You paste your text, click one button, and get your output. Textly handles all the AI complexity behind the scenes so you never have to write a prompt.",
  },
  {
    question: "What types of text work best with Textly?",
    answer: "Textly works with virtually anything — meeting notes, email threads, Slack conversations, articles, rough drafts, voice transcripts, and more. The messier the input, the more Textly helps.",
  },
  {
    question: "Will I get early access if I join the waitlist?",
    answer: "Yes — everyone on the waitlist gets priority access when we open. Early users may also receive lifetime access at no cost as a thank-you for believing in us early.",
  },
  {
    question: "Is my data private?",
    answer: "Absolutely. Your text is processed securely and never stored or used to train models. We take privacy seriously and will publish a full data policy before launch.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-16 sm:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-black/8 text-sm text-black/50 mb-8 shadow-sm">
            FAQ
          </div>
          <h2 className="text-4xl sm:text-5xl font-normal text-black tracking-tight leading-tight max-w-2xl">
            All our frequently asked questions, answered
          </h2>
          <p className="mt-4 text-black/45 max-w-md text-base leading-relaxed">
            Get quick answers to the most common questions about our platform, features, and workflow.
          </p>
        </div>

        {/* Accordion items */}
        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border border-black/8 bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)] overflow-hidden"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
              >
                <span className="text-base font-medium text-black pr-4">{faq.question}</span>
                <span className={`shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-black/5 text-black/40 group-hover:bg-black/10 group-hover:text-black/60 transition-all duration-200 ${openIndex === i ? "rotate-45" : ""}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </button>

              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-black/50 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
