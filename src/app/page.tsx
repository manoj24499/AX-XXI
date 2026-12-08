import Closing from "@/components/Closing";
import Cursor from "@/components/Cursor";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RevealHeadline from "@/components/RevealHeadline";
import Segments from "@/components/Segments";
import ScrollMarquee from "@/components/ScrollMarquee";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <RevealHeadline />
        <Segments />
        <Closing />
        <ScrollMarquee />
      </main>
      <Footer />
    </>
  );
}
