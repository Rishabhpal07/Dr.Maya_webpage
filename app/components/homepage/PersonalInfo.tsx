import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-[#e5e0da] px-6 md:px-16 py-24 h-[100vh]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-16">
        
        {/* Left Content */}
        <div className="text-[#2f4a2f] order-2 md:order-1">
          <h1 className="text-4xl md:text-5xl md:mt-12 font-semibold mb-6">
             Hi, I’m Dr. Maya Reynolds
          </h1>

          <p className="max-w-lg mb-8 text-md leading-relaxed">
          I’m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by anxiety, stress, burnout, or the lingering effects of past experiences. Many of the people I work with are thoughtful and high-achieving, yet internally feel exhausted, stuck in overthinking, or constantly on edge.
          </p>
          <p className="max-w-lg mb-8 text-md leading-relaxed">
          My approach is warm, collaborative, and grounded. I integrate evidence-based methods like CBT, EMDR, mindfulness, and body-oriented techniques to help you better understand what you’re experiencing and feel more regulated, resilient, and connected to yourself over time.
          </p>
          <div className="md:pl-44 pl-20 mt-24">
          <button className="border border-[#2f4a2f] px-6 pl-7 py-3 text-sm font-medium tracking-wide hover:bg-[#2f4a2f] hover:text-white transition">
            LET’S CHAT →
          </button>
          </div>
        </div>

        {/* Right Images */}
        <div className="relative flex justify-center order-1 md:order-2">
          {/* Arch Image */}
          <div className="relative w-[150px] h-[200px] md:w-[360px] md:h-[520px] overflow-hidden rounded-t-full">
            <Image
              src="/happy.png"
              alt="Main"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Circle Image */}
          <div className="absolute -bottom-10 right-15  w-[150px] h-[150px] md:w-[220px] md:h-[220px] rounded-full overflow-hidden border-4 border-[#f3efe9]">
            <Image
              src="/maya.png"
              alt="Detail"
              fill
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
