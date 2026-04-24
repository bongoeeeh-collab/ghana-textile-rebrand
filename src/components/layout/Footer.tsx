import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO, IMAGES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative bg-brand-primary text-brand-neutral overflow-hidden">
      {/* Decorative Brand Top Border */}
      <div className="kente-border w-full" />
      
      <div className="container mx-auto px-4 lg:px-8 pt-20 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Identity */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-4">
              <div className="bg-white p-1.5 rounded-sm shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                <img 
                  src={IMAGES.logo} 
                  alt="GTP Logo" 
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-tight text-white leading-none">GTP GHANA</span>
                <span className="text-[10px] font-sans tracking-[0.3em] text-brand-secondary mt-1 uppercase font-bold">Textile Excellence</span>
              </div>
            </Link>
            <p className="text-brand-neutral/60 text-sm leading-relaxed max-w-xs">
              Pioneering excellence in Ghanaian textiles since 1967. We weave the vibrant stories of our heritage into premium fabrics for the world.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-secondary hover:text-brand-primary transition-all duration-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-8 text-brand-secondary border-b border-brand-secondary/20 pb-2 inline-block">Explore</h4>
            <ul className="grid grid-cols-1 gap-4 text-sm font-medium">
              {[
                { name: "Our History", href: "/about" },
                { name: "Premium Collections", href: "/products" },
                { name: "Artisanal Gallery", href: "/gallery" },
                { name: "Eco Sustainability", href: "/sustainability" },
                { name: "Contact Center", href: "/contact" },
                { name: "Quality Assurance", href: "/about" }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="flex items-center gap-2 text-brand-neutral/70 hover:text-brand-secondary transition-colors group">
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-8 text-brand-secondary border-b border-brand-secondary/20 pb-2 inline-block">Specialties</h4>
            <ul className="space-y-4 text-sm font-medium text-brand-neutral/70">
              {["Authentic Kente Prints", "GTP Wax Masterpieces", "Industrial Uniforms", "Custom Dyeing Solutions", "Bespoke Fabric Weaving"].map((item) => (
                <li key={item} className="hover:text-brand-secondary transition-colors cursor-pointer border-l border-white/5 pl-4 hover:border-brand-secondary/50">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="bg-white/5 p-8 rounded-sm border border-white/10">
            <h4 className="font-serif text-xl font-bold mb-8 text-brand-secondary">Get In Touch</h4>
            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-brand-secondary shrink-0 mt-0.5" />
                <span className="text-brand-neutral/80">{CONTACT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-brand-secondary shrink-0" />
                <span className="text-brand-neutral/80">{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-brand-secondary shrink-0" />
                <span className="text-brand-neutral/80">{CONTACT_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-brand-neutral/40">
            &copy; {new Date().getFullYear()} Ghana Textile Printing (GTP). Heritage Woven with Pride.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-brand-neutral/40">
            <a href="#" className="hover:text-brand-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-secondary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-secondary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
      
      {/* Decorative Pattern Layer */}
      <div className="absolute inset-0 kente-pattern pointer-events-none" />
    </footer>
  );
}