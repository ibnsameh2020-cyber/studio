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
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        // Hide the button when the top of the footer is visible in the viewport
        if (footerRect.top < window.innerHeight) {
          setIsFooterVisible(true);
        } else {
          setIsFooterVisible(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const showButton = isVisible && !isFooterVisible;


  return (
    <Dialog>
        <DialogTrigger asChild>
            <Button
              className={cn(
                "group fixed bottom-6 left-6 z-50 flex items-center justify-center overflow-hidden whitespace-nowrap shadow-lg rounded-full transition-all duration-300 ease-in-out no-print",
                "h-11 w-11 hover:w-32",
                "bg-primary/70 text-primary-foreground", // 30% transparent
                "hover:bg-primary/90",
                "gap-0 group-hover:gap-2",
                showButton ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
              )}
              aria-label="Book a Call"
            >
              <CalendarPlus className="h-6 w-6 flex-shrink-0" />
              <span className="max-w-0 opacity-0 transition-all duration-300 group-hover:max-w-xs group-hover:opacity-100">
                Book a Call
              </span>
            </Button>
        </DialogTrigger>
        <DialogContent className="p-0 border-0 w-[90vw] h-[90vh] max-w-5xl">
            <DialogHeader className="sr-only">
              <DialogTitle>Schedule a Discovery Call</DialogTitle>
              <DialogDescription>
                Use the calendar below to book a 15-minute introductory call.
              </DialogDescription>
            </DialogHeader>
            <iframe 
                src="https://cal.com/eng.samehmoussa/15min?layout=column_view" 
                className="w-full h-full rounded-lg"
                frameBorder="0"
                title="Schedule a Discovery Call"
            ></iframe>
        </DialogContent>
    </Dialog>
  );
}