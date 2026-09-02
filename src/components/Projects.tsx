import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const Projects = () => {
  type ClientProject = {
    title: string;
    category: string;
    description: string;
    domain: string;
    url?: string;
    status?: string;
  };

  const featuredProject = {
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

  const clientProjects: ClientProject[] = [
    {
      title: "Eagle Leap Book Publication",
      category: "Ongoing Publishing Website",
      description:
        "A premium multi-page publishing website in progress, focused on book publishing, paper submissions, printing services, journal highlights, and admin-managed content flows.",
      domain: "Currently in development",
      status: "Ongoing",
    },
    {
      title: "Paranjape Tours",
      category: "Heritage Travel Website",
      description:
        "Travel website built around heritage storytelling tours, curated journeys, trip discovery, and customer enquiries.",
      url: "https://www.paranjapetours.com/",
      domain: "paranjapetours.com",
    },
    {
      title: "Dosti Tours & Travels",
      category: "Travel Website",
      description:
        "Tour and travel website focused on group tours, spiritual yatras, family holidays, and enquiry-led package discovery.",
      url: "https://dostitour.com/",
      domain: "dostitour.com",
    },
    {
      title: "Kay Pahije",
      category: "Business Directory Platform",
      description:
        "Responsive directory platform for discovering local businesses, products, and services with listing and engagement flows.",
      url: "https://kaypahije.com/",
      domain: "kaypahije.com",
    },
    {
      title: "Gurukul Science Classes",
      category: "Education Website",
      description:
        "Coaching institute website for IIT-JEE, NEET, and MH-CET preparation with course-focused content and student inquiry paths.",
      url: "https://gurukulclass.org/",
      domain: "gurukulclass.org",
    },
    {
      title: "Utkarsh Organic Farm",
      category: "Organic Products Website",
      description:
        "Product-focused website presenting dehydrated vegetables, organic powders, and bulk order information for buyers.",
      url: "https://utkarshorganicfarm.com/",
      domain: "utkarshorganicfarm.com",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Selected product work and live websites across travel, education, directories, publishing, organic products, and backend systems
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-12">
          <div className="group bg-background rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2">
            <div className="h-2 gradient-bg" />
            <div className="p-8 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">
                <div>
                  <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium inline-block mb-4">
                    Featured Product Project
                  </span>
                  <h3 className="text-3xl font-display font-semibold mb-3">
                    {featuredProject.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                    {featuredProject.description}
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
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {featuredProject.highlights.map((highlight) => (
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

        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium inline-block mb-4">
                Client Projects
              </span>
              <h3 className="text-3xl font-display font-semibold mb-2">
                Websites and Platforms I&apos;ve Built and Continue to Build
              </h3>
              <p className="text-muted-foreground text-lg max-w-3xl">
                A focused collection of launched and in-progress work, including travel brands, education, local business discovery, publishing, organic products, and full-stack systems.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {clientProjects.map((project) => (
              project.url ? (
                <a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-background rounded-3xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="px-3 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                      {project.category}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>

                  <h4 className="text-xl font-display font-semibold mb-3">
                    {project.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  <div className="pt-4 border-t border-border/60">
                    <p className="text-sm font-medium text-primary mb-1">Visit live site</p>
                    <p className="text-sm text-muted-foreground">{project.domain}</p>
                  </div>
                </a>
              ) : (
                <div
                  key={project.title}
                  className="bg-background rounded-3xl p-6 card-shadow transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="px-3 py-2 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                      {project.category}
                    </span>
                    {project.status && (
                      <span className="px-3 py-2 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-display font-semibold mb-3">
                    {project.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  <div className="pt-4 border-t border-border/60">
                    <p className="text-sm font-medium text-primary mb-1">Currently building</p>
                    <p className="text-sm text-muted-foreground">{project.domain}</p>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
