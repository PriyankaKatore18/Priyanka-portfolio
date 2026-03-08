import { CheckCircle2 } from "lucide-react";

const Projects = () => {
  const project = {
    title: "Real Estate Sales Portal (Istato)",
    description:
      "A modular real estate platform designed to manage listings, leads, and user workflows through a scalable backend architecture.",
    tags: [
      "Java",
      "Spring Boot",
      "MongoDB",
      "Microservices",
      "REST APIs",
      "HTML",
      "CSS",
      "Apache Tomcat",
    ],
    highlights: [
      "Developed multi-role authentication for Admin, Employee, and User access.",
      "Implemented backend microservices for property listings, lead management, and transaction workflows.",
      "Improved scalability and maintainability with modular backend services and microservice architecture.",
      "Deployed the application on Apache Tomcat for stable backend testing and demonstrations.",
    ],
  };

  return (
    <section id="projects" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Featured <span className="gradient-text">Project</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Practical backend work focused on architecture, APIs, authentication, and deployment
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="group bg-background rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2">
            <div className="h-2 gradient-bg" />
            <div className="p-8 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">
                <div>
                  <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium inline-block mb-4">
                    Featured Backend Project
                  </span>
                  <h3 className="text-3xl font-display font-semibold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                    {project.description}
                  </p>
                </div>

                <div className="rounded-2xl bg-secondary p-5 min-w-[240px]">
                  <p className="text-sm font-medium text-primary">Deployment</p>
                  <p className="text-xl font-display font-semibold mt-2">Apache Tomcat</p>
                  <p className="text-sm text-muted-foreground mt-3">
                    Built with Java, Spring Boot, MongoDB, REST APIs, and microservice patterns.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {project.highlights.map((highlight) => (
                  <div key={highlight} className="p-5 rounded-2xl bg-card card-shadow">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground leading-relaxed">{highlight}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
