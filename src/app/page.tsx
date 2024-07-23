import ContactForm from "./sections/contactForm";
import Customers from "./sections/customers";
import FAQ from "./sections/faq";
import ExpandingCards from "./sections/features";
import Features from "./sections/features";
import Hero from "./sections/hero";
import PerformanceNumbers from "./sections/performanceNumbers";

export default function Home() {
  return (
    <main className="bg-primary">
      <Hero />
      <ExpandingCards />
      {/* <PerformanceNumbers />
      <Customers />
      <FAQ />
      <ContactForm />  */}
    </main>
  );
}
