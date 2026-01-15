import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      
      <section className="bg-primary pt-32 pb-16 text-white text-center">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">About Us</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Your local, trusted plumbing experts in Dublin.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <img 
                src="https://i.ibb.co/HLXfkt9g/16aa8f99-9ce0-45c7-88e0-8cf9f934d4a2.jpg" 
                alt="S&S Mechanical Team at Work" 
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl font-heading font-bold text-primary">Who We Are</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                S&S Mechanical Installations was founded on a simple principle: providing reliable, high-quality plumbing services to homeowners without the hassle.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are <strong>not</strong> a call center, a franchise, or a middleman service. When you call us, you are speaking directly to experienced tradespeople who understand the trade and care about your home.
              </p>
              
              <div className="bg-primary/5 p-6 rounded-xl border-l-4 border-primary mt-6">
                <h3 className="font-bold text-xl mb-3">Our Promise</h3>
                <ul className="space-y-3">
                  {[
                    "Honest, transparent advice",
                    "No hidden fees or surprises",
                    "Respect for your time and property",
                    "Fully insured and qualified work"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </div>
  );
}
