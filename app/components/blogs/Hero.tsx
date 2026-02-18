import Image from "next/image";

export default function BlogPage() {
  return (
    <section className="bg-[#f7f1ea] px-6 md:px-16 py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 m-3 items-center">
        
        {/* Left: Arch Image */}
        <div className="flex justify-center md:justify-start">
          <div data-aos="fade-right" className="relative  w-[150px] h-[200px] md:w-[420px] md:h-[600px] overflow-hidden rounded-t-full">
            <Image
              src="/maya.png"  // put your image in public/
              alt="Blog Hero"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Right: Text */}
        <div data-aos="fade-left" className="text-[#2f4a2f] max-w-xl pt-10 md:p-0 flex flex-col md:items-start items-center">
          <h1 className="text-4xl md:text-4xl lg:text-5xl font-poppins mb-8">
          Insights on Anxiety, Trauma, and Healing
          </h1>

          <p className="text-base md:text-lg md:pr-60  leading-relaxed mb-6">
          A space where I share reflections, practical tools, and perspectives on anxiety, trauma, burnout, and emotional well-being. My hope is to offer thoughtful, grounded insights that support your healing—both in and outside of therapy.
          </p>

          <p className="font-semibold">
            Glad you’re here.
          </p>
        </div>

      </div>
    </section>
  );
}
