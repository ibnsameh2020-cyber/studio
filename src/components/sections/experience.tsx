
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
    <div className="w-full px-4 sm:px-6 lg:px-8">
      {/* Centered Grid for 7 items: 4 on top, 3 centered below on desktop */}
      <div className="flex flex-wrap justify-center gap-3 md:gap-6 max-w-7xl mx-auto">
        {experience.map((item, index) => (
          <div 
            key={item.id} 
            data-reveal 
            className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.25rem)] min-w-[240px] max-w-[340px]"
          >
            <Dialog>
              <DialogTrigger asChild>
                <Card className="h-full bg-card/30 backdrop-blur-md border border-border/20 p-4 md:p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-primary/50 hover:shadow-2xl cursor-pointer group hover:-translate-y-1">
                  <div className="mb-4 h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  
                  <div className="space-y-1 mb-4">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{item.date}</span>
                    <CardTitle className="text-sm md:text-lg font-headline font-bold leading-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs font-medium text-foreground/70 italic">
                      {item.company}
                    </CardDescription>
                  </div>

                  <p className="text-[11px] md:text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-4 flex-grow">
                    {item.description}
                  </p>

                  <div className="flex items-center text-[10px] font-bold text-primary uppercase tracking-tighter group-hover:underline gap-1.5 transition-all">
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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
