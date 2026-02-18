import Destinations from "./components/Destinations"
import FAQ from "./components/FAQ"
import FloatingContact from "./components/FloatingContact"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"
// import Packages from "./components/Packages"
// import Testimonials from "./components/Testimonials"
import WhyChooseUs from "./components/WhyChooseUs"

function App() {

  return (
    <div className="w-full">
      <Header />
      <Hero />
      <Destinations />
      <WhyChooseUs />
      {/* <Packages /> */}
      <FAQ />
      {/* <Testimonials /> */}
      <Footer />
      <FloatingContact />
    </div>
  )
}

export default App
