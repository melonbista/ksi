import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Music from "@/components/Music";
import YouTube from "@/components/YouTube";
import Quotes from "@/components/Quotes";
import Boxing from "@/components/Boxing";
import Business from "@/components/Business";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <main>
        <Navbar />
        <Hero />
        <About />
        <Music />
        <YouTube />
        <Quotes />
        <Boxing />
        <Business />
        <Stats />
        <Footer />
      </main>
    </>
  );
}
