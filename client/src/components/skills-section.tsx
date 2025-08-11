import { Code, Server, Palette } from "lucide-react";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          data-testid="heading-skills"
        >
          Fähigkeiten
        </h2>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
              data-testid="card-frontend"
            >
              <div className="text-center mb-6">
                <Code className="mx-auto text-4xl text-primary mb-4 w-12 h-12" />
                <h3 className="text-xl font-semibold">Frontend</h3>
              </div>
              <div className="space-y-3">
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-html-css"
                >
                  <span>HTML/CSS</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-javascript"
                >
                  <span>JavaScript</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "80%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-react"
                >
                  <span>React</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-typescript"
                >
                  <span>TypeScript</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "70%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Backend */}
            <div
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
              data-testid="card-backend"
            >
              <div className="text-center mb-6">
                <Server className="mx-auto text-4xl text-primary mb-4 w-12 h-12" />
                <h3 className="text-xl font-semibold">Backend</h3>
              </div>
              <div className="space-y-3">
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-java"
                >
                  <span>Java</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "80%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-sql"
                >
                  <span>SQL</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-docker"
                >
                  <span>Docker</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "65%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-postman"
                >
                  <span>Postman</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "70%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Design & Tools */}
            <div
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
              data-testid="card-design"
            >
              <div className="text-center mb-6">
                <Palette className="mx-auto text-4xl text-primary mb-4 w-12 h-12" />
                <h3 className="text-xl font-semibold">Design & Tools</h3>
              </div>
              <div className="space-y-3">
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-ui-ux"
                >
                  <span>UI/UX Design</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-figma"
                >
                  <span>Figma</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "80%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-git"
                >
                  <span>Git/GitHub</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "75%" }}
                    ></div>
                  </div>
                </div>
                <div
                  className="flex justify-between items-center"
                  data-testid="skill-inkscape"
                >
                  <span>Inkscape</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Skills */}
          <div className="mt-12 text-center">
            <h3
              className="text-xl font-semibold mb-6"
              data-testid="heading-additional-skills"
            >
              Weitere Technologien
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-nextjs"
              >
                Vibe coding
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-nextjs"
              >
                Next.js
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-tailwind"
              >
                Tailwind CSS
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-vite"
              >
                Vite
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-vscode"
              >
                VSCode
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-intellij"
              >
                IntelliJ IDEA
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-beekeeper"
              >
                Beekeeper
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-wordpress"
              >
                WordPress
              </span>
              <span
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                data-testid="tag-office"
              >
                Microsoft Office
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
