
import React from 'react';
import type { Article } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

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


type ArticleCardProps = {
  article: Article;
};

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.id}`} className="block h-full">
      <Card className="h-full w-full flex flex-col bg-card/30 backdrop-blur-md border border-white/10 p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 group">
        <CardHeader className="p-0">
          {article.category && <Badge variant="secondary" className="mb-4 w-fit">{article.category}</Badge>}
          <CardTitle className="font-headline text-xl text-primary leading-tight">
            {renderWithLinks(article.headline)}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 flex-grow pt-6 space-y-6">
          <p className="text-base text-foreground/90 italic leading-relaxed">
            "{renderWithLinks(article.hook)}"
          </p>
          
          {/* Strategic Insight with high-fidelity text fading effect */}
          <div className="flex">
            <div className="w-0.5 bg-primary/30 mr-4 self-stretch shrink-0" />
            <div 
              className="flex-grow"
              style={{
                maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
              }}
            >
              <p className="text-base text-foreground font-medium line-clamp-4 overflow-hidden leading-relaxed">
                  {renderWithLinks(article.keyInsight)}
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-0 pt-6 mt-auto">
          <div className="flex items-center text-sm font-bold text-primary uppercase tracking-widest group-hover:underline">
            Read full insight
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
