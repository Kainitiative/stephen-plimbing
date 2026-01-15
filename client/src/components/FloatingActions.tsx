import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <motion.a
        href="https://wa.me/353852131096"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center hover:shadow-[#25D366]/40 hover:shadow-xl transition-shadow"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </motion.a>
      
      <motion.a
        href="tel:+353852131096"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ delay: 0.1 }}
        className="w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg flex items-center justify-center hover:shadow-accent/40 hover:shadow-xl transition-shadow md:hidden"
        title="Call Now"
      >
        <Phone className="w-7 h-7 fill-current" />
      </motion.a>
    </div>
  );
}
