import React from "react";
import { certifications } from "../../data/certifications";
import { Award, ExternalLink, Calendar, CheckCircle2 } from "lucide-react";
import FadeIn from "../animations/FadeIn";

const Certifications = () => {
  return (
    <section id="certifications" className="relative py-20 bg-black overflow-hidden">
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
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium tracking-wider uppercase">
                Certifications
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
              Certifications & Learning
            </h2>

            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              A selection of certifications I’ve completed to strengthen CS fundamentals,
              development skills, and machine learning knowledge.
            </p>
          </div>
        </FadeIn>

        {/* Certifications Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <FadeIn key={idx} delay={100 + idx * 80}>
              <div className="group relative h-full">
                {/* Glow */}
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300" />

                {/* Card */}
                <div className="relative bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                  {/* Top meta */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white leading-snug group-hover:text-primary transition-colors duration-300">
                        {cert.title}
                      </h3>

                      <p className="text-sm text-white/70 mt-1">{cert.issuer}</p>

                      <div className="flex items-center gap-2 text-xs text-white/50 mt-2">
                        <Calendar className="w-4 h-4 text-primary/70" />
                        <span>{cert.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1" />

                  {/* Button / verify */}
                  <div className="mt-5">
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full text-sm font-medium text-white px-4 py-3 rounded-2xl bg-linear-to-r from-primary/10 to-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
                      >
                        Verify Certificate
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-white/40 text-center">
                        Verification link not added yet
                      </div>
                    )}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-3xl transition-all duration-300 pointer-events-none" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
