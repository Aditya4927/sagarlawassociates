import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PracticeAreas from "@/components/PracticeAreas";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import BCIDisclaimerModal from "@/components/BCIDisclaimerModal";

const Index = () => {
  return (
    <div className="min-h-screen">
      <BCIDisclaimerModal />
      <Header />
      <Hero />
      <About />
      <PracticeAreas />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Index;
