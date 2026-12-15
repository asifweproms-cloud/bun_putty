import Header from "@/components/Header";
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
        <section className="section" id="contact" aria-labelledby="home-contact-title">
          <div className="container">
            <h2 className="section-title" id="home-contact-title">Contact us</h2>
            <div className="visit-actions">
              <a className="btn btn-green" href="/contact">Send a message</a>
              <a className="btn btn-outline-dark" href="/care-guide">Care planning guide</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
