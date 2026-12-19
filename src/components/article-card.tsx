
import React from 'react';
import type { Article } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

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
      <span key={url + match.index} className="text-primary font-bold">{linkText}</span>
    );
    lastIndex = match.index + fullMatch.length;
  }
  if (lastIndex < text.length) parts.push(text.substring(lastIndex));
  return parts.length === 0 ? text : <>{parts.map((part, i) => <React.Fragment key={i}>{part}</React.Fragment>)}</>;
};

export default function ArticleCard({ article }: { article: Article }) {
  const isRTL = article.language === 'rtl';

  return (
    <Link href={`/articles/${article.id}`} className="block h-full group">
      <Card 
        className={cn(
          "h-full w-full flex flex-col bg-card/40 backdrop-blur-md border border-white/10 p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-1",
          isRTL && "font-arabic text-right"
        )}
        dir={article.language || 'ltr'}
      >
        <CardHeader className="p-0">
          {article.category && (
            <Badge variant="secondary" className="mb-6 w-fit bg-primary/20 text-primary border-primary/30 uppercase tracking-widest text-[10px] font-bold">
              {article.category}
            </Badge>
          )}
          <CardTitle className="font-headline text-2xl text-[#E8C15A] leading-tight group-hover:text-primary transition-colors">
            {renderWithLinks(article.headline)}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 flex-grow pt-6 space-y-6">
          <p className="text-lg text-foreground/90 italic leading-relaxed border-l-2 border-primary/30 pl-4 py-1">
            "{renderWithLinks(article.hook)}"
          </p>
          
          <div className="flex-grow">
            <p className="text-base text-muted-foreground font-medium line-clamp-4 leading-relaxed">
                {renderWithLinks(article.keyInsight)}
            </p>
          </div>
        </CardContent>
        <CardFooter className="p-0 pt-8 mt-auto">
          <div className="flex items-center text-sm font-bold text-primary uppercase tracking-widest group-hover:underline">
            {isRTL ? 'قراءة التحليل بالكامل' : 'Read full insight'}
            <ArrowRight className={cn("w-4 h-4 ml-2 transition-transform group-hover:translate-x-1", isRTL && "rotate-180 mr-2 ml-0")} />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
