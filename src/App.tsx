import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { Testimonials } from "./components/Testimonials";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { OwnerStory } from "./components/OwnerStory";
import { TransferCTA } from "./components/TransferCTA";
import { Delivery } from "./components/Delivery";
import { Contact } from "./components/Contact";
import { ReviewRequest } from "./components/ReviewRequest";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <div
        role="note"
        aria-label="Demo preview notice"
        className="bg-gold text-ink text-[12px] sm:text-[13px] font-medium tracking-wide"
      >
        <div className="mx-auto max-w-page px-4 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span>
            Design preview prepared for Rock Pharmacy &mdash; not the live site.
          </span>
          <a
            href="https://www.rockpharmacytoday.com/"
            className="underline underline-offset-2 hover:text-brand"
            rel="noopener noreferrer"
          >
            Visit rockpharmacytoday.com &rarr;
          </a>
        </div>
      </div>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Testimonials />
        <Services />
        <WhyChooseUs />
        <OwnerStory />
        <TransferCTA />
        <Delivery />
        <Contact />
        <ReviewRequest />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default App;
