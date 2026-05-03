import Image from "next/image";
export default function Header() {
  return (
    
    <nav className="flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-4 shadow">
 <div className="flex items-center gap-3">
        <Image 
          src="/logo.png" 
          alt="Hari Technologies Logo"
          width={50} 
          height={50}
          className="rounded-full"
        />
        <h2 className="font-bold text-xl">HARI TECHNOLOGIES</h2>
      </div>


      <div className="flex gap-6 mt-3 md:mt-0">
        <a href="#Home" className="hover:text-blue-600">Home</a>
        <a href="#Services" className="hover:text-blue-600">Services</a>
        <a href="#About" className="hover:text-blue-600">About</a>
        <a href="#Contact" className="hover:text-blue-600">Contact</a>
      </div>
    </nav>
  );
}