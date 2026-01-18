import React from "react";
import { education } from "../../data/education";
import { GraduationCap, MapPin, Calendar, CheckCircle } from "lucide-react";
import FadeIn from "../animations/FadeIn";

const Education = () => {
  return (
    <section id="education" className="relative py-20 bg-black overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 opacity-20 rounded-full blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium tracking-wider uppercase">
                Education
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4 max-w-2xl mx-auto">
              My academic background
            </h2>

            <p className="text-lg text-white/60 max-w-xl mx-auto">
              A timeline of my formal education, coursework and learning journey.
            </p>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative pl-8 sm:pl-12">
            {/* vertical line */}
            <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-px bg-white/15" />

            <div className="space-y-8">
              {education.map((item, index) => (
                <FadeIn key={item.id} delay={100 + index * 150}>
                  <div className="relative">
                    {/* dot */}
                    <div className="absolute left-1.5 sm:left-2 top-7 w-4 h-4 rounded-full bg-primary border-4 border-black shadow-[0_0_0_1px_rgba(255,255,255,0.15)]" />

                    {/* card */}
                    <div className="group relative bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-primary/30 transition-all duration-300">
                      <div className="flex flex-col gap-4">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-primary transition-colors duration-300">
                            {item.degree}
                          </h3>

                          <p className="text-white/70 mt-1 text-base sm:text-lg">
                            {item.institution}
                          </p>

                          <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-sm text-white/55">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-primary/80" />
                              <span>{item.duration}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-primary/80" />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* highlights */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                          {item.highlights?.map((point, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 text-white/70"
                            >
                              <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                              <span className="text-sm leading-relaxed">
                                {point}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* hover overlay */}
                      <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-3xl transition-all duration-300 pointer-events-none" />
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
