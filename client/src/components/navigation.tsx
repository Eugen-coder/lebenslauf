import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (this: HTMLAnchorElement, e) {
          e.preventDefault();
          const href = this.getAttribute('href');
          if (href && href !== '#') {
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }
          }
          setMobileMenuOpen(false);
        });
      });
    };

    handleScroll();
  }, []);

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100" data-testid="navigation">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-primary" data-testid="text-logo">Evgenii Khmelev</h1>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-600 hover:text-primary transition-colors" data-testid="link-about">Über mich</a>
            <a href="#skills" className="text-gray-600 hover:text-primary transition-colors" data-testid="link-skills">Fähigkeiten</a>
            <a href="#experience" className="text-gray-600 hover:text-primary transition-colors" data-testid="link-experience">Erfahrung</a>
            <a href="#contact" className="text-gray-600 hover:text-primary transition-colors" data-testid="link-contact">Kontakt</a>
          </div>
          <button 
            className="md:hidden text-gray-600" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100" data-testid="menu-mobile">
          <div className="px-6 py-4 space-y-4">
            <a href="#about" className="block text-gray-600 hover:text-primary transition-colors" data-testid="link-about-mobile">Über mich</a>
            <a href="#skills" className="block text-gray-600 hover:text-primary transition-colors" data-testid="link-skills-mobile">Fähigkeiten</a>
            <a href="#experience" className="block text-gray-600 hover:text-primary transition-colors" data-testid="link-experience-mobile">Erfahrung</a>
            <a href="#contact" className="block text-gray-600 hover:text-primary transition-colors" data-testid="link-contact-mobile">Kontakt</a>
          </div>
        </div>
      )}
    </nav>
  );
}
