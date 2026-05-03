export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white text-black px-6 py-3 rounded-full font-semibold 
                 hover:scale-105 hover:shadow-lg transition duration-300 hover:bg-emerald-500 hover:text-white cursor-pointer"
>
      {text}
    </button>
  );
}