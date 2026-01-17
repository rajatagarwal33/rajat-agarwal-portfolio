import React from "react";
import { Download, Briefcase, Sparkles, Code2, BarChart3, Database } from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiPython,
  SiFlask,
  SiDocker,
  SiGit,
} from "react-icons/si";
import { PERSONAL_INFO } from "../../utils/constants";
import FadeIn from "../animations/FadeIn";
import RadialGradientBackground from "../backgrounds/RadialGradientBackground";

const About = () => {
  // Internship Tech stack icons
  const skills = [
    { name: "React.js", icon: SiReact },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express.js", icon: SiExpress },
    { name: "Python", icon: SiPython },
    { name: "Flask", icon: SiFlask },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Tailwind", icon: SiTailwindcss },
    { name: "Docker", icon: SiDocker },
    { name: "Git", icon: SiGit },
  ];

  const EXPERIENCE_STATS = [
    { value: "Jun–Aug 2023", label: "Duration" },
    { value: "Ericsson", label: "Company" },
    { value: "~30%", label: "Analysis time reduced" },
  ];

  return (
    <section id="about" className="relative py-20 bg-black overflow-hidden">
      <RadialGradientBackground variant="about" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Content */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-8">
              <FadeIn delay={60}>
                <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-primary/30 bg-primary/10 rounded-full w-fit">
                  <Briefcase className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium">
                    Experience
                  </span>
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <h2 className="text-4xl lg:text-5xl font-normal text-white leading-tight">
                  Internship Experience at Ericsson
                </h2>
              </FadeIn>

              <FadeIn delay={160}>
                <p className="text-white/70 text-lg">
                  <span className="text-white font-medium">
                    Summer Intern (Full Stack Development)
                  </span>{" "}
                  · Ericsson, Luleå, Sweden · Jun 2023 – Aug 2023
                </p>
              </FadeIn>

              <FadeIn delay={200}>
                <div className="flex flex-col gap-4">
                  <p className="text-base text-white/70 leading-relaxed">
                    During my internship at Ericsson, I developed a real-time telemetry dashboard used by the AI/ML research team to monitor and analyze network data more efficiently.
                  </p>

                  <p className="text-base text-white/70 leading-relaxed">
                    I worked on the complete stack — frontend UI development, backend data integration, and visualization — improving the workflow and reducing analysis time.
                  </p>

                  <div className="mt-2 space-y-3 text-white/70 text-sm leading-relaxed">
                    <div className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>
                        Built interactive dashboards using{" "}
                        <span className="text-white font-medium">React.js</span> and{" "}
                        <span className="text-white font-medium">JavaScript</span>
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>
                        Integrated{" "}
                        <span className="text-white font-medium">REST APIs</span> and{" "}
                        <span className="text-white font-medium">JSON</span> pipelines for telemetry data
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>
                        Worked with{" "}
                        <span className="text-white font-medium">Python + SQL</span> for data processing and analysis workflows
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>
                        Developed visualizations using{" "}
                        <span className="text-white font-medium">D3.js</span> and{" "}
                        <span className="text-white font-medium">Chart.js</span>
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>
                        Collaborated in Agile/Scrum environment using{" "}
                        <span className="text-white font-medium">Git</span> and{" "}
                        <span className="text-white font-medium">Docker</span>
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Stats */}
            <FadeIn delay={300}>
              <div className="grid grid-cols-3 gap-8">
                {EXPERIENCE_STATS.map((stat, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-linear-to-b from-primary via-primary/50 to-primary/20 rounded-full"></div>
                    <div className="text-2xl md:text-3xl font-normal text-white mb-2 font-mono">
                      {stat.value}
                    </div>
                    <p className="text-sm text-white/60 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Resume Button */}
            <FadeIn delay={400}>
              <button
                onClick={() => window.open(PERSONAL_INFO.resume, "_blank")}
                className="inline-flex items-center gap-3 bg-white hover:bg-white/90 text-black rounded-full px-8 py-4 text-base font-medium transition-all duration-300 w-fit group"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />
                Download Resume
              </button>
            </FadeIn>
          </div>

          {/* Right Column - Info Grid */}
          <FadeIn delay={200}>
            <div className="grid grid-cols-2 gap-4">
              {/* Main Card */}
              <div className="col-span-2 relative group">
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <Code2 className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">
                        Full Stack Development
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed">
                        Delivered end-to-end features: UI components, API integration, data pipelines, and dashboard visualization for telemetry insights.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visualization */}
              <div className="relative group">
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full">
                  <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
                    <BarChart3 className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    Dashboards & Charts
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Built interactive charts and telemetry dashboards using Chart.js and D3.js with real-time data rendering.
                  </p>
                </div>
              </div>

              {/* Data */}
              <div className="relative group">
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full">
                  <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
                    <Database className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    Data Engineering
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Worked with Python and SQL to process telemetry data and provide meaningful insights for analysis and monitoring.
                  </p>
                </div>
              </div>

              {/* Impact Card (Replaces client satisfaction) */}
              <div className="col-span-2 relative group">
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">
                        ~30%
                      </div>
                      <div className="text-xs text-white/60">
                        Faster analysis
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">
                        AI/ML
                      </div>
                      <div className="text-xs text-white/60">
                        Research team users
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">
                        Agile
                      </div>
                      <div className="text-xs text-white/60">
                        Scrum workflow
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Tech Stack & Tools */}
        <FadeIn delay={500}>
          <div className="flex flex-col items-center gap-8">
            <div className="text-center">
              <h3 className="text-2xl font-normal text-white mb-2">
                Tools & Technologies Used
              </h3>
              <p className="text-sm text-white/60">
                Tech stack I worked with during my internship and projects
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-5xl">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105"
                >
                  <skill.icon className="text-3xl text-primary" />
                  <div className="text-sm text-white/80 font-medium text-center">
                    {skill.name}
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/10 rounded-2xl transition-all duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;
