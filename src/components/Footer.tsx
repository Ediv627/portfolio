import { useTranslation } from "react-i18next";
import { Heart, Target } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="text-2xl font-playfair font-bold text-gradient">
              {t("hero.name")}
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">{t("footer.quickLinks")}</h3>
            <div className="space-y-2">
              {[
                { label: t("nav.about"), id: "about" },
                { label: t("nav.projects"), id: "projects" },
                { label: t("nav.skills"), id: "skills" },
                { label: t("nav.contact"), id: "contact" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() =>
                    document
                      .getElementById(link.id)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold mb-4">{t("footer.connect")}</h3>
            <div className="flex space-x-4">
              {[
                {
                  name: "Tiktok",
                  href: "https://www.tiktok.com/@the_coder45",
                  Target: "_blank",
                },
                {
                  name: "Youtube",
                  href: "https://www.youtube.com/@TheCoder-o4y",
                },
                { name: "Github", href: "https://github.com/Ediv627" },
                { name: "Instagram", href: "#" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  className="w-10 h-10 bg-background border border-border rounded-lg flex items-center justify-center hover:bg-primary/10 hover:border-primary/40 transition-all duration-300"
                >
                  <span className="text-xs font-medium text-primary">
                    {social.name[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} {t("hero.name")}. {t("footer.rights")}
          </p>
          <p className="text-muted-foreground text-sm flex items-center mt-4 md:mt-0">
            {t("footer.madeWith")}{" "}
            <Heart className="w-4 h-4 mx-1 text-primary" />{" "}
            {t("footer.andCoffee")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
