"use client";

import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`border rounded-xl transition-all duration-200 ${
        isOpen
          ? "border-cyan-400/30 bg-navy-800/80"
          : "border-white/8 bg-navy-800/40 hover:border-white/15"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-display font-600 text-white pr-6 leading-snug">
          {question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200 ${
            isOpen
              ? "border-cyan-400 bg-cyan-400/20 text-cyan-400 rotate-45"
              : "border-white/20 text-slate-400"
          }`}
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6">
          <p className="text-slate-400 font-body font-300 leading-relaxed text-sm">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
