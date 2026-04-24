import { IMAGES } from "@/lib/constants";
import { motion } from "framer-motion";
import { Shield, Users, Lightbulb, Target, History, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="pt-24 bg-brand-neutral min-h-screen">
      {/* Heritage Header - Navy Dominant */}
      <section className="bg-brand-primary py-32 relative overflow-hidden">
        <div className="absolute inset-0 kente-pattern opacity-[0.03]" />
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <span className="text-brand-secondary font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Our Legacy</span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8">Authentic <span className="text-brand-secondary italic">Ghanaian</span> Excellence</h1>
            <p className="text-xl md:text-2xl text-white/70 font-light leading-relaxed">
              For over half a century, we have been the vibrant heartbeat of the African textile industry, weaving heritage into the fabric of daily life.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full kente-border" />
      </section>

      {/* The Story Section - Cream Dominant */}
      <section className="py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 border-2 border-brand-secondary/30 rounded-sm -z-10 translate-x-4 translate-y-4" />
              <img
                src={IMAGES.gallery2}
                alt="Heritage Fashion"
                className="rounded-sm shadow-2xl relative z-10 w-full"
              />
              <div className="absolute top-10 -right-10 bg-brand-accent text-white px-8 py-10 shadow-2xl z-20 hidden xl:block border-l-8 border-brand-primary">
                <span className="text-6xl font-serif font-bold italic block leading-none mb-2">55+</span>
                <span className="text-xs font-bold tracking-[0.2em] uppercase">Years of Artistry</span>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-[2px] w-12 bg-brand-primary" />
                  <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-xs">Since 1967</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-primary leading-tight">The Genesis of GTP</h2>
              </div>
              
              <div className="space-y-6 text-lg text-brand-primary/80 leading-relaxed font-medium">
                <p>
                  Established in Tema, Ghana Textile Printing (GTP) was born from a vision to celebrate African identity through premium textiles. What began as a humble weaving project has evolved into a global symbol of heritage and craftsmanship.
                </p>
                <p>
                  Today, we bridge the gap between ancestral artistry and modern industrial innovation. Every yard of GTP fabric is a testament to the resilience and creativity of the Ghanaian spirit.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
                 <div className="space-y-3 p-6 border-l-4 border-brand-secondary bg-white shadow-sm">
                    <Target className="h-8 w-8 text-brand-accent mb-2" />
                    <h3 className="text-xl font-serif font-bold text-brand-primary">Our Mission</h3>
                    <p className="text-sm text-brand-primary/60 leading-relaxed">To produce exceptional textiles that empower African creativity and represent Ghana's excellence on the global stage.</p>
                 </div>
                 <div className="space-y-3 p-6 border-l-4 border-brand-primary bg-white shadow-sm">
                    <Lightbulb className="h-8 w-8 text-brand-secondary mb-2" />
                    <h3 className="text-xl font-serif font-bold text-brand-primary">Our Vision</h3>
                    <p className="text-sm text-brand-primary/60 leading-relaxed">To be the most innovative and sustainable textile brand in Africa, defining the next century of fashion.</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section - Navy background with Gold icons */}
      <section className="py-32 bg-brand-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-brand-secondary">The Pillars of Our Pride</h2>
            <p className="text-brand-neutral/60 text-lg">Our core values are woven into every thread we produce.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Shield, 
                title: "AUTHENTICITY", 
                desc: "We are the guardians of genuine Ghanaian motifs, ensuring that every pattern respects its cultural origins." 
              },
              { 
                icon: History, 
                title: "HERITAGE", 
                desc: "We preserve the weaving traditions of our ancestors while adapting them for the contemporary world." 
              },
              { 
                icon: Globe, 
                title: "GLOBAL IMPACT", 
                desc: "GTP fabrics are found on runways in Paris, New York, and Tokyo, representing African excellence." 
              },
              { 
                icon: Users, 
                title: "COMMUNITY", 
                desc: "Our success is measured by the thousands of livelihoods we support across the entire textile value chain." 
              },
              { 
                icon: Lightbulb, 
                title: "INNOVATION", 
                desc: "We invest in world-class technology to ensure our fabrics are durable, vibrant, and high-performing." 
              },
              { 
                icon: Target, 
                title: "QUALITY", 
                desc: "The GTP hallmark is a promise of perfection. If it's not excellent, it's not GTP." 
              }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-brand-dark/40 p-10 border border-white/10 rounded-sm hover:border-brand-secondary/50 transition-all group"
              >
                <div className="w-14 h-14 bg-brand-secondary text-brand-primary rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-500">
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-widest text-brand-secondary uppercase">{pillar.title}</h3>
                <p className="text-brand-neutral/60 leading-relaxed text-sm">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-neutral">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold text-brand-primary mb-8">Partner with a Legacy Brand</h2>
          <div className="flex justify-center gap-6">
            <Button asChild size="lg" className="bg-brand-primary text-white hover:bg-brand-dark px-10 h-14 text-lg font-bold border-none">
              <Link to="/contact">CONTACT SALES</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-10 h-14 text-lg font-bold border-2">
              <Link to="/products">VIEW CATALOG</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}