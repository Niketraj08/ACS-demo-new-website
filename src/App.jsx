import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/layout/WhatsAppButton'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Solutions from './components/sections/Solutions'
import WhyChooseUs from './components/sections/WhyChooseUs'
import Portfolio from './components/sections/Portfolio'
import TechStack from './components/sections/TechStack'
import Pricing from './components/sections/Pricing'
import Testimonials from './components/sections/Testimonials'
import ClientLogos from './components/sections/ClientLogos'
import Careers from './components/sections/Careers'
import Contact from './components/sections/Contact'
import FAQ from './components/sections/FAQ'
import Blog from './components/sections/Blog'

function App() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Solutions />
        <WhyChooseUs />
        <Portfolio />
        <TechStack />
        <Pricing />
        <Testimonials />
        <ClientLogos />
        <Careers />
        <FAQ />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
