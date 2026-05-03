import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";

export default function AboutSection() {
  return (
    <section id="About" className="bg-gradient-to-r from-violet-600  text-white py-20 px-6 ">
      
      <SectionHeader title="About Us 📊" />
      <div className="max-w-3xl mx-auto text-center mt-6">
        <p className="text-lg leading-7 opacity-90 ">
          We are a passionate digital solutions team specializing in web development,
          app development, and UI design. Our mission is to build scalable and modern
          applications that help businesses grow and succeed in the digital world.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-12 ">

        <Card title="🚀 Our Mission" description="Transform ideas into impactful digital solutions. Deliver high-quality and scalable products. Ensure customer satisfaction and business growth."
        />

        <Card title="💡 Our Vision" description="Stay updated with latest technologies. Build future-ready digital solutions. Create long-term value for businesses."
        />

      </div>

    </section>
  );
}







  