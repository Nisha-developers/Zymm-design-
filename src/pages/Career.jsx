import Footer from "../components/Career/Footer";
import Hero from "../components/Career/Hero";
import Media from "../components/Career/Media";
import Navbar from "../components/Career/Navbar";
import OpenRoles from "../components/Career/OpenRoles";
import Principles from "../components/Career/Principles";
import PrinciplesList from "../components/Career/PrinciplesList";
import Quest from "../components/Career/Quest";


export default function Career() {
  return (
    <div className="min-h-screen bg-[#08090a] text-white antialiased">
      <Navbar/>
      <main>
        <Hero/>
        <Quest/>
        <Media/>
        <Principles/>
        <PrinciplesList/>
        <OpenRoles/>
        <Footer/>
      </main>
    </div>
  );
}