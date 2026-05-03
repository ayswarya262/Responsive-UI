"use client";
import SectionHeader from "../ui/SectionHeader";



export default function ContactSection() {
  return (
    <section
      id="contacts"
      className="bg-gradient-to-r from-purple-700  text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Contact Us 📞
        </h2>

        <p className="text-gray-300 mb-10">
          Let’s build something amazing together. Reach out anytime 🚀
        </p>

    
        <div className="grid md:grid-cols-3 gap-6">

        
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl hover:scale-105 transition">
            <p className="text-3xl mb-2">📧</p>
            <h3 className="font-semibold">Email</h3>
            <p className="text-sm text-gray-300">info@haritech.com</p>
          </div>

          
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl hover:scale-105 transition">
            <p className="text-3xl mb-2">📱</p>
            <h3 className="font-semibold">Phone</h3>
            <p className="text-sm text-gray-300">+91 6398256213</p>
          </div>

        
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl hover:scale-105 transition">
            <p className="text-3xl mb-2">📸</p>
            <h3 className="font-semibold">Instagram</h3>
            <p className="text-sm text-gray-300">@hari_digital_hub</p>
          </div>

        </div>

      
        <div className="mt-12">
          <a
          
            className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-full font-semibold transition hover:scale-105 inline-block"
          >
            💬 Chat on WhatsApp
          </a>
        </div>

      </div>

      
    </section>
  );
}
  

