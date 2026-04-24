import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { IMAGES } from "@/lib/constants";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Gallery", href: "/gallery" },
  { name: "Sustainability", href: "/sustainability" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled 
          ? "bg-brand-primary py-3 shadow-lg border-b border-brand-secondary/20" 
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className={cn(
              "relative h-12 w-12 overflow-hidden rounded-sm transition-all duration-500 p-1",
              scrolled ? "bg-white" : "bg-white/90"
            )}>
              <img 
                src={IMAGES.logo} 
                alt="GTP Logo" 
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-lg font-serif font-bold tracking-tighter leading-none transition-colors duration-500",
                scrolled ? "text-white" : "text-white"
              )}>
                GHANA <span className="text-brand-secondary">TEXTILE</span>
              </span>
              <span className={cn(
                "text-sm font-sans font-medium tracking-[0.2em] leading-none transition-colors duration-500",
                scrolled ? "text-brand-secondary/80" : "text-brand-secondary/80"
              )}>
                PRINTING
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:text-brand-secondary relative",
                  location.pathname === link.href 
                    ? "text-brand-secondary" 
                    : "text-white/90"
                )}
              >
                {link.name}
                {location.pathname === link.href && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-brand-secondary shadow-[0_0_8px_rgba(255,204,0,0.5)]"
                  />
                )}
              </Link>
            ))}
            <Button asChild size="sm" className="bg-brand-secondary text-brand-primary hover:bg-brand-secondary/90 font-bold px-6 border-none">
              <Link to="/contact">INQUIRY</Link>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-white" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-0 z-[60] bg-brand-primary flex flex-col md:hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
               <div className="flex items-center gap-3">
                  <div className="bg-white p-1 rounded-sm h-10 w-10">
                    <img src={IMAGES.logo} alt="Logo" className="h-full w-full object-contain" />
                  </div>
                  <span className="text-white font-serif font-bold">GTP GHANA</span>
               </div>
               <button onClick={() => setIsOpen(false)} className="text-white p-2">
                 <X className="h-8 w-8" />
               </button>
            </div>
            
            <div className="flex-1 flex flex-col p-8 gap-8 overflow-y-auto">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.href}
                    className={cn(
                      "flex items-center justify-between py-2 text-3xl font-serif font-bold",
                      location.pathname === link.href ? "text-brand-secondary" : "text-white"
                    )}
                  >
                    {link.name}
                    <ChevronRight className={cn("h-6 w-6", location.pathname === link.href ? "text-brand-secondary" : "text-white/20")} />
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="p-8 border-t border-white/10 bg-brand-dark/50">
               <Button asChild size="lg" className="w-full bg-brand-secondary text-brand-primary hover:bg-brand-secondary/90 font-bold h-16 text-xl">
                 <Link to="/contact">GET A QUOTE</Link>
               </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}