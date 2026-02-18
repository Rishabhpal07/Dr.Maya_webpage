import Image from "next/image";

const items = [
  {
    title: "Anxiety & Panic Therapy",
    desc: "Support for persistent worry, overthinking, physical tension, and panic symptoms. Therapy focuses on helping you understand both the emotional and physical sides of anxiety, using evidence-based approaches to feel calmer, more grounded, and in control.",
    img: "/anxity.png",
  },
  {
    title: "Trauma & EMDR Therapy",
    desc: "Trauma-informed therapy for single-incident and long-standing experiences. This work is paced with care and focused on safety, stabilization, and helping you feel more regulated and secure in your daily life.",
    img: "/edr2.png",
  },
  {
    title: "Burnout, Perfectionism & Chronic Stress",
    desc: "For high-achieving adults feeling exhausted, pressured, or stuck in constant stress. Therapy creates space to slow down, reconnect with yourself, and build more sustainable ways of living and working",
    img: "/burnt.png",
  },
];

export default function SpecialitiesSection() {
  return (
    <section className="bg-[#fbf5ef] py-16 md:py-24 px-6 md:px-12">
      {/* Title */}
      <h2 className="text-center text-3xl md:text-4xl font-semibold text-[#2f4a2f] mb-12 md:mb-16">
        My Specialties
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-8x mx-auto">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="border-2 border-[#0c0d0c] bg-[#eee8e0] p-3 md:p-8 flex flex-col"
          >
            {/* Text */}
            <div>
              <h3 className="text-md font-semibold text-[#1f221f] mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-[#181b18] leading-relaxed mb-8">
                {item.desc}
              </p>
            </div>

            {/* Image */}
            <div data-aos="fade-up"  className="mt-auto flex justify-center">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-80 lg:h-80 rounded-full overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
