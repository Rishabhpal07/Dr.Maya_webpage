export default function AppointmentsPage() {
    return (
      <section className="bg-[#e6e0d7] max-h-screen px-6 md:px-16 py-24">
        <div className="max-w-3xl mx-auto text-center text-[#2f4a2f]">
          
          <h1 className="text-4xl md:text-5xl font-semibold mb-6">
            Book an appointment.
          </h1>
  
          <p className="text-sm md:text-base leading-relaxed mb-20">
          Taking the first step toward therapy can feel like a lot—but you don’t have to do it alone. I offer both in-person sessions in Santa Monica and secure telehealth sessions for adults across California.
          Use the form below to request an initial consultation. We’ll start by briefly talking about what’s bringing you in and what you’re hoping to work on, and we’ll see if my approach feels like a good fit for you.
          </p>
  
          {/* Placeholder Card */}
          <div className="bg-white md:mt-48 max-w-md mx-auto p-8 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-black">
              This page is not active
            </h2>
            <p className="text-sm text-gray-700 mb-6">
              If you're the owner, please log into your account to start a free
              trial or subscribe.
            </p>
            <button className="bg-black text-white px-6 py-2 text-sm">
              GO TO ACCOUNT
            </button>
          </div>
  
        </div>
      </section>
    );
  }
  