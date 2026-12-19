
import type { Resource } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowRight, Calendar, Download } from 'lucide-react';
import Link from 'next/link';
import { Timestamp } from 'firebase/firestore';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

const formatDate = (date: any) => {
    if (!date) return '';
    const d = date instanceof Timestamp ? date.toDate() : new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export default function ResourceCard({ resource }: { resource: Resource }) {
  const isRTL = resource.language === 'rtl';

  return (
    <Link href={`/resources/${resource.id}`} className="group">
        <Card className={cn(
          "h-full w-full flex flex-col overflow-hidden transition-all duration-300 bg-card/40 backdrop-blur-md border border-white/10 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2",
          isRTL && "font-arabic text-right"
        )} dir={resource.language || 'ltr'}>
            {resource.imageUrl && (
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={resource.imageUrl}
                  alt={resource.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-primary flex items-center gap-2 border border-primary/20 shadow-xl">
                    <Download className="w-3 h-3" />
                    <span>{resource.downloadCount || 0} DLs</span>
                </div>
              </div>
            )}
            <div className="flex flex-col flex-grow p-8">
              <CardHeader className="p-0">
                <div className="flex justify-between items-center mb-4">
                    {resource.tags?.[0] && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 font-bold uppercase text-[9px] tracking-widest">{resource.tags[0]}</Badge>
                    )}
                </div>
                <CardTitle className="font-headline text-2xl text-[#FAF6EE] group-hover:text-primary transition-colors leading-tight">
                  {resource.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-grow pt-4">
                <p className="text-base text-muted-foreground line-clamp-3 leading-relaxed">{resource.description}</p>
              </CardContent>
              <CardFooter className="p-0 mt-8 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground/60">
                  <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(resource.date)}</span>
                  </div>
                  <div className="flex items-center text-primary group-hover:underline">
                      {isRTL ? 'تحميل المصدر' : 'Access Resource'}
                      <ArrowRight className={cn("w-4 h-4 ml-1 transition-transform group-hover:translate-x-1", isRTL && "rotate-180 mr-1 ml-0")} />
                  </div>
              </CardFooter>
            </div>
        </Card>
    </Link>
  );
}
