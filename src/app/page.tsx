import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Systems from "@/components/Systems";
import Stack from "@/components/Stack";
import Arc from "@/components/Arc";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Systems />
        <Stack />
        <Arc />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
