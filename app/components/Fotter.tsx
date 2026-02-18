export default function Footer() {
  return (
    <footer className="bg-[#f7f1ea] text-[#2f4a2f]">
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 mb-16 flex flex-col md:flex-row md:justify-between gap-12 text-center md:text-left">
  
  {/* Column 1 */}
  <div className="flex flex-col items-center md:items-start">
    <h3 className="text-3xl font-semibold mb-6">Dr. Maya Reynolds</h3>
    <p className="mb-4">
      123 main Road<br />
      Santa Monica, CA
    </p>
    <p className="underline mb-1">email@example.com</p>
    <p className="underline">(555) 555-5555</p>
  </div>

  {/* Column 2 */}
  <div className="flex flex-col items-center md:items-start">
    <h4 className="text-3xl font-semibold mb-6">Hours</h4>
    <p>
      Monday – Friday<br />
      10am – 6pm
    </p>
  </div>

  {/* Column 3 */}
  <div className="flex flex-col items-center md:items-start">
    <h4 className="text-3xl font-semibold mb-6">Find</h4>
    <ul className="space-y-2 underline">
      <li>Home</li>
      <li>Contact</li>
      <li>Blog</li>
    </ul>
  </div>

</div>


      {/* Bottom Footer */}
      <div className="bg-[#e6e0d7] py-10 px-6 text-center text-sm">
        <div className="flex flex-wrap justify-center gap-6 mb-6 underline">
          <span>Privacy & Cookies Policy</span>
          <span>Good Faith Estimate</span>
          <span>Website Terms & Conditions</span>
          <span>Disclaimer</span>
        </div>

        <p className="mb-4">
          Website Template Credits: <span className="underline">Go Bloom Creative</span>
        </p>

        <p>
          All Rights Reserved © 2024 Your Business Name Here, LLC.
        </p>
      </div>
    </footer>
  );
}
