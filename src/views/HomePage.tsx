import Companies from "@/sections/Companies";
import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import Stats from "@/sections/Stats";
import WhyPartner from "@/sections/WhyPartner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Companies />
      <Services />
      <WhyPartner />
    </>
  );
}
