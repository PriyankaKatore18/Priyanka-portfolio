import { Code, Database, GitBranch, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Building responsive, user-friendly interfaces with React, Next.js, HTML, and CSS.",
    },
    {
      icon: Database,
      title: "Backend Integration",
      description: "Creating practical server-side solutions with Node.js, Java, Spring Boot, MongoDB, and MySQL.",
    },
    {
      icon: GitBranch,
      title: "Freelance Delivery",
      description: "Turning business requirements into polished live websites across multiple industries and use cases.",
    },
    {
      icon: Zap,
      title: "Performance Mindset",
      description: "Focused on clean code, smooth user experiences, SEO-friendly pages, and reliable deployments.",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Freelance web developer building modern business websites and full-stack web experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I&apos;m a freelance web developer with hands-on experience building
              websites and web applications using React, Next.js, Node.js, Java,
              Spring Boot, and MongoDB. I enjoy creating solutions that look
              polished on the frontend and stay maintainable behind the scenes.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              My recent client work includes business websites for construction,
              solar energy, hospitality, finance, digital growth, and media
              brands, with a focus on fast performance, clear messaging, and
              conversion-friendly layouts.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I use Git, Postman, Swagger, and modern deployment workflows to
              support reliable delivery from design handoff to launch, whether
              the project needs a marketing site, a custom backend, or both.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-background card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
