"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import BlurFade from "@/components/ui/blur-fade";

export function Connect() {
  return (
    <section id="connect" className="py-20 sm:py-32">
      <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
        <div className="space-y-6 sm:space-y-8">
          <BlurFade inView>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
              Let's Connect
            </h2>
          </BlurFade>

          <div className="space-y-6">
            <BlurFade delay={0.1} inView>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                Always interested in new opportunities, collaborations, and
                conversations about technology and design.
              </p>
            </BlurFade>

            <BlurFade delay={0.2} inView>
              <div className="space-y-4">
                <Link
                  href="mailto:bokkamanasa28@gmail.com"
                  className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                >
                  <span className="text-base sm:text-lg">
                    bokkamanasa28@gmail.com
                  </span>
                  <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </Link>
              </div>
            </BlurFade>
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8">
          <BlurFade delay={0.3} inView>
            <div className="text-sm text-muted-foreground font-mono">
              ELSEWHERE
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                name: "GitHub",
                handle: "@bmanasa28",
                url: "https://github.com/bmanasa28",
              },
              {
                name: "LinkedIn",
                handle: "Manasa Lakshmi",
                url: "https://linkedin.com/in/bmanasa28",
              },
            ].map((social, index) => (
              <BlurFade key={social.name} delay={0.4 + index * 0.1} inView>
                <Link
                  href={social.url}
                  className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm block"
                >
                  <div className="space-y-2">
                    <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300 flex justify-between items-center">
                      {social.name}
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {social.handle}
                    </div>
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
