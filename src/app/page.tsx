import ContactForm from "./sections/contactForm";
import Depositions from "./sections/depositions";
import Features from "./sections/features";
import Footer from "./sections/footer";
import Hero from "./sections/hero";
import Products from "./sections/products";

export default function Home() {
  return (
    <main className="bg-primary">
      <Hero />
      <Features />
      <Products />
      {/* <PerformanceNumbers />
      <Customers />
      <FAQ />
      <ContactForm />  */}
      <Depositions />
      <ContactForm />
      <Footer />
    </main>
  );
}
