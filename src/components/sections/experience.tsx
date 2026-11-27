
'use client';

import { experience } from '@/data/experience';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, ArrowRight } from 'lucide-react';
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
    <div className="w-full px-2 md:px-4">
      {/* Balanced Flex Grid: 2 columns on mobile, 4+3 on desktop */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 max-w-6xl mx-auto">
        {experience.map((item) => (
          <div 
            key={item.id} 
            data-reveal 
            className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1rem)] max-w-[280px]"
          >
            <Dialog>
              <DialogTrigger asChild>
                <Card className="h-full bg-card/30 backdrop-blur-md border border-border/20 p-2 md:p-4 flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-2xl cursor-pointer group hover:-translate-y-1">
                  <div className="flex items-start gap-2 md:gap-3 mb-1 md:mb-2">
                    <div className="h-6 w-6 md:h-8 md:w-8 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Briefcase className="w-3 h-3 md:w-4 md:h-4" />
                    </div>
                    <div className="space-y-0.5 overflow-hidden">
                      <span className="text-[6px] md:text-[8px] font-bold text-primary uppercase tracking-widest">{item.date}</span>
                      <CardTitle className="text-[9px] md:text-xs font-headline font-bold leading-tight group-hover:text-primary transition-colors line-clamp-1">
                        {item.title}
                      </CardTitle>
                      <CardDescription className="text-[8px] md:text-[10px] font-medium text-foreground/70 italic line-clamp-1">
                        {item.company}
                      </CardDescription>
                    </div>
                  </div>

                  <p className="hidden md:block text-[10px] text-muted-foreground leading-snug line-clamp-2 mb-2 flex-grow">
                    {item.description}
                  </p>

                  <div className="flex items-center text-[7px] md:text-[8px] font-bold text-primary uppercase tracking-widest group-hover:underline gap-1 mt-auto">
                    Details
                    <ArrowRight className="w-2 h-2 md:w-2.5 md:h-2.5 transition-transform group-hover:translate-x-1" />
                  </div>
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
        ))}
      </div>
    </div>
  );
}
