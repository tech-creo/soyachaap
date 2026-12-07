import OrderCursor from "./OrderCursor";
import About from "./components/About";
import FloatingBar from "./components/FloatingBar";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import HeroStage from "./components/HeroStage";
import Reviews from "./components/Reviews";

export default function Home() {
  return (
    <>
      <OrderCursor />
      <FloatingBar />
      <main className="relative bg-char">
        {/* 1. Hero stays pinned... */}
        <HeroStage>
          <Hero />
        </HeroStage>

        {/* 2. ...and everything below slides up over it */}
        <div className="relative z-10">
          <About />
          <Gallery />
          <Reviews />
          <Footer />
        </div>
      </main>
    </>
  );
}
