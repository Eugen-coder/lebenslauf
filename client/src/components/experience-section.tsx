export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          data-testid="heading-experience"
        >
          Berufserfahrung
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary hidden md:block"></div>

            {/* Current Position */}
            <div
              className="relative mb-12 md:ml-16"
              data-testid="experience-current"
            >
              <div className="absolute -left-20 top-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
              <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Full Stack Developer
                    </h3>
                    <p className="text-blue-600 font-medium">
                      AIT TR GmbH, Berlin
                    </p>
                  </div>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm mt-2 md:mt-0 w-fit">
                    01.2025 - 08.2025
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Weiterbildung zum Full Stack Developer mit Fokus auf moderne
                  Web-Technologien.{" "}
                </p>
                <p className="text-gray-600 mb-4">
                  Aktive Beteiligung an Teamprojekten – Gewährleistung eines
                  reibungslosen Teamworks, Förderung einer effektiven
                  Kommunikation und gemeinsames Erreichen der Projektziele.
                </p>{" "}
                <p className="text-gray-600 mb-4">
                  Zuverlässige Umsetzung aller Aufgaben – Einhaltung von Fristen
                  und Qualitätsstandards, Flexibilität bei der Lösung
                  ungewöhnlicher Herausforderungen und präzise Ausführung von
                  Anforderungen.
                </p>{" "}
                <p className="text-gray-600 mb-4">
                  Umsetzung neuer Designideen im Frontend – Anwendung moderner
                  UI/UX-Ansätze, Anpassung des Designs an Benutzerbedürfnisse
                  sowie Arbeit mit innovativen Technologien und Bibliotheken.
                </p>{" "}
                {/* <div className="flex flex-wrap gap-2">
                  <span className="bg-white text-blue-600 border border-blue-300 px-3 py-1 rounded-full text-sm">
                    Frontend
                  </span>
                  <span className="bg-white text-blue-600 border border-blue-300 px-3 py-1 rounded-full text-sm">
                    Backend
                  </span>
                  <span className="bg-white text-blue-600 border border-blue-300 px-3 py-1 rounded-full text-sm">
                    React
                  </span>
                  <span className="bg-white text-blue-600 border border-blue-300 px-3 py-1 rounded-full text-sm">
                    Java
                  </span>
                  <span className="bg-white text-blue-600 border border-blue-300 px-3 py-1 rounded-full text-sm">
                    Teamprojekte
                  </span>
                </div> */}
              </div>
            </div>

            {/* Education - Integrationskurs */}
            <div
              className="relative mb-12 md:ml-16"
              data-testid="experience-education"
            >
              <div className="absolute -left-20 top-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
              <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Integrationskurs Deutsch
                    </h3>
                    <p className="text-blue-600 font-medium">
                      VHS, AAW, Sprachakademie
                    </p>
                  </div>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm mt-2 md:mt-0 w-fit">
                    02.2023 - 09.2024
                  </span>
                </div>
                <p className="text-gray-600">
                  Abschluss mit Zertifikat A2 - Grundlagen der deutschen Sprache
                  und Kultur.
                </p>
                <p className="text-gray-600">
                  Leben in Deutschland - die Prüfung bestanden.
                </p>
              </div>
            </div>

            {/* Previous Position */}
            <div
              className="relative mb-12 md:ml-16"
              data-testid="experience-kaidi"
            >
              <div className="absolute -left-20 top-6 w-4 h-4 bg-gray-400 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
              <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-gray-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Lagerverwalter & Content-Manager
                    </h3>
                    <p className="text-gray-600 font-medium">
                      Online-Shop "Kaidi", Odessa
                    </p>
                  </div>
                  <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm mt-2 md:mt-0 w-fit">
                    11.2010 - 06.2022
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  Buchhaltung, Lieferung, Inventur, Wareneingang.
                  Produktfotografie und Content-Management für Online-Shop.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white text-gray-600 border border-gray-300 px-3 py-1 rounded-full text-sm">
                    Lagerverwaltung
                  </span>
                  <span className="bg-white text-gray-600 border border-gray-300 px-3 py-1 rounded-full text-sm">
                    Content-Management
                  </span>
                  <span className="bg-white text-gray-600 border border-gray-300 px-3 py-1 rounded-full text-sm">
                    WordPress
                  </span>
                  <span className="bg-white text-gray-600 border border-gray-300 px-3 py-1 rounded-full text-sm">
                    Fotografie
                  </span>
                </div>
              </div>
            </div>

            {/* Previous Roles Summary */}
            <div
              className="relative mb-12 md:ml-16"
              data-testid="experience-previous"
            >
              <div className="absolute -left-20 top-6 w-4 h-4 bg-gray-400 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
              <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-gray-300">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Weitere Berufserfahrung
                </h3>
                <div className="space-y-3 text-gray-600">
                  <div>
                    <span className="font-medium">Verkaufsleitung</span> - OJSC
                    Plant "Ilyichevsky", Odessa (2009-2010)
                  </div>
                  <div>
                    <span className="font-medium">Regional Manager</span> - OJSC
                    Plant "Ilyichevsky", Odessa (2008-2009)
                  </div>
                  <div>
                    <span className="font-medium">Gebietsleiter</span> - Caraway
                    Foods (2005-2007)
                  </div>
                  <div>
                    <span className="font-medium">Supervisor</span> - Caraway
                    Foods (2004-2005)
                  </div>
                  <div>
                    <span className="font-medium">Handelsvertreter</span> -
                    Caraway Foods (2003-2004)
                  </div>
                </div>
              </div>
            </div>

            {/* Ausbildung */}
            <div
              className="relative mb-12 md:ml-16"
              data-testid="experience-previous"
            >
              <div className="absolute -left-20 top-6 w-4 h-4 bg-gray-400 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
              <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-gray-300">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Ausbildung
                </h3>
                <div className="space-y-3 text-gray-600">
                  <div>
                    <span className="font-medium">Psychologie</span> - Studium
                    in S.H.U.(Universität Smolensk), Russland, Abschluß
                    (1997-2003)
                  </div>
                  <div>
                    <span className="font-medium">Abschluß Oberschulreife</span>{" "}
                    - Oberschule in Zelinograd, Kasachstan (1987-1997)
                  </div>
                </div>
              </div>
            </div>

            <div
              className="relative mb-12 md:ml-16"
              data-testid="experience-previous"
            >
              <div className="absolute -left-20 top-6 w-4 h-4 bg-gray-400 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
              <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-gray-300">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Führerschein
                </h3>
                <div className="space-y-3 text-gray-600">
                  <div>
                    <span className="font-medium">Führerscheinklasse</span> -
                    Kl. - B
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
