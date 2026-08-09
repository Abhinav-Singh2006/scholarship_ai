import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      

      {/* How It Works Section */}
      <section id="how-it-works">
        <HowItWorks />
      </section>

      <Footer />
    </>
  );
}

export default Home;

