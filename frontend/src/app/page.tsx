
import BenefitsSection from "@/components/landing/BenefitsSection";
import FaqAndContactSection, {
  LandingFooter,
} from "@/components/landing/FaqAndContactSection";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import Navbar from "@/components/landing/Navbar";
import VideoSection from "@/components/landing/VideoSection";

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        id="contenido"
        className="bg-[#F5F8FF] bg-top bg-no-repeat"
        style={{
          backgroundImage:
            'url("/landing/FONDO%20LANDING%201.svg")',
          backgroundSize: "100% auto",
        }}
      >
        <HeroSection />
        <HowItWorksSection />
        <BenefitsSection />
        <VideoSection />
        <FaqAndContactSection />
      </main>

      <LandingFooter />
    </>
  );
}
