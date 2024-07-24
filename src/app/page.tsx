import ContactForm from "./sections/contactForm";
import Customers from "./sections/customers";
import FAQ from "./sections/faq";
import ExpandingCards from "./sections/features";
import Features from "./sections/features";
import Footer from "./sections/footer";
import Hero from "./sections/hero";
import PerformanceNumbers from "./sections/performanceNumbers";

export default function Home() {
  return (
    <main className="bg-primary">
      <Hero />
      <Features />
      {/* <PerformanceNumbers />
      <Customers />
      <FAQ />
      <ContactForm />  */}
      <ContactForm />
      <Footer />
    </main>
  );
}
