
import Aboutsection from "../components/Aboutsection";
import ContactCTA from "../components/ContactCTA";
import ContactSection from "../components/ContactSection";
import Educationsection from "../components/Educationsection";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ProjectsSection from "../components/Projectssection";


export default function Home() {
  return (
    <div className="page home-page">
      <Hero />
      <Aboutsection />
      <Educationsection />
      <ContactCTA />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    
    </div>
  );
}
