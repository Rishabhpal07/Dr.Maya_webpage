import Image from "next/image";

export default function ContactPage() {
  return (
    <section className="bg-[#cfcdd6] min-h-screen px-6 md:px-16 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        
        {/* Left Side */}
        <div data-aos="fade-right" className="text-[#2f4a2f]">
          <h1 className="text-4xl md:text-6xl font-semibold mb-8">
            Let’s Connect
          </h1>
           
          <p className="mb-4 mt-24">
          Starting therapy is a meaningful first step.
          If you’re feeling overwhelmed by anxiety, stress, burnout, or the impact of past experiences, you don’t have to navigate it alone. I offer both in-person sessions in Santa Monica and secure telehealth sessions for adults across California.
          </p>

          <p className="mb-10 max-w-md">
          You’re welcome to reach out with questions or to schedule an initial consultation to see if we’re a good fit.
          </p>

          {/* Images */}
          <div className="relative ml-32 md:ml-0 mt-10 w-[150px] h-[250px] md:w-[250px] md:h-[400px]">
            {/* Arch */}
            <div className="relative w-full h-full overflow-hidden rounded-t-full">
              <Image
                src="/happy.png"
                alt="Contact"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Circle */}
            <div className="absolute -bottom-8 -right-8 w-[100px] h-[100px] md:w-[180px] md:h-[180px] rounded-full overflow-hidden border-4 border-[#cfcdd6]">
              <Image
                src="/happy.png"
                alt="Detail"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Side Box */}
        <div data-aos="fade-left" className="bg-[#1f3314] text-white md:mt-40 p-8 md:p-12 max-w-xl">
          <p className="font-semibold mb-4">
          What to Expect When You Reach Out
          </p>
          <p className="leading-relaxed text-sm md:text-base">
          When you contact me, you’ll receive a response as soon as possible with next steps for scheduling. We’ll briefly talk about what’s bringing you in and what you’re hoping to get out of therapy, and we’ll see if my approach feels like a good fit for you.
          </p>
        </div>

      </div>
    </section>
  );
}
