"use client";

import { useState } from "react";

export default function BackgroundSection() {
  const items = [
    {
      title: "Education",
      content:
        "Doctorate in Clinical Psychology (PsyD) with advanced training in evidence-based approaches for anxiety, trauma, and stress-related concerns.",
    },
    {
      title: "Licensure",
      content:
        "Licensed clinical psychologist in California, offering in-person therapy in Santa Monica and secure telehealth services statewide..",
    },
    {
      title: "Certifications",
      content:
        "Training in CBT, EMDR, mindfulness-based practices, and body-oriented techniques, integrated into trauma-informed and anxiety-focused care.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0); // first open by default (like template)

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-[#e6e0d7] py-24 px-6">
      <div className="max-w-3xl mx-auto text-[#2f4a2f]">
        {/* Title */}
        <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10">
          My Professional Background
        </h2>

        {/* List */}
        <div className="border-t border-[#2f4a2f]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="border-b border-[#2f4a2f]">
                {/* Header */}
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full flex items-center justify-between py-4 text-left cursor-pointer"
                >
                  <span className="text-lg md:text-xl">{item.title}</span>
                  <span className="text-2xl font-light">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="pb-4 text-sm md:text-base leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
