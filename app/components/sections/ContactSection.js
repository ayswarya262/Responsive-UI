"use client";
import Button from "../ui/Button";
export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-r from bg-black to purple-900 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    
        <div>
          <p className="text-fuchsia-400 text-sm mb-3 tracking-widest">
            Grow From Here..
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            LET'S BUILD YOUR <span className="text-fuchsia-400">FUTURE.</span>
          </h1>
        </div>

        <div className="bg-black border-white/10 p-8 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold mb-4">
            Fill This Form To Connect Us_!
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full mb-4 p-3 rounded bg-transparent border border-gray-600 focus:outline-none"
          />

          <input
            type="text"
            placeholder="Email or Phone"
            className="w-full mb-4 p-3 rounded bg-transparent border border-gray-600 focus:outline-none"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full mb-4 p-3 rounded bg-transparent border border-gray-600 focus:outline-none"
          />

          
          <Button text="📲 Send Request via WhatsApp"/>
     
        

        </div>

      </div>
    </section>
  );
}