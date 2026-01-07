"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ExpandableCardProps {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description: string;
  tags: string[];
  details?: React.ReactNode;
}

export function ExpandableCard({
  title,
  subtitle,
  date,
  description,
  tags,
  details,
}: ExpandableCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="group cursor-pointer p-6 sm:p-8 border border-border/50 bg-card rounded-xl hover:border-border hover:shadow-lg transition-all duration-300 h-full flex flex-col items-start text-left">
          <div className="flex justify-between items-start w-full mb-4">
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-medium group-hover:text-primary transition-colors duration-200">
                {title}
              </h3>
              {subtitle && (
                <div className="text-sm text-muted-foreground">{subtitle}</div>
              )}
            </div>
            {date && (
              <span className="text-xs text-muted-foreground font-mono bg-secondary/50 px-2 py-1 rounded shrink-0 ml-2">
                {date}
              </span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed text-sm line-clamp-3 mb-6">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs text-muted-foreground bg-secondary rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </DialogTrigger>

      <DialogContent className="w-[90vw] max-w-6xl h-[90vh] sm:rounded-3xl p-0 gap-0 border-border/50 bg-card/95 backdrop-blur-xl flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 sm:p-12">
          <div className="space-y-10 max-w-4xl mx-auto">
            <div className="space-y-6">
              <DialogTitle className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tighter">
                {title}
              </DialogTitle>
              {subtitle && (
                <div className="text-2xl sm:text-3xl text-muted-foreground font-light">
                  {subtitle}
                </div>
              )}
              <div className="flex items-center gap-4">
                {date && (
                  <span className="text-md font-mono text-muted-foreground/80 bg-secondary/30 px-3 py-1 rounded-md">
                    {date}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 text-sm border border-border rounded-full text-muted-foreground/80 hover:text-foreground transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            <DialogDescription className="text-muted-foreground leading-relaxed text-lg sm:text-xl border-t border-border/50 pt-10">
              {details || description}
            </DialogDescription>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
