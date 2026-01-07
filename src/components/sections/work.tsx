"use client";

import BlurFade from "@/components/ui/blur-fade";
import { ExpandableCard } from "@/components/ui/expandable-card";

const WORK_EXPERIENCE = [
  {
    id: "power-tech",
    role: "Intern",
    company: "Power Tech Transformers & Controls",
    year: "2024",
    description:
      "Optimized manufacturing workflows for Power and Distribution Transformers. Conducted quality control inspections and modelled transformer design principles.",
    details: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Streamlined assembly line processes, reducing production time by 15%.
        </li>
        <li>
          Performed rigorous quality testing on over 50 transformers to ensure
          compliance with IS standards.
        </li>
        <li>
          Collaborated with senior engineers to analyze core loss data and
          improve transformer efficiency models.
        </li>
      </ul>
    ),
    tech: ["Quality Control", "Manufacturing", "Power Systems", "AutoCAD"],
  },
  {
    id: "hal",
    role: "Intern",
    company: "Hindustan Aeronautics Limited (HAL)",
    year: "2023",
    description:
      "Analysed Precision Approach Radar systems to understand signal processing for safe aircraft recovery. Evaluated transmitter and receiver chains.",
    details: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Studied the block diagram and working principles of PAR-2080C radar
          systems.
        </li>
        <li>
          Analyzed signal-to-noise ratio improvements in the receiver chain.
        </li>
        <li>
          Documented signal flow and processing steps for internal training
          references.
        </li>
      </ul>
    ),
    tech: ["Signal Processing", "Radar Systems", "RF Engineering"],
  },
];

export function Work() {
  return (
    <section id="work" className="min-h-screen py-20 sm:py-32">
      <div className="space-y-12 sm:space-y-16">
        <BlurFade inView>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
              Selected Work
            </h2>
            <div className="text-sm text-muted-foreground font-mono">
              2023 — 2024
            </div>
          </div>
        </BlurFade>

        <div className="grid gap-6">
          {WORK_EXPERIENCE.map((job, index) => (
            <BlurFade key={job.id} delay={index * 0.1} inView>
              <ExpandableCard
                id={job.id}
                title={job.role}
                subtitle={job.company}
                date={job.year}
                description={job.description}
                tags={job.tech}
                details={job.details}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
