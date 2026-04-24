import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import Gallery from "@/pages/Gallery";
import Sustainability from "@/pages/Sustainability";
import Contact from "@/pages/Contact";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { IMAGES } from "@/lib/constants";

function App() {
  // Update Title and Favicon dynamically since index.html is protected
  useEffect(() => {
    document.title = "Ghana Textile Printing | Authentic African Textiles";
    
    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
    if (link) {
      link.href = IMAGES.logo;
      link.type = "image/jpeg";
    } else {
      const newLink = document.createElement('link');
      newLink.rel = 'icon';
      newLink.href = IMAGES.logo;
      document.head.appendChild(newLink);
    }
  }, []);

  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-background selection:bg-secondary/30">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
              <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
              <Route path="/products" element={<PageWrapper><Products /></PageWrapper>} />
              <Route path="/gallery" element={<PageWrapper><Gallery /></PageWrapper>} />
              <Route path="/sustainability" element={<PageWrapper><Sustainability /></PageWrapper>} />
              <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        <Toaster position="top-center" />
      </div>
    </Router>
  );
}

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default App;