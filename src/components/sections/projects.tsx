"use client";

import BlurFade from "@/components/ui/blur-fade";
import { ExpandableCard } from "@/components/ui/expandable-card";

const PROJECTS = [
  {
    id: "solar-inverter",
    title: "Solar Z-Source Multilevel Inverter",
    excerpt:
      "Simulated multi-level Z-source inverter topology to integrate solar PV systems, achieving single-stage voltage boost via impedance network.",
    details: (
      <div className="space-y-4">
        <p>
          Designed and simulated a novel 5-level Z-source inverter topology
          using MATLAB/Simulink. This project aimed to address the limitations
          of traditional voltage source inverters by enabling single-stage
          buck-boost capabilities.
        </p>
        <p>
          <strong>Key Features:</strong>
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Implemented Maximum Power Point Tracking (MPPT) for optimal solar
            energy harvesting.
          </li>
          <li>
            Reduced Total Harmonic Distortion (THD) to under 5% compliant with
            IEEE standards.
          </li>
          <li>
            Eliminated the need for a separate DC-DC boost converter, improving
            overall system efficiency.
          </li>
        </ul>
      </div>
    ),
    tech: ["MATLAB", "Simulink", "Power Electronics", "Renewable Energy"],
  },
  {
    id: "eco-sense",
    title: "Eco-Sense: IoT Predictive Maintenance",
    excerpt:
      "Developed a real-time IIoT dashboard monitoring simulated industrial transformer health with anomaly detection.",
    details: (
      <div className="space-y-4">
        <p>
          Built an end-to-end IoT solution to monitor vital parameters of
          industrial transformers such as temperature, vibration, and oil levels
          in real-time.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Interfaced ESP32 microcontrollers with various sensors for data
            acquisition.
          </li>
          <li>
            Developed a Python-based backend to process data streams and detect
            anomalies using statistical thresholds.
          </li>
          <li>
            Created a React dashboard for visualization and alerting maintenance
            teams of potential failures.
          </li>
        </ul>
      </div>
    ),
    tech: ["Python", "IoT", "ESP32", "React", "MQTT"],
  },
  {
    id: "supply-chain",
    title: "Supply Chain Performance Analytics",
    excerpt:
      "Analyzed 15,000+ transaction records to identify operational bottlenecks and potential 23% cost reduction.",
    details: (
      <div className="space-y-4">
        <p>
          Conducted a comprehensive data analysis project on a large supply
          chain dataset to identify inefficiencies and propose cost-saving
          strategies.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Cleaned and preprocessed raw transaction data using Pandas and
            NumPy.
          </li>
          <li>
            Visualized shipping delays and inventory turnover rates using
            Matplotlib and Seaborn.
          </li>
          <li>
            Identified key bottlenecks in the logistics network, proposing route
            optimizations that could reduce costs by 23%.
          </li>
        </ul>
      </div>
    ),
    tech: ["Python", "Pandas", "Data Analytics", "Visualization"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="min-h-screen py-20 sm:py-32">
      <div className="space-y-12 sm:space-y-16">
        <BlurFade inView>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
            Projects
          </h2>
        </BlurFade>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <BlurFade key={project.id} delay={index * 0.1} inView>
              <ExpandableCard
                id={project.id}
                title={project.title}
                description={project.excerpt}
                details={project.details}
                tags={project.tech}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
