import Image from "next/image";

const images = [
  "/happy.png",
  "/happy.png",
  "/happy.png",
  "/happy.png",
];

export default function SocialPage() {
  return (
    <>
    <section className="bg-[#e6e0d7]  md:px-0 py-24 text-[#2f4a2f]">
      <div className="max-w-9xl md:px-12">
        
        <h1 className="text-3xl md:text-4xl font-semibold mb-10">
          Find me on social.
        </h1>

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {images.map((src, idx) => (
            <div key={idx} className="w-full h-[220px] md:h-[260px] overflow-hidden">
              <Image
                src={src}
                alt={`Social ${idx + 1}`}
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
        <div className="border-t border-1 border-[#080908]" />
        </>
  );
}
