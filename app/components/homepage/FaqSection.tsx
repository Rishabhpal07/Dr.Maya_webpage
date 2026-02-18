import Image from "next/image";
import { useState } from "react";

const faqs = [
  {
    question: "Do you work with trauma and anxiety?",
    answer:
      "Yes. Trauma and anxiety are central focuses of my practice. I work with adults who are dealing with anxiety, panic, and the lingering effects of past experiences, including both single-incident trauma and long-standing, complex patterns. My approach is trauma-informed, paced carefully, and focused on safety, stabilization, and nervous system regulation.",
  },
  {
    question: "What do you specialize in?",
    answer:
      "I specialize in anxiety, panic, trauma, burnout, perfectionism, and chronic stress. I work primarily with high-achieving, thoughtful adults who may appear functional on the outside but feel overwhelmed, exhausted, or stuck in overthinking internally.",
  },
  {
    question: "Who do you typically work with?",
    answer:
      "I work with adults, including professionals, creatives, and high-achievers who are experiencing anxiety, stress, burnout, or the impact of earlier life experiences. Many clients come to therapy feeling constantly on edge, emotionally drained, or disconnected from themselves.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-[#f7f1ea] px-6 md:px-16 py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Image */}
        <div className="flex justify-center">
          <div className="relative w-[280px] h-[420px] md:w-[380px] md:h-[560px] overflow-hidden rounded-t-full">
            <Image
              src="/image1.png"
              alt="FAQ"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="text-[#0f100f]">
          <h2 className="text-5xl md:text-4xl font-semibold mb-10">
            FAQs
          </h2>

          <div className="border-t border-[#181d18]">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className="border-b border-[#2f4a2f]"
                >
                  {/* Question Row */}
                  <button
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between py-6 text-left cursor-pointer"
                  >
                    <div className="flex gap-4 items-center">
                      <span className="text-3xl font-light transition-transform duration-300">
                        {isOpen ? "−" : "+"}
                      </span>
                      <span className="text-lg md:text-3xl font-medium">
                        {item.question}
                      </span>
                    </div>
                  </button>

                  {/* Answer */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-base md:text-lg text-[#2f4a2f] leading-relaxed pr-4">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
