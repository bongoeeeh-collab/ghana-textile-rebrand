import { Link } from "react-router-dom";
import { ArrowRight, Award, Zap, ShieldCheck, Leaf, Heart, Lightbulb, Users, Hexagon, Quote, User, Baby, Users2, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/constants";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PERSONAS = [
  { 
    id: "men", 
    name: "Men", 
    icon: User, 
    image: IMAGES.modelMan, 
    desc: "Sophisticated tailored prints for the modern man.",
    color: "bg-brand-primary" 
  },
  { 
    id: "women", 
    name: "Women", 
    icon: UserCheck, 
    image: IMAGES.modelWoman, 
    desc: "Elegant and vibrant fabrics for every occasion.",
    color: "bg-brand-accent" 
  },
  { 
    id: "children", 
    name: "Children", 
    icon: Baby, 
    image: IMAGES.modelChildren, 
    desc: "Playful and durable textiles for the young ones.",
    color: "bg-brand-secondary" 
  },
  { 
    id: "family", 
    name: "Family", 
    icon: Users2, 
    image: IMAGES.modelFamily, 
    desc: "Coordinated collections that celebrate unity.",
    color: "bg-brand-primary" 
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-brand-neutral">
      {/* Hero Section - Updated with Diverse Models */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.hero}
            alt="GTP Luxury Textiles with Diverse Models"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-primary/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/60 via-transparent to-brand-primary/80" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-[1px] w-12 bg-brand-secondary" />
              <span className="px-4 py-1.5 bg-brand-secondary text-brand-primary text-[10px] font-bold tracking-[0.3em] uppercase rounded-full">
                CELEBRATING DIVERSITY SINCE 1967
              </span>
              <div className="h-[1px] w-12 bg-brand-secondary" />
            </div>
            
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif font-bold leading-tight mb-8 text-white">
              Woven for <span className="text-brand-secondary italic">Everyone</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-white/90 mb-12 leading-relaxed max-w-2xl mx-auto font-light">
              From children to elders, GTP brings the vibrant soul of Ghana to every generation with premium craftsmanship.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button asChild size="lg" className="bg-brand-secondary text-brand-primary hover:bg-white h-16 px-10 text-lg font-bold shadow-xl border-none transition-all">
                <Link to="/products">
                  SHOP COLLECTIONS <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 h-16 px-10 text-lg font-bold backdrop-blur-sm">
                <Link to="/about">THE GTP STORY</Link>
              </Button>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full kente-border" />
      </section>

      {/* Character Select Section - NEW */}
      <section className="py-32 bg-brand-neutral relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-brand-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Tailored for You</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-primary mb-6">Browse by Persona</h2>
            <p className="text-lg text-brand-primary/60 font-light">Explore our specialized collections designed for every member of the family.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PERSONAS.map((persona, i) => (
              <motion.div
                key={persona.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[500px] overflow-hidden rounded-sm shadow-xl cursor-pointer"
              >
                <img 
                  src={persona.image} 
                  alt={persona.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-brand-primary/40 transition-colors" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-transparent to-transparent" />
                
                <div className="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500 group-hover:-translate-y-2">
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center text-white mb-6 shadow-lg", persona.color)}>
                    <persona.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">{persona.name}</h3>
                  <p className="text-white/70 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {persona.desc}
                  </p>
                  <Button asChild variant="link" className="p-0 text-brand-secondary font-bold uppercase tracking-widest text-xs h-auto border-none">
                    <Link to="/products" className="flex items-center gap-2">
                      VIEW COLLECTION <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Heritage Bar */}
      <section className="bg-brand-primary py-12 border-y border-brand-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-12 text-brand-neutral">
            {[
              { icon: ShieldCheck, text: "Authentic Certification" },
              { icon: Leaf, text: "Sustainable Sourcing" },
              { icon: Zap, text: "Fast Industrial Output" },
              { icon: Award, text: "Award Winning Designs" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 group cursor-default">
                <div className="p-2 rounded-full border border-brand-secondary/30 group-hover:bg-brand-secondary group-hover:text-brand-primary transition-all duration-300">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-neutral/80">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Redesign - Alternating Navy/Cream */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-secondary opacity-20 -z-10 rounded-full blur-3xl" />
              <div className="relative group">
                <div className="absolute inset-0 bg-brand-primary -m-4 -z-10 translate-x-4 translate-y-4 border border-brand-secondary/30" />
                <img
                  src={IMAGES.modelGenerations}
                  alt="Generations of Excellence"
                  className="rounded-sm shadow-2xl relative z-10 w-full hover-brand object-cover aspect-[4/5]"
                />
              </div>
              
              <div className="absolute -bottom-10 -right-10 bg-brand-secondary p-10 max-w-xs shadow-2xl z-20 hidden md:block border-t-4 border-brand-primary">
                 <Quote className="h-8 w-8 text-brand-primary mb-4 opacity-50" />
                 <p className="text-brand-primary font-serif text-xl font-bold italic leading-tight">
                   "We don't just print fabric; we print the story of our people."
                 </p>
                 <p className="mt-4 text-xs font-bold uppercase tracking-widest text-brand-primary/60">GTP Master Artist</p>
              </div>
            </div>
            
            <div className="lg:w-1/2 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-[2px] w-12 bg-brand-primary" />
                  <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-xs">Since 1967</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-primary leading-tight">Excellence Across Generations</h2>
              </div>
              
              <p className="text-lg md:text-xl text-brand-primary/80 leading-relaxed font-medium max-w-xl">
                For over 55 years, GTP has been the companion of every milestone. From naming ceremonies to grand celebrations, we weave quality into every yard.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
                {[
                  { icon: Heart, title: "Inclusive", desc: "Designed for all ages." },
                  { icon: Lightbulb, title: "Vibrant", desc: "Colors that stay bright." },
                  { icon: Users, title: "Community", desc: "Ghanaian made pride." },
                ].map((pillar, i) => (
                  <div key={i} className="group border-l border-brand-secondary/30 pl-6 space-y-3">
                    <div className="p-2 w-fit bg-brand-primary text-brand-secondary rounded-sm group-hover:bg-brand-accent group-hover:text-white transition-colors">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold text-brand-primary uppercase tracking-widest text-sm">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-brand-primary/60 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <Button asChild variant="link" className="text-brand-accent p-0 h-auto group text-xl font-bold tracking-tight border-none">
                  <Link to="/about" className="flex items-center">
                    THE COMPLETE LEGACY <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-3" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter - Navy Dominant */}
      <section className="py-24 bg-brand-primary relative overflow-hidden">
        <div className="absolute inset-0 kente-pattern opacity-[0.03]" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
            {[
              { label: "Years of Excellence", value: "55+" },
              { label: "Diverse Collections", value: "40+" },
              { label: "Global Reach", value: "48+" },
              { label: "Master Artists", value: "150+" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={cn(
                  "text-center px-6",
                  i !== 3 && "lg:border-r lg:border-white/10"
                )}
              >
                <div className="text-5xl md:text-7xl font-serif font-bold text-brand-secondary mb-3">{stat.value}</div>
                <div className="text-xs text-brand-neutral/40 font-bold uppercase tracking-[0.3em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Pattern Grid */}
      <section className="py-32 bg-brand-neutral">
         <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
               <div className="max-w-xl">
                  <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-primary mb-6">Our Signature Series</h2>
                  <p className="text-lg text-brand-primary/70">A glimpse into the diverse artistic vocabulary of GTP fabrics.</p>
               </div>
               <Button asChild variant="outline" className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white border-2 font-bold px-8">
                 <Link to="/gallery">VIEW ALL COLLECTIONS</Link>
               </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                 { title: "Nustyle", desc: "Vibrant designs for the modern youth.", img: IMAGES.modelChildren, color: "bg-brand-accent" },
                 { title: "Adinkra Masterpieces", desc: "Symbolism meets supreme craft.", img: IMAGES.gallery1, color: "bg-brand-secondary" },
                 { title: "Heritage Wax", desc: "The original authentic GTP wax print.", img: IMAGES.modelWoman, color: "bg-brand-primary" }
               ].map((item, i) => (
                 <div key={i} className={cn("group relative aspect-[4/5] overflow-hidden bg-brand-dark rounded-sm shadow-xl hover-brand")}>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                       <div className={cn("h-1 w-12 mb-4", item.color)} />
                       <h3 className="text-3xl font-serif font-bold text-white mb-2">{item.title}</h3>
                       <p className="text-white/60 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{item.desc}</p>
                       <Link to="/products" className="text-xs font-bold text-brand-secondary tracking-widest uppercase flex items-center gap-2">
                         EXPLORE <ArrowRight className="h-4 w-4" />
                       </Link>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Red CTA Section - High Impact */}
      <section className="py-32 bg-brand-accent text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full kente-pattern opacity-10" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20" />
        
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <Hexagon className="h-16 w-16 text-brand-secondary mx-auto mb-10" />
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-10 max-w-4xl mx-auto leading-tight">
            Ready to Experience the GTP Difference?
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto font-light">
            Whether you're designing for family, fashion, or industry, let's weave excellence together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button asChild size="lg" className="bg-brand-primary text-white hover:bg-brand-dark h-16 px-12 text-lg font-bold shadow-2xl border-none">
              <Link to="/contact">START A PROJECT</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-accent h-16 px-12 text-lg font-bold border-2">
              <Link to="/products">VIEW COLLECTIONS</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}