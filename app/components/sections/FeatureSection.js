import Card from "../ui/Card";
import SectionHeader from "../ui/SectionHeader";

export default function FeaturesSection() {
  return (
    <section id="Services" className="bg-gradient-to-r  to-violet-600 text-white text-center py-20 px-10">
      <SectionHeader title="Our Services 📈" />

      <div className="grid md:grid-cols-3 gap-8 text-black ">

        <Card title="Web Development" description="We build fast, responsive, and scalable websites tailored to your business needs." />

        <Card title="App Development" description="We develop powerful mobile applications with smooth performance and user-friendly design." />

        
        <Card title="UI Design" description="We design modern, clean, and user-friendly interfaces that enhance user experience." />
      </div>
    </section>
  );
}
