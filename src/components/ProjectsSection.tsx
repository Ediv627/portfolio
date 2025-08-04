import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/pizza.jpeg";
import project2 from "@/assets/hospital.jpeg";
import project3 from "@/assets/book.jpeg";

interface Project {
  title: string;
  description: string;
  tech: string[];
  liveDemoUrl: string;
  sourceCodeUrl: string;
  liveDemo: string;
  sourceCode: string;
}

const ProjectsSection = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const projectImages = useMemo(() => [project1, project2, project3], []);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  const projects = t("projects.items", { returnObjects: true }) as Project[];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-24 px-6 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            {t("projects.title")}
          </h2>
          <div className="w-20 h-1 bg-gradient-luxury rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("projects.subtitle")}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ease-out ${
                isVisible ? "scale-in" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="group bg-card rounded-2xl overflow-hidden hover-lift border border-border/20">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={projectImages[index % projectImages.length]}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Overlay Links */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live demo of ${project.title}`}
                    >
                      <Button size="sm" className="btn-luxury">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {project.liveDemo}
                      </Button>
                    </a>

                    <a
                      href={project.sourceCodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source code of ${project.title}`}
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        className="btn-outline-luxury"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        {project.sourceCode}
                      </Button>
                    </a>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div
          className={`text-center mt-16 transition-all duration-1000 ease-out delay-[700ms] ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="https://mostaql.com/u/Hamdi_Fergani/portfolio"
            className="btn-outline-luxury text-lg px-10 py-6"
            target="_blank"
            rel="noopener noreferrer"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
