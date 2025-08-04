import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import profilePhoto from "@/assets/profile-photo.jpg";

const AboutSection = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 px-6 bg-gradient-dark"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div
            className={`transition-all duration-1000 ease-out ${
              isVisible ? "fade-in-left" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative">
              <div className="w-80 h-80 mx-auto lg:mx-0 rounded-2xl overflow-hidden hover-lift">
                <img
                  src={profilePhoto}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 border-4 border-primary rounded-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-primary rounded-full animate-pulse-glow"></div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 ease-out delay-300 ${
              isVisible ? "fade-in-right" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
                  {t("about.title")}
                </h2>
                <div className="w-20 h-1 bg-gradient-luxury rounded-full mb-8"></div>
                <p className="text-xl text-muted-foreground mb-8">
                  {t("about.subtitle")}
                </p>
              </div>

              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-muted-foreground">
                  {t("about.description")}
                </p>

                <div className="space-y-3">
                  {(
                    t("about.highlights", { returnObjects: true }) as string[]
                  ).map((highlight: string, index: number) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                      <p className="text-muted-foreground">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">20+</h3>
                  <p className="text-muted-foreground">Projects Completed</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">1+</h3>
                  <p className="text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
