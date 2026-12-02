import About from "../components/About.jsx";
import Emergency from "../components/Emergency.jsx";
import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import Help from "../components/Help.jsx";
import Hero from "../components/Hero.jsx";
import Reviews from "../components/Reviews.jsx";
import Services from "../components/Services.jsx";

function HomePage() {
  return (
    <>
      <Header page="home" />
      <main>
        <Hero />
        <Services />
        <About />
        <Emergency />
        <Reviews />
        <Help />
      </main>
      <Footer page="home" />
    </>
  );
}

export default HomePage;
