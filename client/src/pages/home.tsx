import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ExperienceSection from "@/components/experience-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  return (
    <div className="font-inter bg-white text-gray-900 leading-relaxed">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Evgenii Khmelev</h3>
            <p className="text-gray-400 mb-8">Full Stack Developer</p>

            {/* <div className="flex justify-center space-x-6 mb-8">
              <a
                href="mailto:eskhmelev@gmail.com"
                className="text-gray-400 hover:text-white text-xl transition-colors"
                data-testid="link-email-footer"
              >
                <i className="fas fa-envelope"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/evgenii-khmelev-a673121a7/"
                className="text-gray-400 hover:text-white text-xl transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin-footer"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://github.com/Eugen-coder"
                className="text-gray-400 hover:text-white text-xl transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-github-footer"
              >
                <i className="fab fa-github"></i>
              </a>
            </div> */}

            <div className="border-t border-gray-700 pt-8">
              <p className="text-gray-400 text-sm">
                © 2025 Evgenii Khmelev. Alle Rechte vorbehalten.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
