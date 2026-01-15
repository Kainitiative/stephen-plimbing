import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { motion } from "framer-motion";
import { Droplet, Wrench, Thermometer, ShowerHead, Home, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      icon: ShieldAlert,
      title: "Emergency Callouts",
      description: "Burst pipes, sudden leaks, or loss of water? We provide rapid response to protect your home from damage.",
      color: "text-red-500",
      bg: "bg-red-50"
    },
    {
      icon: Droplet,
      title: "Leak Repairs",
      description: "From dripping taps to hidden pipe leaks, we trace and fix leaks efficiently to save water and prevent damage.",
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      icon: Thermometer,
      title: "Heating Systems",
      description: "Radiator repairs, valve replacements, and power flushing to keep your home warm and efficient.",
      color: "text-orange-500",
      bg: "bg-orange-50"
    },
    {
      icon: ShowerHead,
      title: "Bathroom Plumbing",
      description: "Installation and repair of showers, toilets, sinks, and baths. Complete bathroom fit-outs available.",
      color: "text-teal-500",
      bg: "bg-teal-50"
    },
    {
      icon: Home,
      title: "Kitchen Plumbing",
      description: "Washing machine installation, dishwasher plumbing, sink replacements, and tap repairs.",
      color: "text-indigo-500",
      bg: "bg-indigo-50"
    },
    {
      icon: Wrench,
      title: "Tanks & Cylinders",
      description: "Hot water cylinder replacement, immersion heater repairs, and attic tank maintenance.",
      color: "text-purple-500",
      bg: "bg-purple-50"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      
      {/* Page Header */}
      <section className="bg-primary pt-32 pb-16 text-white text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Services</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Comprehensive domestic plumbing solutions tailored to your home's needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-shadow group"
              >
                <div className={`w-14 h-14 rounded-xl ${service.bg} ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4 text-primary">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link href="/contact">
                  <span className="text-sm font-bold text-primary hover:text-secondary cursor-pointer flex items-center">
                    Get a Quote &rarr;
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-primary/5 py-16 border-y border-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold mb-4 text-primary">Have a Plumbing Emergency?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Don't let a leak cause lasting damage. We prioritize emergency calls to get your water back on and your home safe.
          </p>
          <a href="tel:+353852131096">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 h-12 shadow-lg">
              Call Now: +353 85 213 1096
            </Button>
          </a>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </div>
  );
}
