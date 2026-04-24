import { useState } from "react";
import { GALLERY_ASSETS, IMAGES } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Info, Share2, Download } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(GALLERY_ASSETS.map(img => img.category))];
  const filteredAssets = activeCategory === "All" 
    ? GALLERY_ASSETS 
    : GALLERY_ASSETS.filter(img => img.category === activeCategory);

  return (
    <div className="pt-24 bg-brand-neutral min-h-screen">
      {/* Header - Navy Dominant */}
      <section className="bg-brand-primary py-32 relative overflow-hidden">
        <div className="absolute inset-0 kente-pattern opacity-[0.03]" />
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <span className="text-brand-secondary font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Visual Archive</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8">Artisanal <span className="text-brand-secondary italic">Gallery</span></h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
            A celebration of the intricate patterns and vibrant colors that define the GTP aesthetic. Each weave is a piece of cultural history.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full kente-border" />
      </section>

      {/* Category Filter */}
      <section className="py-12 border-b border-brand-primary/5 bg-white sticky top-[72px] z-40 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
             {categories.map((cat) => (
               <button
                 key={cat}
                 onClick={() => setActiveCategory(cat)}
                 className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                   activeCategory === cat 
                     ? "bg-brand-primary text-brand-secondary shadow-lg scale-105" 
                     : "bg-brand-neutral text-brand-primary hover:bg-brand-secondary/20 border border-brand-primary/5"
                 }`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredAssets.map((img, i) => (
                <motion.div
                  key={img.url}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative"
                >
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="cursor-pointer relative aspect-[3/4] overflow-hidden rounded-sm bg-brand-primary/5 shadow-md hover:shadow-2xl transition-all duration-500 hover-brand">
                        <img
                          src={img.url}
                          alt={img.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-brand-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                          <div className="mb-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                             <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em] mb-2 block">{img.category}</span>
                             <h3 className="text-white font-serif text-2xl font-bold">{img.title}</h3>
                          </div>
                          <div className="flex items-center gap-4 transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                             <div className="bg-brand-secondary p-3 rounded-full text-brand-primary shadow-xl">
                               <ZoomIn className="h-5 w-5" />
                             </div>
                             <span className="text-white text-[10px] font-bold tracking-widest uppercase">View Details</span>
                          </div>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl p-0 border-none bg-brand-dark overflow-hidden rounded-sm shadow-2xl">
                      <div className="flex flex-col lg:flex-row h-full">
                        <div className="lg:w-2/3 bg-black flex items-center justify-center p-4">
                          <img
                            src={img.url}
                            alt={img.title}
                            className="max-h-[80vh] w-auto object-contain shadow-2xl"
                          />
                        </div>
                        <div className="lg:w-1/3 p-12 bg-brand-primary text-white flex flex-col justify-between">
                          <div className="space-y-8">
                            <div className="flex justify-between items-start">
                               <Badge className="bg-brand-secondary text-brand-primary font-bold uppercase tracking-widest text-[10px] rounded-none px-4 py-1">
                                 {img.category}
                               </Badge>
                               <div className="flex gap-4">
                                  <button className="text-white/40 hover:text-brand-secondary transition-colors"><Share2 className="h-5 w-5" /></button>
                                  <button className="text-white/40 hover:text-brand-secondary transition-colors"><Download className="h-5 w-5" /></button>
                               </div>
                            </div>
                            <div className="space-y-4">
                               <h2 className="text-4xl font-serif font-bold text-brand-secondary">{img.title}</h2>
                               <p className="text-white/60 text-lg leading-relaxed font-light italic">
                                 "{img.description}"
                               </p>
                            </div>
                            <div className="pt-8 border-t border-white/10 space-y-4">
                               <div className="flex items-center gap-4">
                                  <Info className="h-5 w-5 text-brand-secondary" />
                                  <span className="text-xs font-bold uppercase tracking-widest">Specifications</span>
                               </div>
                               <ul className="text-sm text-white/40 space-y-2">
                                  <li className="flex justify-between"><span>Material</span> <span className="text-white">100% Cotton</span></li>
                                  <li className="flex justify-between"><span>Width</span> <span className="text-white">45 inches</span></li>
                                  <li className="flex justify-between"><span>Weight</span> <span className="text-white">125 gsm</span></li>
                                  <li className="flex justify-between"><span>Heritage ID</span> <span className="text-white">GTP-{i+100}</span></li>
                               </ul>
                            </div>
                          </div>
                          <Button asChild className="w-full bg-brand-secondary text-brand-primary hover:bg-white mt-12 h-14 font-bold border-none">
                            <Link to="/contact">INQUIRE ABOUT THIS PATTERN</Link>
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Craftsmanship Deep Dive - Navy/Accent Focus */}
      <section className="py-32 bg-brand-primary text-white overflow-hidden relative">
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-brand-accent/5 -z-10" />
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="lg:w-1/2 space-y-12">
              <div>
                <span className="text-brand-secondary font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Master Class</span>
                <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">The Anatomy of <span className="text-brand-secondary">GTP Art</span></h2>
                <p className="text-xl text-brand-neutral/60 leading-relaxed font-light">
                  Our manufacturing process is a delicate dance between mechanical precision and human intuition. Every yard of fabric is a masterpiece of quality.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { title: "Eco-Dyeing", desc: "Using sustainably sourced pigments that maintain vibrancy for years." },
                  { title: "Adinkra Symbols", desc: "Collaborations with traditional custodians to preserve motif integrity." },
                  { title: "Industrial Looms", desc: "High-density weaving that ensures consistent GTP durability." },
                  { title: "Manual Audit", desc: "Every thread is visually inspected by our quality assurance masters." }
                ].map((item, i) => (
                  <div key={i} className="space-y-4 group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 border border-brand-secondary text-brand-secondary rounded-full flex items-center justify-center font-bold text-xs group-hover:bg-brand-secondary group-hover:text-brand-primary transition-all">
                        0{i + 1}
                      </div>
                      <h4 className="font-bold text-white tracking-widest uppercase text-xs">{item.title}</h4>
                    </div>
                    <p className="text-sm text-brand-neutral/40 leading-relaxed pl-14">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
               <div className="grid grid-cols-2 gap-6 relative z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="relative rounded-sm overflow-hidden shadow-2xl border-2 border-brand-secondary/20"
                  >
                    <img src={IMAGES.manufacturing} alt="Process" className="w-full aspect-[3/4] object-cover" />
                    <div className="absolute inset-0 bg-brand-primary/20" />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="relative rounded-sm overflow-hidden shadow-2xl border-2 border-brand-accent/20 mt-12"
                  >
                    <img src={GALLERY_ASSETS[0].url} alt="Result" className="w-full aspect-[3/4] object-cover" />
                    <div className="absolute inset-0 bg-brand-accent/10" />
                  </motion.div>
               </div>
               
               {/* Decorative Element */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-secondary/5 rounded-full blur-[100px] -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Final Section */}
      <section className="py-32 bg-brand-accent text-white text-center">
         <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Bring the Heritage Home</h2>
            <p className="text-xl text-white/70 mb-12 font-light">Contact our specialized consultants for wholesale pricing, custom designs, or volume industrial orders.</p>
            <Button asChild size="lg" className="bg-brand-primary text-white hover:bg-brand-dark px-12 h-16 text-xl font-bold border-none shadow-2xl">
               <Link to="/contact">TALK TO AN EXPERT</Link>
            </Button>
         </div>
      </section>
    </div>
  );
}