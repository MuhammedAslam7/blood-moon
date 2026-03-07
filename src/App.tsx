import Destinations from "./components/Destinations";
import FAQ from "./components/FAQ";
import FloatingContact from "./components/FloatingContact";
import FontImport from "./components/FontImport";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Packages from "./components/Packages";
import { Stats } from "./components/Stats";
import Testimonials from "./components/Testimonials";
import WhyUs from "./components/WhyChooseUs";


export default function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Inject global styles and Google Fonts */}
      <FontImport />

      {/* Fixed header — stays on top as user scrolls */}
      <Header />

      {/* Full-screen hero slideshow */}
      <Hero />

      {/* Key stats bar (black background) */}
      <Stats />

      {/* 12 destination cards — Kerala & Tamil Nadu */}
      <Destinations />

      {/* 3 pricing packages */}
      <Packages />

      {/* Why choose us (dark section) */}
      <WhyUs />

      {/* Customer testimonials */}
      <Testimonials />

      {/* FAQ accordion */}
      <FAQ />

      {/* Footer with contact info */}
      <Footer />

      {/* Floating WhatsApp + call buttons (bottom-right) */}
      <FloatingContact />
    </div>
  );
}