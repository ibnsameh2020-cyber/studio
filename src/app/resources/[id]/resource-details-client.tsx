"use client";

import type { Resource } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Download, ArrowRight, FileText } from 'lucide-react';
import { Timestamp, increment, doc, updateDoc } from 'firebase/firestore';
import Image from 'next/image';
import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useCollection, useUser, useDoc } from '@/firebase';
import ResourceCard from '@/components/resource-card';
import { Button } from '@/components/ui/button';
import { useFirestore } from '@/firebase/provider';
import Link from 'next/link';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

const formatDate = (date: any) => {
  if (!date) return '';
  const d = date instanceof Timestamp ? date.toDate() : new Date(date);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

export default function ResourceDetailsClient({ resource: initialResource }: { resource: Resource }) {
  const firestore = useFirestore();
  const { user } = useUser();
  
  // Use live listener for real-time download counts
  const resourceRef = useMemo(() => firestore ? doc(firestore, 'resources', initialResource.id) : null, [firestore, initialResource.id]);
  const { data: liveResource } = useDoc<Resource>(resourceRef);
  
  const resource = liveResource || initialResource;
  const isRTL = resource.language === 'rtl';
  const { data: allResources } = useCollection<Resource>('resources');

  const relatedResources = useMemo(() => {
    if (!allResources) return [];
    return allResources
      .filter(r => r.id !== resource.id)
      .slice(0, 3);
  }, [allResources, resource.id]);

  const handleDownload = () => {
    if (!firestore || !resource.id) return;
    
    // Increment download count in Firestore (non-blocking)
    const ref = doc(firestore, 'resources', resource.id);
    updateDoc(ref, {
        downloadCount: increment(1)
    }).catch(async (serverError) => {
      const permissionError = new FirestorePermissionError({
        path: ref.path,
        operation: 'update',
        requestResourceData: { downloadCount: (resource.downloadCount || 0) + 1 },
      } satisfies SecurityRuleContext);
      errorEmitter.emit('permission-error', permissionError);
    });

    // Explicit download logic
    if (resource.downloadUrl) {
        let finalUrl = resource.downloadUrl;
        
        // Force download for Cloudinary URLs
        if (finalUrl.includes('res.cloudinary.com')) {
          finalUrl = finalUrl.replace('/upload/', '/upload/fl_attachment/');
        }

        const link = document.createElement('a');
        link.href = finalUrl;
        link.target = '_blank';
        link.setAttribute('download', resource.title.replace(/[^a-z0-9]/gi, '_').toLowerCase());
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        // Fallback: Print to PDF logic if no URL provided
        window.print();
    }
  };

  return (
    <div className="relative overflow-hidden bg-background print:bg-white">
        {/* Background Blobs - Explicitly hidden on print */}
        <div aria-hidden="true" className="absolute inset-0 z-0 no-print">
            <div className="absolute top-0 left-1/4 h-[30rem] w-[30rem] bg-primary/20 rounded-full blur-3xl animate-blob-2"></div>
            <div className="absolute top-1/2 left-1/2 h-[20rem] w-[20rem] bg-accent/20 rounded-full blur-3xl animate-blob-1"></div>
            <div className="absolute -bottom-1/4 right-1/4 h-[25rem] w-[25rem] bg-primary/10 rounded-full blur-3xl animate-blob-3"></div>
            <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] bg-accent/10 rounded-full blur-3xl animate-blob-4"></div>
            <div className="absolute top-1/4 right-1/3 h-[22rem] w-[22rem] bg-primary/15 rounded-full blur-3xl animate-blob-5"></div>
            <div className="absolute bottom-1/3 left-1/4 h-[28rem] w-[28rem] bg-accent/15 rounded-full blur-3xl animate-blob-6"></div>
        </div>
        
        <div 
        className={cn(
            "container mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 relative print:pt-4 print:py-0",
            isRTL && "font-arabic"
        )}
        dir={resource.language || 'ltr'}
        >
            <div className="max-w-4xl mx-auto">
                <Link href="/resources" className="inline-flex items-center gap-2 text-primary hover:underline mb-8 no-print">
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    Back to Resources
                </Link>

                {resource.imageUrl && (
                <div className="relative aspect-video rounded-lg overflow-hidden mb-8 shadow-lg border border-border/20 print:shadow-none print:border-0">
                    <Image 
                    src={resource.imageUrl}
                    alt={resource.title}
                    fill
                    className="object-cover"
                    priority
                    />
                </div>
                )}

                <div className="mb-12 text-center print:mb-8 print:text-left">
                    <div className="flex flex-wrap justify-center gap-2 mb-4 no-print">
                        {Array.isArray(resource.tags) && resource.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                    </div>
                    
                    {/* Brand Signature for Print */}
                    <div className="hidden print:block mb-4">
                        <p className="text-primary font-bold text-sm tracking-[0.3em] uppercase">Sameh Insights</p>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-headline font-bold mb-4 print:text-black print:text-4xl">{resource.title}</h1>
                    <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground mb-10 print:justify-start print:mb-6 print:text-black">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4 print:hidden" />
                            <span>Eng. Sameh Moussa</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 print:hidden" />
                            <span>{formatDate(resource.date)}</span>
                        </div>
                    </div>

                    <div className="flex flex-row flex-wrap items-center justify-center gap-8 no-print">
                        <div className="relative group">
                          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                          <Button onClick={handleDownload} size="lg" className="relative group px-12 h-14 text-lg">
                              <Download className="w-5 h-5 mr-3 transition-transform group-hover:-translate-y-1" />
                              {resource.downloadUrl ? 'Download Resource' : 'Save as PDF'}
                          </Button>
                        </div>
                        
                        <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest">
                            <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary border border-primary/20 shadow-sm">
                                <Download className="w-4 h-4" />
                                <span>{resource.downloadCount || 0} Successful Downloads</span>
                            </div>
                            {resource.downloadUrl && (
                                <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent border border-accent/20">
                                    <FileText className="w-4 h-4" />
                                    <span>Professional Asset Available</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <article 
                    className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground/90 mb-24 border-t border-border/10 pt-12 print:border-t-0 print:pt-4 print:text-black print:mb-12"
                    dangerouslySetInnerHTML={{ __html: resource.content as string }} 
                />

                {relatedResources.length > 0 && (
                    <div className="mt-24 pt-16 border-t border-border/20 no-print">
                        <h2 className="text-2xl md:text-4xl font-headline font-bold mb-8">More Strategic Resources</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedResources.map((rel) => (
                                <ResourceCard key={rel.id} resource={rel} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
}