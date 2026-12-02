import { useEffect, useState } from "react";
import Navbar from "../components/AboutUs/Navbar";
import Hero from "../components/AboutUs/Hero";
import Stats from "../components/AboutUs/Stats";
import OurStory from "../components/AboutUs/OurStory";
import OurValues from "../components/AboutUs/OurValues";
import JoinTheMakers from "../components/AboutUs/JoinTheMakers";
import Testimonials from "../components/AboutUs/Testimonials";
import GoodStuff from "../components/AboutUs/GoodStuff";
import CareersCta from "../components/AboutUs/CareersCta";
import FourLeggedCrew from "../components/AboutUs/FourLeggedCrew";
import Footer from "../components/AboutUs/Footer";


// tweak the timing here (ms)
const T = {
  card1: 500,
  card2: 850,
  card3: 1200,
  navbar: 1700,
};

export default function AboutUs() {
  const [cards, setCards] = useState(0); // how many stat cards are visible
  const [navReady, setNavReady] = useState(false);

  useEffect(() => {
    // respect reduced motion: show everything right away
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCards(3);
      setNavReady(true);
      return;
    }

    const timers = [
      setTimeout(() => setCards(1), T.card1),
      setTimeout(() => setCards(2), T.card2),
      setTimeout(() => setCards(3), T.card3),
      setTimeout(() => setNavReady(true), T.navbar),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-[#0d0c22]">
      {/* logo + hero show immediately, rest of the navbar slides in last */}
      
<Navbar revealed={navReady}/>
      <main>
       <Hero />
       <Stats visibleCount={cards} />
       <OurStory/>
       <OurValues/>
       <JoinTheMakers />
       <Testimonials/>
       <GoodStuff/>
       <CareersCta/>
       <FourLeggedCrew/>
       <Footer/>
        {/* next sections go here */}
      </main>
    </div>
  );
}