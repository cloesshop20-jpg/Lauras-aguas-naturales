import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlavorsSection from "./components/FlavorsSection";
import ProductsSection from "./components/ProductsSection";
import WhyUs from "./components/WhyUs";
import Story from "./components/Story";
import Business from "./components/Business";
import OrderCTA from "./components/OrderCTA";
import LocationSection from "./components/LocationSection";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Hero />
        <FlavorsSection />
        <ProductsSection />
        <WhyUs />
        <Story />
        <Business />
        <OrderCTA />
        <LocationSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </CartProvider>
  );
}
