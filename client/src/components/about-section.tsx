import { MapPin, Calendar, Heart, Flag } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-3xl md:text-4xl font-bold text-center mb-16"
            data-testid="heading-about"
          >
            Über mich
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3
                className="text-2xl font-semibold mb-6 text-gray-800"
                data-testid="heading-personal-info"
              >
                Persönliche Informationen
              </h3>
              <div className="space-y-4">
                <div className="flex items-center" data-testid="info-location">
                  <MapPin className="text-primary w-6 mr-3" />
                  <span>Ettlingen 76275, Deutschland</span>
                </div>
                <div className="flex items-center" data-testid="info-birth">
                  <Calendar className="text-primary w-6 mr-3" />
                  <span>15. März 1980, Kasachstan</span>
                </div>
                <div className="flex items-center" data-testid="info-family">
                  <Heart className="text-primary w-6 mr-3" />
                  <span>Verheiratet, zwei Kinder, Ukrainisch</span>
                </div>
                <div
                  className="flex items-center"
                  data-testid="info-nationality"
                >
                  <Flag className="text-primary w-6 mr-3" />
                  <span>Russische Staatsangehörigkeit</span>
                </div>
              </div>
            </div>

            <div>
              <h3
                className="text-2xl font-semibold mb-6 text-gray-800"
                data-testid="heading-languages"
              >
                Sprachen
              </h3>
              <div className="space-y-4">
                <div
                  className="flex justify-between items-center"
                  data-testid="language-russian"
                >
                  <span className="font-medium">Russisch</span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    Muttersprache
                  </span>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="language-ukrainian"
                >
                  <span className="font-medium">Ukrainisch</span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    B2
                  </span>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="language-german"
                >
                  <span className="font-medium">Deutsch</span>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                    A2
                  </span>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="language-english"
                >
                  <span className="font-medium">Englisch</span>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                    A2
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
