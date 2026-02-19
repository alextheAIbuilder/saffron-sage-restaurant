import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Chef from "@/components/Chef";
import Gallery from "@/components/Gallery";
import Reservations from "@/components/Reservations";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <SectionDivider />
      <Menu />
      <Chef />
      <SectionDivider />
      <Gallery />
      <Reservations />
      <Testimonials />
      <Footer />
    </main>
  );
}
