import Footer from "../components/Blog/Footer";
import Hero from "../components/Blog/Hero";
import LatestBlogs from "../components/Blog/LatestBlogs";
import Navbar from "../components/Blog/Navbar";
import Newsroom from "../components/Blog/Newsroom";
import TravelCta from "../components/Blog/TravelCta";


export default function Blog() {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
    <Navbar/>

      <main>
        {/* Section 2, 3, 4... get added here as we build them */}
        <Hero/>
        <LatestBlogs />
        <Newsroom />
        <TravelCta/>
        <Footer/>
      </main>
    </div>
  );
}