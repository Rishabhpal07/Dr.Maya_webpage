'use client'
export default function SubscribeSection() {
    return (
      <section className="bg-[#7b7740] py-28 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* Inner Box */}
          <div className="border border-white/60 py-16 px-6 md:px-12 text-center text-white">
            
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
              Subscribe
            </h2>
  
            <p className="text-sm md:text-base mb-8 opacity-90">
              Sign up with your email address to receive news and updates.
            </p>
  
            {/* Form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-4"
            >
              <div className="flex m-10 justify-center items-center">
                <div>
                <input
                type="email"
                placeholder="Email Address"
                className="px-4 py-3 w-full sm:w-72 text-black bg-white outline-none"
              />
                </div>
               <div>
               <button
                type="submit"
                className="border text-gray-400 border-white px-6 py-3 text-sm tracking-wide hover:bg-gray-300 hover:text-[#7b7740] transition"
              >
                SIGN UP
              </button>
               </div>
              </div>
            </form>
  
            <p className="text-xs opacity-80">
              We respect your privacy.
            </p>
  
          </div>
        </div>
      </section>
    );
  }
  