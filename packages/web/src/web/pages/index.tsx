import { Header } from "../components/header";
import { Hero } from "../components/hero";
import { TrustBar } from "../components/trust-bar";
import { HowItWorks } from "../components/how-it-works";
import { Gallery } from "../components/gallery";
import { Products } from "../components/products";
import { UploadPhoto } from "../components/upload-photo";
import { QuoteCalc } from "../components/quote-calc";
import { Testimonials } from "../components/testimonials";
import { FAQ } from "../components/faq";
import { TrackOrder } from "../components/track-order";
import { FinalCTA } from "../components/final-cta";
import { Footer } from "../components/footer";
import { FloatingWhatsApp } from "../components/floating-whatsapp";

export default function Index() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <HowItWorks />
        <Gallery />
        <Products />
        <UploadPhoto />
        <QuoteCalc />
        <Testimonials />
        <FAQ />
        <TrackOrder />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
