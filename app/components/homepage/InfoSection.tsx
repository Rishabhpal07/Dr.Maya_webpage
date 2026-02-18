import Image from "next/image";
import Link from "next/link";

export default function InfoSection() {
  return (
    <section className="bg-[#EFF3EA]">
      <div className="grid grid-cols-1 md:grid-cols-2">
        
        {/* Text: first on desktop, second on mobile */}
        <div className="order-2 md:order-1 flex flex-col justify-center px-10 md:px-24 py-16 text-[#2f3b1f]">
          <div className="max-w-xl flex flex-col gap-6">
            <h1 className="font-sans font-medium text-3xl md:text-5xl">
            Feel more grounded, calm, and in control.
            </h1>

            <p className="md:text-lg text-sm font-serif text-[#2f3b1f]/80">
            Many of the adults I work with are thoughtful, high-achieving, and self-aware—but inside, they feel exhausted, stuck in overthinking, or constantly on edge. You might be managing work and life on the surface while quietly dealing with anxiety, chronic stress, trouble sleeping, or a body that never fully relaxes.
            </p>

            <p className="md:text-lg text-sm font-serif text-[#2f3b1f]/80">
            In therapy, we’ll work together to understand both the emotional and physical sides of what you’re experiencing. My approach is warm, collaborative, and grounded, integrating evidence-based methods like CBT, EMDR, mindfulness, and body-oriented techniques to help you feel more regulated, resilient, and connected to yourself over time.
            </p>
          </div>
        </div>
       
        <div data-aos="fade-up" className="order-1 md:order-2 relative h-[50vh] md:h-[80vh]">
          <Image
            src="/life1.png"
            alt="Lifestyle"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="border-t border-[#2f3b1f]/30 py-6 hover:bg-hver transition-colors duration-300 ease-in-out flex justify-center">
        <Link href="/contacts" className="text-sm tracking-wide text-[#2f3b1f]">
          GET IN TOUCH →
        </Link>
      </div>
    </section>
  );
}
