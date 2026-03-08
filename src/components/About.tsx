import { Code, Database, GitBranch, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Backend Development",
      description: "Building reliable Java and Spring Boot services with clean, maintainable architecture.",
    },
    {
      icon: Database,
      title: "Data Integration",
      description: "Working confidently with MongoDB, MySQL, and data-heavy backend workflows.",
    },
    {
      icon: GitBranch,
      title: "API Delivery",
      description: "Designing REST APIs and validating them with Postman, Swagger, and structured testing.",
    },
    {
      icon: Zap,
      title: "Performance Mindset",
      description: "Focused on scalable services, microservice patterns, and solving real-world business problems.",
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
            Backend-focused developer with hands-on project and internship experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I&apos;m a backend-focused Java Developer with hands-on experience in
              Core Java, Spring Boot, REST API development, and MongoDB. I enjoy
              building systems that stay maintainable as they grow in complexity.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              My work centers on scalable backend services, microservice-oriented
              application design, and integrating relational and NoSQL databases
              into practical business workflows.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I use Git, Postman, Swagger, and API testing tools to support reliable
              development, smooth collaboration, and deployment-ready delivery.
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
