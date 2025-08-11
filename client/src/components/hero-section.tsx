import { Download, Github, Linkedin, Mail } from "lucide-react";
import avatarPath from "@assets/IMG-20250713-WA0032_1754652302262.jpg";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 pt-20"
    >
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <img
            src={avatarPath}
            alt="Evgenii Khmelev"
            className="w-33 h-33 md:w-40 md:h-40 rounded-full mx-auto mb-8 object-cover shadow-2xl ring-4 ring-white transform hover:scale-125 transition-transform duration-300"
            data-testid="img-avatar"
          />

          <h1
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 animate-fade-in"
            data-testid="text-name"
          >
            Evgenii Khmelev
          </h1>
          <p
            className="text-xl md:text-2xl text-gray-600 mb-8 font-light"
            data-testid="text-title"
          >
            Full Stack Developer
          </p>
          <p
            className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto"
            data-testid="text-description"
          >
            Leidenschaftlicher Entwickler mit Erfahrung in Frontend, Backend und
            modernen Web-Technologien. Derzeit in Weiterbildung zum Full Stack
            Developer bei AIT TR GmbH Berlin.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#contact"
              className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-secondary transform hover:scale-105 transition-all duration-200 shadow-lg"
              data-testid="button-contact"
            >
              Kontakt aufnehmen
            </a>
            {/* <a 
              href="#" 
              className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-200"
              data-testid="button-download-cv"
            >
              <Download className="inline mr-2 w-4 h-4" />
              Lebenslauf herunterladen
            </a> */}
          </div>

          <div className="flex justify-center items-center space-x-6">
            <a
              href="mailto:eskhmelev@gmail.com"
              className="text-gray-500 hover:text-primary text-2xl transition-colors flex items-center justify-center"
              data-testid="link-email"
            >
              <Mail className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/evgenii-khmelev-a673121a7/"
              className="text-gray-500 hover:text-primary text-2xl transition-colors flex items-center justify-center"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-linkedin"
            >
              <Linkedin className="fab fa-linkedin text-2xl" />
            </a>
            <a
              href="https://github.com/Eugen-coder"
              className="text-gray-500 hover:text-primary text-2xl transition-colors flex items-center justify-center"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-github"
            >
              <Github className="fab fa-github text-2xl" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
