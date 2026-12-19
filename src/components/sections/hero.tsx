
"use client";

import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Trophy, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const sentences = [
    "Most transformations fail not because of poor strategy, but because of disconnected execution.",
    "I turn 'cost centers' into 'public value engines'.",
    "I use AI Governance, Value Engineering, and Human-Centric Leadership to bridge the gap."
];

const sideLogos = [
    "https://i.ibb.co/kzQmy89/70bee6de-6292-4040-bd78-4b8ed275e938-removalai-preview.png",
    "https://i.ibb.co/pBk2bKKy/536ae902-2fc5-4679-91e6-7af31fcbfea9-removalai-preview.png",
    "https://i.ibb.co/Rps1TB7f/rosmiman-Logo.png",
    "https://i.ibb.co/GvghpwsX/Method.png",
    "https://i.ibb.co/G4MnBprK/ESG.webp",
    "https://i.ibb.co/j9fm4yYz/Olympus-Corporation-logo-svg.png",
    "https://i.ibb.co/DgTk9pVf/KFMC.png"
];

const DURATION = 4000;

const SwitchingHeroText = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (!isHovered) {
            timer = setTimeout(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % sentences.length);
            }, DURATION);
        }
        return () => clearTimeout(timer);
    }, [currentIndex, isHovered]);

    const nextCard = () => setCurrentIndex((prevIndex) => (prevIndex + 1) % sentences.length);
    const prevCard = () => setCurrentIndex((prevIndex) => (prevIndex - 1 + sentences.length) % sentences.length);

    return (
        <div 
            className="relative w-full max-w-2xl mx-auto flex items-center justify-center text-base md:text-lg mb-10 h-[220px] group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {sentences.map((sentence, index) => {
                const position = (index - currentIndex + sentences.length) % sentences.length;
                const isCurrent = position === 0;

                let styles: React.CSSProperties = {
                    transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'absolute',
                    width: '95%',
                };

                if (isCurrent) {
                    styles = { ...styles, transform: 'translateY(0) scale(1)', opacity: 1, zIndex: 30 };
                } else if (position === sentences.length - 1) {
                    styles = { ...styles, transform: 'translateY(-1.5rem) scale(0.95) rotate(-2deg)', opacity: 0.8, zIndex: 25 };
                } else {
                    styles = { ...styles, transform: 'translateY(2rem) scale(0.8)', opacity: 0, zIndex: 20 };
                }

                return (
                    <div key={index} style={styles}>
                        <div
                            className={cn(
                                "relative overflow-hidden rounded-2xl p-8 shadow-2xl w-full min-h-[160px] flex items-center justify-center transition-colors",
                                isCurrent 
                                    ? "bg-[#062a30]/95 text-[#FAF6EE] border border-primary/40 shadow-primary/20" 
                                    : "bg-[#062a30]/60 backdrop-blur-lg border border-primary/20 text-[#FAF6EE]/80"
                            )}
                        >
                            <p className="text-center px-6 leading-relaxed font-medium">{sentence}</p>
                            {isCurrent && (
                                <>
                                    <div className="absolute top-4 right-4 text-[10px] font-mono opacity-50 uppercase tracking-widest">
                                        Insight {currentIndex + 1}
                                    </div>
                                    <div className="absolute bottom-0 left-0 h-1 bg-primary/20 w-full">
                                        <div
                                            key={currentIndex}
                                            className="h-1 bg-primary"
                                            style={{ animation: `progress-bar ${DURATION / 1000}s linear forwards` }}
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                );
            })}
            
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-40 flex justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={prevCard} className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white" aria-label="Previous"><ChevronLeft className="w-6 h-6" /></button>
                <button onClick={nextCard} className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white" aria-label="Next"><ChevronRight className="w-6 h-6" /></button>
            </div>
        </div>
    );
};

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const ipmImage = PlaceHolderImages.find(img => img.id === 'cert-algorithmic-pmo');

  const handleScrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      const targetScroll = servicesSection.offsetTop + (window.innerHeight * 1.5);
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-32 pb-16">
      
      <div className="absolute top-1/2 -translate-y-[25%] left-8 lg:left-16 hidden lg:block z-30">
        <div className="h-[380px] w-64 bg-black/40 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-2xl overflow-hidden relative flex flex-col">
            <div className="pt-6 pb-4 px-4 text-center bg-black/40 backdrop-blur-md z-20 border-b border-white/5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">Trusted Partner</p>
            </div>
            <div className="flex-grow relative overflow-hidden z-0">
                <div className="flex flex-col animate-marquee-scroll-down">
                    {[...sideLogos, ...sideLogos].map((logo, idx) => (
                        <div key={idx} className="h-[130px] w-full flex items-center justify-center p-3">
                            <div className="relative w-48 h-24 bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-2xl shadow-xl flex items-center justify-center transition-transform hover:scale-105 duration-300 p-4">
                                <Image src={logo} alt="Partner" fill className="object-contain" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>

      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center flex-grow justify-center lg:max-w-4xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-headline font-bold mb-4 text-[#FAF6EE]">
          Strategy is Vision.<br />
          <span className="text-[#E8C15A]">Execution is Reality.</span>
        </h1>
        <p className="text-xl sm:text-2xl md:text-4xl text-[#FAF6EE]/90 font-headline mb-4">
            I Bridge the Gap.
        </p>

        {/* Current Role Indicator */}
        <div className="mb-12 flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full text-[10px] md:text-xs font-bold text-primary uppercase tracking-[0.2em] animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Currently: Strategic Planning @ Saudi Irrigation Organization
        </div>
        
        <div className="w-full">
            <SwitchingHeroText />
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
            <Button size="lg" className="group bg-[#E8C15A] text-black hover:bg-[#E8C15A]/90 font-bold px-8 h-14" onClick={handleScrollToServices}>
              Audit Portfolio Strategy
              <ArrowDown className="w-5 h-5 ml-2 transition-transform group-hover:translate-y-1" />
            </Button>
            <Link href="/articles">
                <Button size="lg" variant="outline" className="group border-[#E8C15A] text-[#E8C15A] hover:bg-[#E8C15A]/10 font-bold px-8 h-14">
                    Explore Manifesto
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
            </Link>
        </div>
      </div>
      
      <div className="absolute top-1/2 -translate-y-1/2 right-8 lg:right-16 w-64 hidden lg:block z-30 space-y-4">
        <Dialog>
            <DialogTrigger asChild>
                <div className="cursor-pointer group relative bg-card/80 backdrop-blur-2xl border border-primary/40 rounded-2xl shadow-[0_0_50px_rgba(255,191,0,0.15)] overflow-hidden transition-all duration-500 hover:shadow-primary/30 hover:border-primary/80 hover:-translate-y-2 p-6 flex flex-col items-center">
                    <div className="relative mb-4 w-40 h-40">
                        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse"></div>
                        <div className="relative w-full h-full flex items-center justify-center overflow-visible">
                            {ipmImage ? (
                                <Image src={ipmImage.imageUrl} alt="IPM" fill className="object-contain drop-shadow-[0_0_15px_rgba(255,191,0,0.4)] transition-transform duration-500 group-hover:scale-110" />
                            ) : (
                                <Trophy className="w-16 h-16 text-primary drop-shadow-[0_0_10px_rgba(255,191,0,0.6)]" />
                            )}
                        </div>
                        <div className="absolute bottom-6 right-6 bg-primary text-black text-[10px] font-bold px-3 py-1.5 rounded-full shadow-xl border-2 border-background z-10">2026</div>
                    </div>
                    <div className="text-center space-y-1.5">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">IPM Global Author</p>
                        <h3 className="text-sm font-headline font-bold text-foreground leading-tight">Institute of Project Management</h3>
                        <p className="text-[10px] text-muted-foreground italic leading-tight">&quot;The Algorithmic PMO&quot;</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-primary/10 w-full flex items-center justify-center gap-2 text-[10px] text-primary font-bold uppercase tracking-[0.2em]">VERIFY CREDENTIAL <ExternalLink className="w-3.5 h-3.5" /></div>
                </div>
            </DialogTrigger>
            <DialogContent className="p-0 border-0 w-[95vw] h-[90vh] max-w-6xl bg-background/95 backdrop-blur-xl">
                <iframe src="https://hub.instituteprojectmanagement.com/ipm-author-2026/same7mousa/" className="w-full h-full rounded-lg" title="IPM Profile"></iframe>
            </DialogContent>
        </Dialog>

        {/* My Current Role Card */}
        <div className="relative bg-card/80 backdrop-blur-2xl border border-primary/40 rounded-2xl shadow-[0_0_50px_rgba(255,191,0,0.15)] overflow-hidden transition-all duration-500 hover:shadow-primary/30 hover:border-primary/80 hover:-translate-y-2 flex flex-col">
            <div className="bg-[#E8C15A] py-3 text-center">
                <h3 className="text-sm font-headline font-bold text-black uppercase tracking-widest">My Current Role</h3>
            </div>
            <div className="p-6 flex flex-col items-center text-center space-y-4">
                <p className="text-[11px] font-medium text-foreground/90 leading-relaxed">
                    Strategic Planning & Cost Efficiency Consultant
                </p>
                <div className="text-primary font-bold text-sm">.</div>
                <p className="text-[11px] font-medium text-foreground/90 leading-relaxed">
                    Driving Efficiency in Major Government Portfolios
                </p>
                <div className="text-primary font-bold text-sm">.</div>
                <p className="text-[11px] font-medium text-foreground/90 leading-relaxed">
                    Digital Transformation & Governance
                </p>
            </div>
        </div>
      </div>

    </section>
  );
}
