"use client";

import BlurFade from "@/components/ui/blur-fade";

const SKILLS = [
  {
    category: "Core Electrical",
    items: [
      "Power Systems",
      "Control Systems",
      "Circuit Analysis",
      "Transformers",
      "Electrical Machines",
    ],
  },
  {
    category: "Electronics & Embedded",
    items: [
      "Embedded C",
      "Microcontrollers (8051, ARM)",
      "IoT",
      "Arduino",
      "ESP32",
      "PCB Design",
    ],
  },
  {
    category: "Programming & Data",
    items: [
      "Python",
      "C++",
      "MATLAB",
      "SQL",
      "Pandas",
      "NumPy",
      "Data Visualization",
    ],
  },
  {
    category: "Software & Tools",
    items: ["Simulink", "Multisim", "AutoCAD", "Git", "VS Code", "LtSpice"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-32">
      <div className="space-y-12 sm:space-y-16">
        <BlurFade inView>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
            Technical Skills
          </h2>
        </BlurFade>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((skillGroup, index) => (
            <BlurFade key={skillGroup.category} delay={index * 0.1} inView>
              <div className="space-y-4 p-6 border border-border/50 rounded-xl bg-card hover:border-border transition-colors duration-300 h-full">
                <h3 className="text-lg font-medium text-foreground">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
