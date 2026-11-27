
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
              <div className="relative aspect-video overflow-hidden border-b border-border/10">
                <Image
                  src={projectImage.imageUrl}
                  alt={project.title}
                  fill
                  data-ai-hint={projectImage.imageHint}
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            )}
            <CardHeader className="p-4 md:p-5 flex-grow space-y-2">
              <Badge variant="secondary" className="w-fit text-[9px] font-bold uppercase tracking-[0.15em] py-0.5">
                {project.category}
              </Badge>
              <CardTitle className="font-headline text-xs md:text-sm leading-tight font-bold group-hover:text-primary transition-colors line-clamp-3">
                {project.title}
              </CardTitle>
            </CardHeader>
            <CardFooter className="mt-auto p-4 md:p-5 pt-0">
                <div className="flex items-center text-[10px] text-primary group-hover:underline font-bold uppercase tracking-widest">
                    Case Study
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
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
