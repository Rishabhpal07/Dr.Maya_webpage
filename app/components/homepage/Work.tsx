import Image from "next/image";
import Link from "next/link";

export default function SupportSection() {
  return (
    <section className="bg-[#d6d5df] ">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left: Image (spans both rows on desktop) */}
        <div data-aos="fade-right" className="relative h-[50vh] md:h-[100vh] md:row-span-2">
          <Image
            src="/image1.png"
            alt="Support"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right: Text */}
        <div className="flex flex-col justify-center px-10 md:px-24 py-16 text-[#2f4a2f]">
          <div className="max-w-xl flex flex-col gap-6">
            <h2 className="text-3xl md:text-6xl font-semibold">
              You don’t have to do this all alone.
            </h2>

            <p className="text-lg md:text-xl">
            If any of this feels familiar, you’re not alone:
            </p>

            <ul className="space-y-3 list-disc list-inside pl-4 text-base md:text-lg">
              <li>Constant worry, overthinking, or feeling on edge</li>
              <li>Physical tension, trouble sleeping, or ongoing stress</li>
              <li>Feeling “functional” on the outside but exhausted inside</li>
              <li>Difficulty slowing down or feeling safe in your own body</li>
              <li>The lingering impact of past experiences or chronic stress</li>
            </ul>

            <p className="text-base md:text-lg md:pt-10">
            With a warm, collaborative, and grounded approach, we’ll work together to understand what you’re experiencing and help you feel more regulated, supported, and connected to yourself over time.
            </p>
          </div>
        </div>
        <div className="md:col-start-2 border-t md:mt-24 border-[#2f4a2f]/30 py-3 flex justify-center hover:bg-hver ransition-all duration-300">
          <Link
            href="/contacts"
            className="text-sm tracking-wide text-[#2f4a2f]"
          >
            Schedule a Consultation →
          </Link>
        </div>
      </div>
    </section>
  );
}
