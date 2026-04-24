import { IMAGES } from "@/lib/constants";
import { Leaf, Droplets, Users, Globe2, Recycle, Award, ChevronDown, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function Sustainability() {
  return (
    <div className="pt-24 bg-brand-neutral min-h-screen">
      {/* Hero - Green/Navy Heritage Focus */}
      <section className="relative py-40 overflow-hidden bg-brand-primary">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.sustainability} 
            alt="Cotton Field" 
            className="w-full h-full object-cover opacity-20 scale-110 blur-sm" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/60 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-brand-secondary text-brand-primary rounded-full mb-8 shadow-xl">
              <Leaf className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Our Green Commitment</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white mb-8 leading-tight">
              Roots of the <span className="text-brand-secondary italic">Future</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
              For GTP, sustainability isn't a trend; it's the preservation of the land and communities that have nurtured our craft since 1967.
            </p>
            <div className="mt-12 animate-bounce">
              <ChevronDown className="h-8 w-8 text-brand-secondary mx-auto" />
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full kente-border" />
      </section>

      {/* Metrics Section - Cream Dominant with Branded Cards */}
      <section className="py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <span className="text-brand-accent font-bold tracking-[0.3em] uppercase text-xs">Environment</span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-primary leading-tight">
                  A Greener Legacy <br />in <span className="text-brand-accent italic">Every Yard</span>
                </h2>
              </div>
              
              <div className="space-y-8">
                {[
                  { 
                    icon: Droplets, 
                    title: "Water Stewardship", 
                    desc: "Our closed-loop treatment plant in Tema recycles 85% of process water, returning it to our operations pure and ready.",
                    color: "text-brand-primary",
                    bg: "bg-brand-primary/5"
                  },
                  { 
                    icon: Recycle, 
                    title: "Circular Economy", 
                    desc: "Fabric offcuts are transformed into premium artisanal paper and acoustic insulation, achieving near zero-waste production.",
                    color: "text-brand-accent",
                    bg: "bg-brand-accent/5"
                  },
                  { 
                    icon: Globe2, 
                    title: "Solar Integration", 
                    desc: "By 2026, 60% of our Tema industrial operations will be powered by our proprietary solar energy grid.",
                    color: "text-brand-secondary",
                    bg: "bg-brand-secondary/10"
                  }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex gap-8 group p-6 border-l-2 border-transparent hover:border-brand-primary transition-all"
                  >
                    <div className={cn("p-5 rounded-sm h-fit shadow-md transition-all group-hover:scale-110", item.bg)}>
                      <item.icon className={cn("h-8 w-8", item.color)} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-serif font-bold text-brand-primary">{item.title}</h3>
                      <p className="text-brand-primary/60 leading-relaxed text-sm max-w-md">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-brand-primary -rotate-3 translate-x-4 translate-y-4 -z-10 border border-brand-secondary/30" />
              <div className="relative overflow-hidden group rounded-sm shadow-2xl">
                <img src={IMAGES.modelFamily} alt="Eco agriculture family" className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110 aspect-[4/5]" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-transparent" />
                <div className="absolute bottom-12 left-12 right-12 text-center text-white p-10 bg-brand-primary/40 backdrop-blur-md border border-white/20">
                   <div className="text-7xl font-serif font-bold text-brand-secondary mb-2">100%</div>
                   <p className="text-xs uppercase tracking-[0.4em] font-bold text-white/80">Traceable Ghanaian Cotton</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Impact - Navy Background with Gold/Red Highlights */}
      <section className="py-32 bg-brand-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 kente-pattern opacity-[0.05]" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <span className="text-brand-secondary font-bold tracking-[0.3em] uppercase text-xs">The Human Thread</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-secondary">Social Empowerment</h2>
            <p className="text-brand-neutral/60 text-lg font-light">Sustainability is about people. We invest in the souls that weave our success.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Users, 
                title: "Living Wages", 
                desc: "Every GTP employee earns 40% above the national minimum wage, with full health coverage for their dependents." 
              },
              { 
                icon: Award, 
                title: "Educational Grants", 
                desc: "The GTP Foundation has provided over 2,500 scholarships to the children of our textile workers since 2005." 
              },
              { 
                icon: CheckCircle2, 
                title: "Smallholder Direct", 
                desc: "We bypass middlemen, purchasing directly from 5,000+ smallholder cotton farmers in Northern Ghana." 
              },
            ].map((impact, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-brand-dark/40 p-12 rounded-sm border border-white/5 text-center flex flex-col items-center group hover:bg-brand-dark transition-all duration-500 hover:border-brand-secondary/30 shadow-xl"
              >
                <div className="p-4 bg-brand-secondary text-brand-primary rounded-full mb-8 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-500">
                  <impact.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-secondary mb-4 tracking-tight group-hover:text-white">{impact.title}</h3>
                <p className="text-brand-neutral/40 leading-relaxed text-sm font-light">{impact.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Footer */}
      <section className="py-24 bg-brand-neutral border-t border-brand-primary/5">
        <div className="container mx-auto px-4 text-center">
           <h3 className="text-brand-primary/40 font-bold uppercase tracking-[0.3em] text-[10px] mb-12">Globally Certified Excellence</h3>
           <div className="flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
              {["ISO 9001:2015", "Fair Trade Textiles", "OEKO-TEX Standard", "Ghana Standards Authority"].map((cert) => (
                <span key={cert} className="text-2xl font-serif font-bold text-brand-primary">{cert}</span>
              ))}
           </div>
           
           <div className="mt-20">
              <Button asChild size="lg" className="bg-brand-accent text-white hover:bg-brand-primary px-12 h-16 text-lg font-bold border-none shadow-xl transition-all">
                 <Link to="/contact">DOWNLOAD SUSTAINABILITY REPORT</Link>
              </Button>
           </div>
        </div>
      </section>
    </div>
  );
}