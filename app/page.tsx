import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import {
  BoardsSection,
  Craft,
  Deal,
  Footer,
  GallerySection,
  Hero,
  Marquee,
  MenuSection,
  Signatures,
  Visit,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Deal />
        <Signatures />
        <MenuSection />
        <BoardsSection />
        <Craft />
        <GallerySection />
        <Visit />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
