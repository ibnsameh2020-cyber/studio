
"use client";

import type { Article } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Quote } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';
import React from 'react';
import { cn } from '@/lib/utils';

const formatDate = (date: any) => {
  if (!date) return '';
  const d = date instanceof Timestamp ? date.toDate() : new Date(date);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

const renderWithLinks = (text: string) => {
  if (!text) return text;
  const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  const parts: (string | JSX.Element)[] = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const [fullMatch, linkText, url] = match;
    parts.push(
      <a
        key={url + match.index}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
        onClick={(e) => e.stopPropagation()}
      >
        {linkText}
      </a>
    );
    lastIndex = match.index + fullMatch.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  
  if (parts.length === 0) {
    return text;
  }

  return <>{parts.map((part, i) => <React.Fragment key={i}>{part}</React.Fragment>)}</>;
};

export default function ArticleDetailsClient({ article }: { article: Article }) {
  const isRTL = article.language === 'rtl';

  return (
    <div className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 z-0">
            <div className="absolute top-0 left-1/4 h-[30rem] w-[30rem] bg-primary/20 rounded-full blur-3xl animate-blob-2"></div>
            <div className="absolute top-1/2 left-1/2 h-[20rem] w-[20rem] bg-accent/20 rounded-full blur-3xl animate-blob-1"></div>
            <div className="absolute -bottom-1/4 right-1/4 h-[25rem] w-[25rem] bg-primary/10 rounded-full blur-3xl animate-blob-3"></div>
            <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] bg-accent/10 rounded-full blur-3xl animate-blob-4"></div>
            <div className="absolute top-1/4 right-1/3 h-[22rem] w-[22rem] bg-primary/15 rounded-full blur-3xl animate-blob-5"></div>
            <div className="absolute bottom-1/3 left-1/4 h-[28rem] w-[28rem] bg-accent/15 rounded-full blur-3xl animate-blob-6"></div>
        </div>
        <div 
        className={cn(
            "container mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-40 relative",
            isRTL && "font-arabic"
        )}
        dir={article.language || 'ltr'}
        >
            <div className="max-w-4xl mx-auto">
                <div className="mb-12 text-center">
                    <Badge variant="secondary" className="mb-6">{article.category}</Badge>
                    <h1 className="text-3xl md:text-6xl font-headline font-bold mb-6 text-primary leading-tight">
                        {renderWithLinks(article.headline)}
                    </h1>
                    <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>Eng. Sameh Moussa</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(article.date)}</span>
                        </div>
                    </div>
                </div>

                <div className="relative mb-16 p-8 md:p-12 bg-card/40 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-2xl">
                    <Quote className="absolute top-6 left-6 w-12 h-12 text-primary/10" />
                    <p className="text-xl md:text-3xl text-foreground/90 italic leading-relaxed text-center relative z-10">
                        "{renderWithLinks(article.hook)}"
                    </p>
                </div>

                <div className="space-y-12 mb-16">
                    <div className="bg-primary/10 border-l-4 border-primary p-6 md:p-8 rounded-r-xl">
                        <h2 className="text-lg font-bold uppercase tracking-widest text-primary mb-4">The Strategic Insight</h2>
                        <p className="text-lg md:text-2xl font-medium leading-relaxed">
                            {renderWithLinks(article.keyInsight)}
                        </p>
                    </div>

                    {article.content && (
                        <article 
                            className="prose prose-lg dark:prose-invert max-w-none text-foreground/90 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: article.content }} 
                        />
                    )}
                </div>
            </div>
        </div>
    </div>
  );
}
