import React from "react";
import { Code2, Sparkles } from "lucide-react";
import * as Icons from "lucide-react";
import { skills } from "../../data/skills";
import FadeIn from "../animations/FadeIn";
import RadialGradientBackground from "../backgrounds/RadialGradientBackground";

// Helper function to get icon component
const getIconComponent = (iconName) => {
  const IconComponent = Icons[iconName];
  return IconComponent || Icons.Code2;
};

// Helper function to convert skill level to progress percentage
const getProgressPercentage = (level) => {
  switch (level.toLowerCase()) {
    case "expert":
      return 95;
    case "advanced":
      return 80;
    case "intermediate":
      return 65;
    case "beginner":
      return 40;
    default:
      return 50;
  }
};

const Skills = () => {
  const skillCategories = {
    Languages: [
      skills.find((s) => s.name === "JavaScript"),
      skills.find((s) => s.name === "TypeScript"),
      skills.find((s) => s.name === "Python"),
    ].filter(Boolean),

    Frontend: [
      skills.find((s) => s.name === "React.js"),
      skills.find((s) => s.name === "HTML5"),
      skills.find((s) => s.name === "CSS3"),
      skills.find((s) => s.name === "Tailwind CSS"),
      skills.find((s) => s.name === "Bootstrap"),
    ].filter(Boolean),

    Backend: [
      skills.find((s) => s.name === "Node.js"),
      skills.find((s) => s.name === "Express.js"),
      skills.find((s) => s.name === "FastAPI"),
      skills.find((s) => s.name === "Flask"),
    ].filter(Boolean),

    "APIs & Auth": [
      skills.find((s) => s.name === "REST APIs"),
      skills.find((s) => s.name === "WebSockets"),
      skills.find((s) => s.name === "JWT Authentication"),
    ].filter(Boolean),

    Databases: [
      skills.find((s) => s.name === "PostgreSQL"),
      skills.find((s) => s.name === "MySQL"),
      skills.find((s) => s.name === "MongoDB"),
    ].filter(Boolean),

    "Cloud/DevOps": [
      skills.find((s) => s.name === "AWS (EC2, S3, Lambda)"),
      skills.find((s) => s.name === "Docker"),
      skills.find((s) => s.name === "Kubernetes"),
    ].filter(Boolean),

    Tools: [
      skills.find((s) => s.name === "Git"),
      skills.find((s) => s.name === "GitHub"),
      skills.find((s) => s.name === "Linux"),
      skills.find((s) => s.name === "Postman"),
      skills.find((s) => s.name === "GitHub Actions (CI/CD)"),
    ].filter(Boolean),
  };

  return (
    <section id="skills" className="relative py-20 bg-black overflow-hidden">
      <RadialGradientBackground variant="skills" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn delay={50}>
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-primary/30 bg-primary/10 rounded-full mb-8">
              <Code2 className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">
                Technical Skills
              </span>
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-6 leading-tight">
              Skills & Technologies
            </h2>
          </FadeIn>

          <FadeIn delay={200}>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              My technical skills across frontend, backend, databases, cloud and
              development tools.
            </p>
          </FadeIn>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {Object.entries(skillCategories).map(
            ([category, categorySkills], categoryIndex) => (
              <FadeIn key={category} delay={200 + categoryIndex * 100}>
                <div className="relative group h-full">
                  <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>

                  <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 h-full hover:border-primary/30 transition-all duration-300">
                    <h3 className="text-2xl font-normal text-white mb-8">
                      {category}
                    </h3>

                    <div className="space-y-6">
                      {categorySkills.map((skill, skillIndex) => {
                        const IconComponent = getIconComponent(skill.icon);
                        const progressPercent = getProgressPercentage(
                          skill.level
                        );

                        return (
                          <div
                            key={skill.id || skillIndex}
                            className="space-y-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-primary/10 rounded-xl">
                                <IconComponent className="w-5 h-5 text-primary" />
                              </div>

                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h4 className="text-white font-medium">
                                    {skill.name}
                                  </h4>
                                  <span className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                                    {skill.level}
                                  </span>
                                </div>
                                <p className="text-sm text-white/60">
                                  {skill.experience}
                                </p>
                              </div>
                            </div>

                            <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className="absolute inset-y-0 left-0 bg-linear-to-r from-primary to-primary/70 rounded-full transition-all duration-1000"
                                style={{ width: `${progressPercent}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </FadeIn>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
