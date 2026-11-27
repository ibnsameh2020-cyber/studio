
import type { Project } from '@/lib/types';
import { Card, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog';
import ProjectDetailsDialog from './project-details-dialog';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const projectImage = PlaceHolderImages.find(img => img.id === project.imagePlaceholderId);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className={cn(
          "h-full w-full flex flex-col group overflow-hidden cursor-pointer",
          "bg-card/40 backdrop-blur-lg border border-border/20 transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1"
        )}>
            {projectImage && (
              <div className="relative aspect-video overflow-hidden border-b border-border/10 h-20 md:h-auto">
                <Image
                  src={projectImage.imageUrl}
                  alt={project.title}
                  fill
                  data-ai-hint={projectImage.imageHint}
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            )}
            <CardHeader className="p-2 md:p-5 flex-grow space-y-1 md:space-y-2">
              <Badge variant="secondary" className="w-fit text-[6px] md:text-[9px] font-bold uppercase tracking-[0.15em] py-0 px-1 md:py-0.5 md:px-2">
                {project.category}
              </Badge>
              <CardTitle className="font-headline text-[9px] md:text-sm leading-tight font-bold group-hover:text-primary transition-colors line-clamp-2 md:line-clamp-3">
                {project.title}
              </CardTitle>
            </CardHeader>
            <CardFooter className="mt-auto p-2 md:p-5 pt-0">
                <div className="flex items-center text-[7px] md:text-[10px] text-primary group-hover:underline font-bold uppercase tracking-widest">
                    Case Study
                    <ArrowRight className="w-2 h-2 md:w-3.5 md:h-3.5 ml-1 md:ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
            </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="p-0 border-none sm:max-w-4xl bg-background/95 backdrop-blur-xl">
        <ProjectDetailsDialog project={project} />
      </DialogContent>
    </Dialog>
  );
}
