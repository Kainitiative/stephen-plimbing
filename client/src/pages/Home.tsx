import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Phone, Shield, User, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { FloatingActions } from "@/components/FloatingActions";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    { icon: User, title: "Qualified Plumbers", desc: "Fully trained and insured professionals." },
    { icon: Shield, title: "Quality Workmanship", desc: "We take pride in doing the job right." },
    { icon: Clock, title: "Reliable Service", desc: "We show up on time, every time." },
    { icon: Star, title: "Experienced", desc: "Years of experience in domestic plumbing." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[800px] flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.ibb.co/XrcVW01F/537a3569-ad07-48f0-96f2-18e0979a47e3.jpg" 
            alt="Professional Plumbing Service" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight text-white">
                Reliable Domestic Plumbing <span className="text-amber-400">in Dublin</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-lg">
                S&S Mechanical Installations provides professional, honest, and high-quality plumbing services for homeowners. We are the experts you can trust.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+353852131096">
                  <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground text-lg h-14 px-8 shadow-xl shadow-accent/20">
                    <Phone className="mr-2 h-5 w-5" /> Emergency Call
                  </Button>
                </a>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-primary hover:bg-white hover:text-primary text-lg h-14 px-8 bg-white/90">
                    View Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 -mt-32 relative z-20">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-xl border border-gray-100 hover:border-secondary/30 transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Why Choose <span className="text-primary">S&S Mechanical?</span>
              </h2>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                We are not a call centre or a franchise. When you contact us, you deal directly with experienced tradespeople who take pride in clear communication and honest advice.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Fast response times for emergencies",
                  "Clear, upfront pricing",
                  "Respect for your home and property",
                  "Dependable after-service support"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about">
                <Button className="group">
                  More About Us 
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-secondary/10 rounded-2xl transform rotate-3 scale-105"></div>
              <img 
                src="https://i.ibb.co/svCpLTkP/0-E15-B24-D-7-D4-D-48-AC-8-CC1-7-A2-E6-D85377-A.jpg" 
                alt="Plumbing Work" 
                className="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-video"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">Request a Quote Today</h2>
              <p className="text-lg text-muted-foreground">
                Whether you have a leaky tap or need a full system installation, we're here to help. 
                Fill out the form and we'll get back to you as soon as possible.
              </p>
              <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  Direct Line
                </h4>
                <p className="text-muted-foreground mb-4">Need immediate assistance?</p>
                <a href="tel:+353852131096" className="text-2xl font-bold text-primary hover:text-secondary transition-colors">
                  +353 85 213 1096
                </a>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </div>
  );
}
