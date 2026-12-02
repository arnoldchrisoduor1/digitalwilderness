import Companies from "@/sections/Companies";
import Cta from "@/sections/Cta";
import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import Stats from "@/sections/Stats";
import Testimonials from "@/sections/Testimonials";
import WhyPartner from "@/sections/WhyPartner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Companies />
      <Services />
      <WhyPartner />
      <Testimonials />
      <Cta />
    </>
  );
}
