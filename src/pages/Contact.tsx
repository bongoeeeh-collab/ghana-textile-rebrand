import { CONTACT_INFO } from "@/lib/constants";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Your message has been sent to the GTP team. We'll be in touch soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="pt-24 bg-brand-neutral min-h-screen">
      {/* Header - Navy Dominant */}
      <section className="bg-brand-primary py-32 relative overflow-hidden">
        <div className="absolute inset-0 kente-pattern opacity-[0.03]" />
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <span className="text-brand-secondary font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Connect With Us</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8">Start a <span className="text-brand-secondary italic">Partnership</span></h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
            Whether you're a fashion house, an industrial partner, or a heritage enthusiast, we're ready to bring your vision to life.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full kente-border" />
      </section>

      <section className="py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            {/* Contact Information - Dominant Brand Sidebar */}
            <div className="space-y-16">
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="h-[2px] w-12 bg-brand-accent" />
                    <span className="text-brand-accent font-bold tracking-[0.3em] uppercase text-xs">Direct Channels</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary leading-tight">Our Global <br />Headquarters</h2>
                </div>
                <p className="text-lg text-brand-primary/60 max-w-md font-light">
                  Our manufacturing facility and executive offices are located in the heart of Ghana's industrial landscape.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="bg-brand-primary p-4 rounded-sm shadow-lg group-hover:bg-brand-accent transition-colors duration-500">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-primary tracking-widest uppercase text-xs mb-2">Location</h3>
                      <p className="text-brand-primary/60 text-sm leading-relaxed">{CONTACT_INFO.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-6 group">
                    <div className="bg-brand-primary p-4 rounded-sm shadow-lg group-hover:bg-brand-accent transition-colors duration-500">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-primary tracking-widest uppercase text-xs mb-2">Phone</h3>
                      <p className="text-brand-primary/60 text-sm">{CONTACT_INFO.phone}</p>
                      <div className="flex items-center gap-2 mt-2 text-[10px] text-brand-accent font-bold uppercase tracking-widest">
                        <Clock className="h-3 w-3" /> Mon-Fri: 8am - 6pm
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="bg-brand-primary p-4 rounded-sm shadow-lg group-hover:bg-brand-accent transition-colors duration-500">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-primary tracking-widest uppercase text-xs mb-2">Email</h3>
                      <p className="text-brand-primary/60 text-sm">{CONTACT_INFO.email}</p>
                      <p className="text-brand-primary/60 text-sm">sales@gtpghana.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="bg-brand-primary p-4 rounded-sm shadow-lg group-hover:bg-brand-accent transition-colors duration-500">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-primary tracking-widest uppercase text-xs mb-2">Logistics</h3>
                      <p className="text-brand-primary/60 text-sm">Worldwide Shipping</p>
                      <p className="text-brand-primary/60 text-sm">DDP & CIF Available</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-brand-primary p-10 rounded-sm shadow-2xl relative overflow-hidden group"
              >
                <div className="absolute inset-0 kente-pattern opacity-10" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 text-brand-secondary font-bold mb-6">
                    <div className="bg-white/10 p-3 rounded-full">
                       <MessageSquare className="h-6 w-6" />
                    </div>
                    <span className="tracking-[0.2em] uppercase text-xs">Partner Support Hub</span>
                  </div>
                  <p className="text-white/70 text-lg font-light leading-relaxed mb-8">
                    Looking for wholesale inquiries, bulk industrial orders, or bespoke ceremonial weaves? Our dedicated account managers are ready.
                  </p>
                  <Button variant="link" className="text-brand-secondary p-0 h-auto font-bold tracking-tight text-lg group-hover:text-white transition-colors">
                     EXPLORE WHOLESALE TERMS <ArrowRight className="ml-3 h-5 w-5" />
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Inquiry Form - Polished Cream/Navy */}
            <div className="bg-white p-10 md:p-16 shadow-[0_30px_60px_-15px_rgba(0,35,102,0.15)] rounded-sm border border-brand-primary/5 relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-secondary/10 -z-10 rounded-full blur-3xl" />
              
              <div className="mb-12">
                <h2 className="text-3xl font-serif font-bold text-brand-primary mb-2">Send an Inquiry</h2>
                <p className="text-brand-primary/40 text-sm font-medium">We typically respond within 12 business hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-brand-primary/60">Full Name</Label>
                    <Input id="name" placeholder="John Mensah" required className="h-14 border-brand-primary/10 focus-visible:ring-brand-secondary bg-brand-neutral/50 font-medium" />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-brand-primary/60">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@heritage.com" required className="h-14 border-brand-primary/10 focus-visible:ring-brand-secondary bg-brand-neutral/50 font-medium" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-widest text-brand-primary/60">Inquiry Type</Label>
                  <select 
                    id="subject" 
                    required 
                    className="w-full h-14 rounded-sm border border-brand-primary/10 px-4 focus:ring-2 focus:ring-brand-secondary focus:outline-none bg-brand-neutral/50 font-medium text-sm text-brand-primary"
                  >
                    <option value="">Select an option</option>
                    <option value="wholesale">Wholesale Order</option>
                    <option value="custom">Bespoke Pattern Design</option>
                    <option value="industrial">Industrial Supply</option>
                    <option value="partnership">Brand Partnership</option>
                    <option value="other">General Inquiry</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-brand-primary/60">Your Message</Label>
                  <Textarea id="message" placeholder="Describe your vision or requirements..." className="min-h-[180px] resize-none border-brand-primary/10 focus-visible:ring-brand-secondary bg-brand-neutral/50 font-medium" required />
                </div>
                <Button type="submit" size="lg" className="w-full bg-brand-primary hover:bg-brand-dark text-white h-16 text-lg font-bold shadow-2xl border-none group">
                  SEND INQUIRY <Send className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full relative overflow-hidden">
         <div className="absolute inset-0 bg-brand-primary/10">
            {/* Placeholder for actual interactive map - Styled to match theme */}
            <div className="w-full h-full kente-pattern opacity-20" />
         </div>
         <div className="absolute inset-0 flex items-center justify-center text-brand-primary/40 pointer-events-none">
            <div className="text-center p-12 bg-white/80 backdrop-blur-sm border border-brand-primary/10 rounded-sm shadow-2xl">
               <MapPin className="h-16 w-16 mx-auto mb-6 text-brand-accent animate-bounce" />
               <h3 className="text-2xl font-serif font-bold text-brand-primary mb-2">Tema, Ghana</h3>
               <p className="uppercase tracking-[0.3em] text-[10px] font-bold">Industrial Plot 14-B</p>
            </div>
         </div>
      </section>
    </div>
  );
}