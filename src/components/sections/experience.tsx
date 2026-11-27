"use client";

import { experience } from '@/data/experience';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight, Briefcase } from 'lucide-react';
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
    <div className="w-full px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto relative pt-4 md:pt-8">
        <div className="absolute top-[30px] md:top-[40px] left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden lg:block rounded-full"></div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 items-stretch relative z-10">
          {experience.map((item, index) => {
            // Check if we are on the second row for desktop (last 3 items of 7)
            const isSecondRow = index >= 4;
            
            return (
              <div 
                key={item.id} 
                data-reveal 
                className={cn(
                    "relative flex flex-col pt-2 md:pt-12",
                    isSecondRow && "lg:translate-x-1/2" // Shift row to look centered/even on desktop
                )}
              >
                <div className="hidden lg:flex absolute top-0 left-1/2 -translate-x-1/2 z-20 flex-col items-center">
                  <div className="h-5 w-5 rounded-full bg-primary border-4 border-background shadow-[0_0_15px_rgba(255,191,0,0.6)] animate-pulse"></div>
                  <div className="h-12 w-0.5 bg-gradient-to-b from-primary to-transparent mt-2"></div>
                </div>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className={cn(
                      "h-full bg-card/40 backdrop-blur-md border border-border/20 shadow-xl p-4 md:p-6 flex flex-col items-center text-center",
                      "transition-all duration-300 hover:border-primary/50 hover:shadow-2xl cursor-pointer group min-h-[160px] md:min-h-[280px]"
                    )}>
                      <CardHeader className="p-0 flex-grow w-full">
                        <div className="flex justify-center mb-2 md:mb-6">
                          <div className="h-10 w-10 md:h-14 md:w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                            <Briefcase className="w-5 h-5 md:w-7 md:h-7" />
                          </div>
                        </div>
                        <CardTitle className="text-[11px] md:text-lg font-headline leading-tight group-hover:text-primary transition-colors mb-1 md:mb-3">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="text-[9px] md:text-sm font-medium text-foreground/80 italic mb-1 md:mb-3 px-2">
                          {item.company}
                        </CardDescription>
                        <p className="text-[9px] md:text-[11px] font-bold text-primary uppercase tracking-widest mt-auto">{item.date}</p>
                      </CardHeader>
                      <CardFooter className="p-0 mt-3 md:mt-8 flex justify-center">
                        <div className="flex items-center text-[9px] md:text-[11px] font-bold text-primary uppercase tracking-tighter group-hover:underline">
                          View Impact
                          <ArrowRight className="w-2.5 h-2.5 md:w-4 md:h-4 ml-1" />
                        </div>
                      </CardFooter>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-2xl bg-background/95 backdrop-blur-xl border-primary/20 w-[95vw] max-h-[90vh] overflow-y-auto p-4 md:p-8">
                    <DialogHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-primary/10 rounded-xl shrink-0"><Briefcase className="w-5 h-5 text-primary" /></div>
                        <div>
                          <DialogTitle className="text-lg md:text-3xl font-headline text-primary leading-tight">{item.title}</DialogTitle>
                          <p className="text-xs md:text-lg text-muted-foreground">{item.company} | {item.date}</p>
                        </div>
                      </div>
                    </DialogHeader>
                    <div className="py-4 border-t border-border/50">
                      <p className="text-sm md:text-xl text-muted-foreground leading-relaxed">{item.longDescription}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
