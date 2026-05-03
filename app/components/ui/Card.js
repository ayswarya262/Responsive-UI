export default function Card({ title, description}) {
  return (
        
 <div className="p-2 bg-white rounded-xl shadow-lg hover:bg-gray-800">
    <div className="bg-white text-black p-6 rounded-xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 hover:scale-105 
                         hover:text-white hover:bg-purple-500 transition duration-300 cursor-pointer">
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-white-600 mt-2">{description}</p>
    </div>
  </div>
  );
}