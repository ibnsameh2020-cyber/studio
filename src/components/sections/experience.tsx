
"use client";

import { experience } from '@/data/experience';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight, Briefcase, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from '@/lib/utils';

export default function ExperienceSection() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 relative py-12">
      <div className="max-w-5xl mx-auto relative">
        {/* Vertical Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/10 to-transparent -translate-x-1/2 hidden md:block"></div>
        
        <div className="space-y-12 md:space-y-24 relative">
          {experience.map((item, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={item.id} 
                data-reveal 
                className={cn(
                    "relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0",
                    !isEven && "md:flex-row-reverse"
                )}
              >
                {/* Timeline Dot (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20 flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-primary border-4 border-background shadow-[0_0_15px_rgba(255,191,0,0.6)]"></div>
                </div>

                {/* Card Container */}
                <div className="w-full md:w-[45%]">
                    <Dialog>
                    <DialogTrigger asChild>
                        <Card className={cn(
                        "group relative bg-card/40 backdrop-blur-md border border-border/20 shadow-xl p-6 md:p-8 flex flex-col transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 cursor-pointer overflow-hidden",
                        isEven ? "md:text-right" : "md:text-left"
                        )}>
                        {/* Subtle background icon */}
                        <div className={cn(
                            "absolute -bottom-4 -right-4 opacity-5 transition-transform duration-500 group-hover:scale-150 group-hover:rotate-12",
                            !isEven && "-left-4 right-auto"
                        )}>
                            <Briefcase className="w-32 h-32 text-primary" />
                        </div>

                        <CardHeader className="p-0 space-y-4">
                            <div className={cn(
                                "flex items-center gap-3 mb-2",
                                isEven ? "md:flex-row-reverse" : "md:flex-row"
                            )}>
                                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                                    <Briefcase className="w-6 h-6" />
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-primary font-bold text-xs uppercase tracking-widest">{item.date}</p>
                                    <CardTitle className="text-lg md:text-xl font-headline font-bold leading-tight group-hover:text-primary transition-colors">
                                    {item.title}
                                    </CardTitle>
                                </div>
                            </div>
                            
                            <CardDescription className="text-sm md:text-base font-medium text-foreground/80 italic">
                            {item.company}
                            </CardDescription>
                            
                            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                {item.description}
                            </p>
                        </CardHeader>
                        
                        <CardFooter className={cn(
                            "p-0 mt-6 flex",
                            isEven ? "md:justify-end" : "md:justify-start"
                        )}>
                            <div className="flex items-center text-xs md:text-sm font-bold text-primary uppercase tracking-tighter group-hover:underline gap-1.5">
                            Learn More
                            <ArrowRight className={cn("w-4 h-4 transition-transform", isEven ? "group-hover:translate-x-1" : "group-hover:translate-x-1")} />
                            </div>
                        </CardFooter>
                        </Card>
                    </DialogTrigger>
                    
                    <DialogContent className="sm:max-w-2xl bg-background/95 backdrop-blur-xl border-primary/20 w-[95vw] max-h-[90vh] overflow-y-auto p-6 md:p-12">
                        <DialogHeader>
                            <div className="flex flex-col gap-4 mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-primary/10 rounded-2xl shrink-0"><Briefcase className="w-6 h-6 text-primary" /></div>
                                    <div>
                                        <p className="text-primary font-bold text-sm uppercase tracking-[0.2em]">{item.date}</p>
                                        <DialogTitle className="text-xl md:text-4xl font-headline text-primary leading-tight font-bold mt-1">{item.title}</DialogTitle>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground bg-secondary/30 w-fit px-4 py-1.5 rounded-full border border-border/50">
                                    <span className="font-semibold text-foreground">{item.company}</span>
                                </div>
                            </div>
                        </DialogHeader>
                        <div className="py-6 border-t border-border/50">
                            <p className="text-base md:text-xl text-muted-foreground leading-relaxed whitespace-pre-line">{item.longDescription}</p>
                        </div>
                    </DialogContent>
                    </Dialog>
                </div>

                {/* Empty Space for alignment (Desktop) */}
                <div className="hidden md:block md:w-[45%]"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
