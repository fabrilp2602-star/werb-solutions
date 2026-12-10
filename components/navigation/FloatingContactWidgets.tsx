"use client";

import { useEffect, useState } from "react";
import { PhoneCall } from "lucide-react";
import { usePathname } from "next/navigation";
import { useSite } from "@/context/SiteContext";

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.8.7 12.07c0 2 .52 3.95 1.52 5.67L.6 23.65l6.04-1.58a11.33 11.33 0 0 0 5.41 1.38h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.03z" />
    </svg>
  );
}

export default function FloatingContactWidgets() {
  const pathname = usePathname();
  const { texts } = useSite();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const updateVisibility = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const isDesktop = window.matchMedia("(min-width: 768px)").matches;
        const viewportHeight = window.innerHeight;
        const overlapsViewport = (element: Element | null) => {
          if (!element) return false;
          const rect = element.getBoundingClientRect();
          return rect.top < viewportHeight && rect.bottom > 0;
        };
        const hero = document.querySelector("[data-static-hero]");
        const footer = document.querySelector("footer");
        setIsVisible(isDesktop && !overlapsViewport(hero) && !overlapsViewport(footer));
      });
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  const phone = texts.phone.replace(/\D/g, "") || "19295847647";
  const whatsapp = texts.whatsappNumber.replace(/\D/g, "") || phone;

  return (
    <aside
      aria-label="Contact WERB Solutions"
      aria-hidden={!isVisible}
      className={`pointer-events-none fixed bottom-7 right-6 z-40 hidden flex-col gap-3 md:flex ${
        isVisible ? "translate-y-0 opacity-100 transition-[opacity,transform] duration-200" : "translate-y-2 opacity-0 transition-none"
      }`}
    >
      {texts.whatsappVisible && (
        <a
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello WERB Solutions, I need an official NYC electrical estimate.")}`}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
          aria-label="Chat with WERB Solutions on WhatsApp"
          title="WhatsApp"
          className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-[#25D366] text-white shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
        >
          <WhatsAppMark />
        </a>
      )}
      <a
        href={`tel:${phone}`}
        tabIndex={isVisible ? 0 : -1}
        aria-label="Call WERB Solutions"
        title="Call WERB Solutions"
        className="pointer-events-auto grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-[#e6c75c] text-[#11130f] shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6c75c]"
      >
        <PhoneCall className="h-5 w-5" aria-hidden="true" />
      </a>
    </aside>
  );
}
