import { Link } from "wouter";
import { Phone, Mail, MapPin, ShieldCheck, Clock, Wrench } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white p-1 rounded">
                <img 
                  src="https://i.ibb.co/JWMDNpsm/Capture.png" 
                  alt="S&S Mechanical Installations" 
                  className="h-8 w-auto object-contain"
                />
              </div>
              <span className="font-heading font-bold text-xl">S&S Mechanical</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Professional domestic plumbing services in Dublin. 
              We are experienced tradespeople, not a call center. 
              Reliable, honest, and high-quality workmanship guaranteed.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-heading text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-secondary transition-colors inline-block">Home</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-secondary transition-colors inline-block">Our Services</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors inline-block">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary transition-colors inline-block">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-heading text-white mb-4">Our Services</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-secondary" /> Emergency Callouts
              </li>
              <li className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-secondary" /> Leak Repairs
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-secondary" /> Heating Systems
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" /> Bathroom Plumbing
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-heading text-white mb-4">Contact Us</h3>
            <div className="space-y-3">
              <a href="tel:+353852131096" className="flex items-center gap-3 hover:text-secondary transition-colors group">
                <div className="bg-primary-foreground/10 p-2 rounded-full group-hover:bg-secondary group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+353 85 213 1096</span>
              </a>
              <a href="mailto:info@ssmechanicalinstallations.com" className="flex items-center gap-3 hover:text-secondary transition-colors group">
                <div className="bg-primary-foreground/10 p-2 rounded-full group-hover:bg-secondary group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span>Contact via Form</span>
              </a>
              <div className="flex items-center gap-3 group">
                <div className="bg-primary-foreground/10 p-2 rounded-full">
                  <MapPin className="w-5 h-5" />
                </div>
                <span>Dublin & Surrounding Areas</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/60 text-sm">
          <p>&copy; {new Date().getFullYear()} S&S Mechanical Installations Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
