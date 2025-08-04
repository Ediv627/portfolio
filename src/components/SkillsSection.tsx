import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Code2,
  Palette,
  Smartphone,
  Database,
  Rocket,
  Globe,
} from "lucide-react";

// Optional: If you ever want to show icons per skill
const skillIcons = [Code2, Palette, Smartphone, Database, Rocket, Globe];

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const SkillsSection = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  const categories = t("skills.categories", {
    returnObjects: true,
  }) as SkillCategory[];

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            const allSkills = categories.flatMap((cat) => cat.skills);
            setAnimatedProgress(allSkills.map((skill) => skill.level));
          }, 500);
        }
      },
      { threshold: 0.3 }
    );

    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [categories]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-24 px-6 bg-gradient-dark"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            {t("skills.title")}
          </h2>
          <div className="w-20 h-1 bg-gradient-luxury rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("skills.subtitle")}
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.flatMap((category, categoryIndex) =>
            category.skills.map((skill, skillIndex) => {
              const globalIndex =
                categories
                  .slice(0, categoryIndex)
                  .reduce((acc, cur) => acc + cur.skills.length, 0) +
                skillIndex;
              const progress = animatedProgress[globalIndex] || 0;

              return (
                <div
                  key={`${categoryIndex}-${skillIndex}`}
                  className={`transition-all duration-1000 ease-out ${
                    isVisible ? "scale-in" : "opacity-0 scale-95"
                  }`}
                  style={{ transitionDelay: `${globalIndex * 150}ms` }}
                >
                  <div className="bg-card rounded-2xl p-8 border border-border/20 hover-lift group">
                    {/* Category Title */}
                    <div className="mb-6">
                      <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-4">
                        <span className="text-lg font-bold text-primary">
                          {category.title[0]}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">
                        {category.title}
                      </span>
                    </div>

                    {/* Skill Title */}
                    <div className="mb-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {skill.name}
                      </h3>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-muted-foreground">
                          Proficiency
                        </span>
                        <span className="text-sm font-bold text-primary">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-luxury rounded-full transition-all duration-1500 ease-out"
                          style={{
                            width: `${progress}%`,
                            transitionDelay: `${globalIndex * 150 + 500}ms`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Additional Skills */}
        <div
          className={`mt-16 text-center transition-all duration-1000 ease-out delay-1000 ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="text-2xl font-bold mb-6">Additional Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              "Git",
              "TypeScript",
              "JavaScript",
              "Firebase",
              "Supabase",
              "GSAP",
              "FramerMotion",
              "Node.js",
              "Github",
              "Tailwind CSS",
              "Sass",
              "Python",
            ].map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-card border border-primary/20 rounded-full text-sm font-medium hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
