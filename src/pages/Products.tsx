import { IMAGES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, ShoppingBag, ArrowRight, Star, Filter } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const PRODUCTS = [
  { id: 1, name: "Regal Kente Collection", category: "Men", price: "GH₵ 1,200", image: IMAGES.modelMan, badge: "New", rating: 5 },
  { id: 2, name: "Heritage Wax Gown", category: "Women", price: "GH₵ 850", image: IMAGES.modelWoman, badge: "Best Seller", rating: 5 },
  { id: 3, name: "Playful Prints Set", category: "Children", price: "GH₵ 350", image: IMAGES.modelChildren, badge: "Limited", rating: 4 },
  { id: 4, name: "Family Unity Pack", category: "Family", price: "GH₵ 2,500", image: IMAGES.modelFamily, badge: "Exclusive", rating: 5 },
  { id: 5, name: "Signature Wax Print", category: "Unisex", price: "GH₵ 450", image: IMAGES.gallery2, badge: null, rating: 5 },
  { id: 6, name: "Eco-Cotton Series", category: "Sustainable", price: "GH₵ 320", image: IMAGES.sustainability, badge: "Organic", rating: 5 },
];

export default function Products() {
  return (
    <div className="pt-24 bg-brand-neutral min-h-screen">
      {/* Header - Navy Dominant */}
      <section className="bg-brand-primary py-32 relative overflow-hidden">
        <div className="absolute inset-0 kente-pattern opacity-[0.03]" />
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <span className="text-brand-secondary font-bold tracking-[0.4em] uppercase text-xs mb-6 block">The Collection</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8">Premium <span className="text-brand-secondary italic">Apparel</span></h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
            From regal men's attire to elegant women's gowns and vibrant children's wear, discover the diversity of GTP.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full kente-border" />
      </section>

      {/* Filter Bar - Branded Cream/Navy */}
      <div className="bg-white border-b sticky top-[72px] z-40 shadow-md">
        <div className="container mx-auto px-4 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4 bg-brand-neutral border border-brand-primary/10 px-6 py-3 rounded-full flex-1 max-w-md shadow-inner">
            <Search className="h-5 w-5 text-brand-primary/40" />
            <input
              type="text"
              placeholder="Search by person, style or collection..."
              className="bg-transparent border-none focus:outline-none text-sm w-full font-medium text-brand-primary"
            />
          </div>
          <div className="flex items-center gap-6">
            <Button variant="outline" size="sm" className="hidden sm:flex border-brand-primary/20 text-brand-primary hover:bg-brand-primary hover:text-white h-11 px-6 font-bold uppercase tracking-widest text-xs transition-all border-none">
              <SlidersHorizontal className="h-4 w-4 mr-2" /> Filter Collections
            </Button>
            <div className="flex gap-4 items-center">
              {["All", "Men", "Women", "Children", "Family"].map((cat) => (
                <button key={cat} className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 text-brand-primary/60 hover:text-brand-accent transition-colors border-b-2 border-transparent hover:border-brand-accent">
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group bg-white rounded-sm overflow-hidden border border-brand-primary/5 shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-neutral">
                  {product.badge && (
                    <div className="absolute top-6 left-6 z-10">
                       <Badge className="bg-brand-accent text-white px-4 py-1 rounded-none font-bold uppercase tracking-widest text-[10px] shadow-lg border-none">
                        {product.badge}
                      </Badge>
                    </div>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-primary/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8 backdrop-blur-[2px]">
                    <Button 
                      onClick={() => toast.success(`${product.name} added to inquiry cart!`)}
                      className="bg-brand-secondary text-brand-primary hover:bg-white transition-all duration-300 w-full font-bold h-14 text-lg border-none"
                    >
                      <ShoppingBag className="h-5 w-5 mr-3" /> QUICK INQUIRY
                    </Button>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-accent mb-2 block">{product.category} Collection</span>
                      <h3 className="text-2xl font-serif font-bold text-brand-primary group-hover:text-brand-accent transition-colors">{product.name}</h3>
                    </div>
                    <div className="flex items-center gap-1 text-brand-secondary">
                      {[...Array(product.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-brand-primary/5">
                    <p className="text-xl font-bold text-brand-primary tracking-tight">{product.price}</p>
                    <Link to="/contact" className="text-xs font-bold uppercase tracking-widest text-brand-primary/40 hover:text-brand-primary flex items-center gap-2 transition-colors">
                      DETAILS <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services - Navy Background */}
      <section className="py-32 bg-brand-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 kente-pattern opacity-[0.05]" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
             <div className="max-w-2xl text-center md:text-left">
               <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-secondary mb-6 leading-tight">Bespoke Tailoring Solutions</h2>
               <p className="text-brand-neutral/60 text-lg font-light leading-relaxed">
                 We partner with the finest designers across Africa to bring GTP fabrics to life in stunning silhouettes.
               </p>
             </div>
             <Button asChild className="bg-brand-secondary text-brand-primary hover:bg-white font-bold h-14 px-10 border-none transition-all">
               <Link to="/contact">PARTNER WITH US</Link>
             </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Custom Weaving", desc: "Bespoke Kente patterns for weddings, corporate gifts, and national events. We help you tell your unique story through threads." },
              { title: "Designer Collaborations", desc: "Special access to limited-edition wax prints for fashion houses and independent designers globally." },
              { title: "Personal Style Consulting", desc: "Expert advice on fabric selection for your body type, occasion, and heritage from our master craftsmen." },
              { title: "Heritage Bulk Orders", desc: "Supply of authentic fabrics for traditional ceremonies, festivals, and large-scale cultural events." },
            ].map((service, i) => (
              <div key={i} className="bg-white/5 p-10 rounded-sm border border-white/10 hover:border-brand-secondary/50 transition-all group">
                <h3 className="text-2xl font-serif font-bold text-brand-secondary mb-4 group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-brand-neutral/60 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}