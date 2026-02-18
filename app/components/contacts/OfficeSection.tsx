export default function OfficeSection() {
    return (
      <section className="bg-[#7b7740] px-6 md:px-16 py-24 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          
          {/* Left Info */}
          <div className="mt-7 mr-14">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            Santa Monica, CA
            </h2>
  
            <p className="mb-8">
              123 main Street<br />
              Santa Monica, CA
            </p>
  
            <h3 className="text-2xl font-semibold mb-4">
              Hours
            </h3>
  
            <p>
              Monday – Friday<br />
              10am – 6pm
            </p>
          </div>
  
          {/* Right Map */}
          <div className="w-full h-[300px] md:h-[400px] bg-white overflow-hidden">
            <iframe
              title="Office Map"
              src="https://www.google.com/maps?q=Minneapolis%20MN&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
  
        </div>
      </section>
    );
  }
  