
"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { CalendarPlus } from "lucide-react";

export default function FloatingCallButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1500);
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        setIsFooterVisible(footerRect.top < window.innerHeight);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', handleScroll); };
  }, []);

  return (
    <Dialog>
        <DialogTrigger asChild>
            <Button
              className={cn(
                "group fixed bottom-8 left-8 z-[60] flex items-center justify-center overflow-hidden whitespace-nowrap shadow-2xl rounded-full transition-all duration-500 ease-in-out no-print",
                "h-14 w-14 hover:w-40 border-2 border-primary/20",
                "bg-[#E8C15A]/90 text-black hover:bg-[#E8C15A]",
                "gap-0 group-hover:gap-3",
                isVisible && !isFooterVisible ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
              )}
              aria-label="Book a Strategic Discovery Call"
            >
              <CalendarPlus className="h-6 w-6 flex-shrink-0" />
              <span className="max-w-0 opacity-0 transition-all duration-300 group-hover:max-w-xs group-hover:opacity-100 font-bold uppercase tracking-widest text-[10px]">
                Book a Call
              </span>
            </Button>
        </DialogTrigger>
        <DialogContent className="p-0 border-0 w-[95vw] h-[90vh] max-w-6xl shadow-2xl bg-black/95">
            <DialogHeader className="sr-only">
              <DialogTitle>Schedule a Discovery Call</DialogTitle>
              <DialogDescription>Book a 15-minute strategic consultation via Cal.com.</DialogDescription>
            </DialogHeader>
            <iframe 
                src="https://cal.com/eng.samehmoussa/15min?layout=column_view" 
                className="w-full h-full rounded-lg"
                frameBorder="0"
                title="Cal.com Booking"
            ></iframe>
        </DialogContent>
    </Dialog>
  );
}
