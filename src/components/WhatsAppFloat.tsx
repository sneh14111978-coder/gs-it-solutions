"use client";

import * as React from "react";
import { shopData } from "@/lib/shopData";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function WhatsAppFloat() {
  const { shop } = shopData;
  const [showTooltip, setShowTooltip] = React.useState(true);

  // Auto-hide tooltip after 8 seconds to prevent obstruction
  React.useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 pointer-events-auto">
      {/* Interactive Tooltip Badge */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.9 }}
            className="hidden sm:flex items-center gap-2 rounded-2xl border border-border bg-surface px-3.5 py-2 text-xs font-bold text-ink shadow-xl backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span>Chat with Technician</span>
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              className="ml-1 text-muted hover:text-ink p-0.5"
              aria-label="Dismiss chat hint"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <motion.a
        href={shop.social.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        aria-label="Chat directly on WhatsApp with GS IT Solutions"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 280, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-emerald-500/40 ring-4 ring-white/20 transition-all hover:bg-[#22c55e] hover:shadow-emerald-500/60"
      >
        <MessageCircle className="h-7 w-7" />
        {/* Ambient pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
      </motion.a>
    </div>
  );
}
