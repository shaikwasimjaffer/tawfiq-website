import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, Sparkles, X } from "lucide-react";
import { getCookieConsent, setCookieConsent } from "@/lib/versePersonalization";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setCookieConsent("accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    setCookieConsent("declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:bottom-6 sm:max-w-md z-[90] bg-white/95 backdrop-blur-md border border-green-200/90 rounded-2xl shadow-[0_12px_36px_-8px_rgba(5,46,22,0.18)] p-5 sm:p-6 font-['Geist',sans-serif]"
        >
          <button
            type="button"
            onClick={handleDecline}
            aria-label="Dismiss cookie notice"
            className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-green-700/60 hover:text-green-950 hover:bg-green-50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3.5 pr-5">
            <div className="w-9 h-9 rounded-xl bg-green-100/80 border border-green-200/70 flex items-center justify-center shrink-0 text-[#16A34A] mt-0.5">
              <Cookie className="w-4 h-4" />
            </div>

            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <h3 className="font-['Newsreader',serif] text-lg sm:text-xl text-green-950 font-normal leading-tight">
                  Tailored Breathing Verses
                </h3>
                <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
              </div>
              <p className="text-xs sm:text-[13px] text-green-900/75 leading-relaxed font-light">
                Accept cookies so Tawfiq can remember which sections you explore
                and your local time of day—prioritizing the Quranic verses most
                relevant to your moment. Zero ads or third-party tracking.
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleDecline}
              className="px-4 py-2 rounded-full text-xs font-medium text-green-800 hover:text-green-950 hover:bg-green-50 transition-colors cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="px-5 py-2 rounded-full text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] shadow-sm transition-all duration-200 cursor-pointer"
            >
              Accept Cookies
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
