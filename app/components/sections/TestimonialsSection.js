import SectionHeader from "../ui/SectionHeader";

export default function TestimonialsSection() {
  return (
    <section className="bg-gradient-to-r  to-violet-600   text-black text-center py-28 px-6 ">
      <SectionHeader title="⭐ What Our Clients Say" />

      <div className="grid md:grid-cols-3 gap-6 hover:not-last:*:not-only:not-visited:pointer">

        <div className="bg-white text-black p-6 rounded-xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 hover:scale-105 hover:text-white hover:bg-purple-500
                        transition duration-300 cursor-pointer">
          <p>"Amazing service and fast delivery!..🙌"</p>
          <h4 className="mt-3 font-bold">Rudhran S</h4>
          <p className="mt-3">⭐⭐⭐⭐⭐</p>
        </div>

        <div className="bg-white text-black p-6 rounded-xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 hover:scale-105 hover:text-white hover:bg-purple-500
                        transition duration-300 cursor-pointer">
          <p>"Very professional team_🤝"</p>
          <h4 className="mt-3 font-bold">Shivanya M</h4>
          <p className="mt-3">⭐⭐⭐⭐⭐</p>
        </div>

        <div className="bg-white text-black p-6 rounded-xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 hover:scale-105 
                         hover:text-white hover:bg-purple-500 transition duration-300 cursor-pointer">
          <p>"Highly recommended..!🤘🏻"</p>
          <h4 className="mt-3 font-bold">Aarya K</h4>
          <p className="mt-3">⭐⭐⭐⭐⭐</p>
        </div>
 <div className="bg-white text-black p-6 rounded-xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 hover:scale-105 
                         hover:text-white hover:bg-purple-500 transition duration-300 cursor-pointer ">
          <p>"Outstanding design and performance!🔥"</p>
          <h4 className="mt-3 font-bold">Kavishka L</h4>
          
          <p className="mt-3">⭐⭐⭐⭐⭐</p>
        </div>
 <div className="bg-white text-black p-6 rounded-xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 hover:scale-105 
                         hover:text-white hover:bg-purple-500 transition duration-300 cursor-pointer ">
          <p>"Perfect choice for modern web solutions🤩!"</p>
          <h4 className="mt-3 font-bold">Sri Ponmozhi D</h4>
          
          <p className="mt-3">⭐⭐⭐⭐⭐</p>
        </div>
         <div className="bg-white text-black p-6 rounded-xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 hover:scale-105 
                         hover:text-white hover:bg-purple-500 transition duration-300 cursor-pointer ">
          <p>"Truly impressed with the final result..❤️"</p>
          <h4 className="mt-3 font-bold">Kailash P</h4>
          
          <p className="mt-3">⭐⭐⭐⭐⭐</p>
        </div>
      </div>
    </section>
  );
}