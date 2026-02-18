import Image from "next/image";

export default function Hero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-10 h-screen  items-center  bg-primary">
      <div className="flex justify-center">
        <div data-aos="fade-up" className="rounded-full overflow-hidden w-[200px] h-[200px] md:w-[450px] md:h-[450px]">
          <Image
            src="/maya.png"
            alt="Flowers"
            width={200}
            height={200}
            className="object-cover w-full h-auto"
          />
        </div>
      </div>
      <div className="text-center md:text-left">
      <div data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" className="lg:pl-30 pl-10 pr-10 md:mt-3">
        <h2 className="text-4xl md:text-4xl font-poppins text-sage leading-tight">
        Anxiety & Trauma Therapy in Santa Monica, CA
        with Dr. Maya Reynolds, PsyD
        </h2>
        <p className="mt-4 pl-7 text-sage">
        Therapy for adults in Santa Monica, California.
        </p>
        <div className="md:pt-16 pt-4 md:pl-16">
        <button className="mt-6 border border-sage px-6 py-3 text-sage hover:bg-sage hover:bg-secondary transition">
          CONNECT WITH ME →
        </button>
        </div>
      </div>
      </div>
    </section>
  );
}
