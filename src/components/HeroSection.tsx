import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBackground from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full blur-xl animate-float"></div>
        <div
          className="absolute bottom-32 right-32 w-96 h-96 bg-primary-glow/10 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Main Heading */}
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-lg md:text-xl font-inter text-muted-foreground/80 mb-4 tracking-wide">
            {t("hero.greeting")}
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-playfair font-bold mb-6">
            <span className="text-gradient text-shadow-gold">
              {t("hero.name")}
            </span>
          </h1>
        </div>

        {/* Tagline */}
        <div
          className={`transition-all duration-1000 ease-out delay-300 ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xl md:text-3xl font-inter font-light text-muted-foreground mb-8 tracking-wide">
            {t("hero.tagline")}
          </p>
          <p className="text-lg md:text-xl font-inter text-muted-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            {t("hero.description")}
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`transition-all duration-1000 ease-out delay-600 ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              className="btn-luxury text-lg px-10 py-6 hover-glow transition-all 0.2s ease-in-out"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t("hero.viewWork")}
            </Button>
            <Button
              variant="outline"
              className="btn-outline-luxury text-lg px-10 py-6 transition-all 0.2s ease-in-out hover:scale-105"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t("hero.getInTouch")}
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ease-out delay-1000 ${
            isVisible ? "fade-in-up" : "opacity-0 translate-y-8"
          }`}
        >
          <div
            className="flex flex-col items-center cursor-pointer group"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className="text-primary text-sm font-medium mb-2 tracking-widest">
              SCROLL
            </span>
            <ChevronDown className="w-6 h-6 text-primary animate-bounce group-hover:text-primary-glow transition-colors" />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default HeroSection;
