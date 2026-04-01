"use client";

import { useState, useEffect } from "react";

interface NavbarProps {
  onWaitlistClick: () => void;
}

const NAV_LINKS = [
  { label: "Features", id: "features" },
  { label: "Pricing", id: "pricing" },
  { label: "Docs", id: null },
  { label: "Resources", id: null },
];

export default function Navbar({ onWaitlistClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (id: string | null) => {
    setMenuOpen(false);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
  };

  const handleWaitlist = () => {
    setMenuOpen(false);
    onWaitlistClick();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#EFEFEF]/90 backdrop-blur-md border-b border-black/6"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <span className="text-lg font-bold tracking-tight text-black">Textly</span>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.id)}
                className="text-sm text-black/50 hover:text-black transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            onClick={onWaitlistClick}
            className="hidden md:inline-flex px-5 py-2.5 rounded-xl bg-black text-white text-sm font-medium hover:bg-black/80 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Join Waitlist
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg hover:bg-black/5 transition-colors duration-200"
            aria-label="Open menu"
          >
            <span className="w-5 h-px bg-black rounded-full" />
            <span className="w-5 h-px bg-black rounded-full" />
            <span className="w-3.5 h-px bg-black rounded-full self-start ml-0.5" />
          </button>
        </nav>
      </header>

      {/* Mobile bottom sheet overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-200 flex flex-col justify-end"
          style={{ animation: "fadeIn 0.2s ease-out" }}
        >
          <style>{`
            @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
            @keyframes slideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
          `}</style>

          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />

          {/* Sheet */}
          <div
            className="relative bg-[#EFEFEF] rounded-t-3xl pt-3 pb-10 px-6 shadow-[0_-8px_40px_rgba(0,0,0,0.15)]"
            style={{ animation: "slideUp 0.3s cubic-bezier(0.32,0.72,0,1)" }}
          >
            {/* Handle */}
            <div className="w-10 h-1 rounded-full bg-black/15 mx-auto mb-6" />

            {/* Nav links */}
            <nav className="flex flex-col mb-6">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.id)}
                  className="flex items-center justify-between py-4 text-left text-lg text-black/80 hover:text-black border-b border-black/6 last:border-0 transition-colors duration-200"
                >
                  {link.label}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-black/25">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </nav>

            {/* Bottom CTA buttons */}
            <div className="flex flex-col gap-3 mt-2">
              <button
                onClick={handleWaitlist}
                className="w-full py-4 rounded-2xl bg-black text-white text-base font-semibold hover:bg-black/80 transition-all duration-200 active:scale-[0.98]"
              >
                Join Waitlist
              </button>
              <button
                onClick={() => setMenuOpen(false)}
                className="w-full py-4 rounded-2xl bg-black/7 text-black text-base font-medium hover:bg-black/12 transition-all duration-200 active:scale-[0.98]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
