import { Briefcase, CalendarDays, CheckCircle2 } from "lucide-react";

const Experience = () => {
  const achievements = [
    "Improved data management efficiency by 30% while building a real estate portal management system with Java, Spring Boot, and MongoDB.",
    "Designed and implemented RESTful APIs, improving backend communication and ensuring reliable API behavior through Postman and Swagger testing.",
    "Collaborated with clients to gather requirements and deliver customized features that improved usability and business workflows.",
    "Strengthened development collaboration and code quality with Git-based version control and structured branching strategies.",
    "Contributed across the SDLC, including system design, backend development, testing, and deployment.",
  ];

  const stack = ["Java", "Spring Boot", "MongoDB", "REST APIs", "Postman", "Swagger", "Git"];

  return (
    <section id="experience" className="py-24 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Internship experience focused on backend systems, APIs, testing, and delivery
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="p-8 md:p-10 rounded-3xl bg-background card-shadow hover:card-shadow-hover transition-all duration-300">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">
              <div>
                <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-5">
                  <Briefcase className="w-7 h-7 text-primary-foreground" />
                </div>
                <p className="text-sm font-medium text-primary mb-2">Java Developer Intern</p>
                <h3 className="text-3xl font-display font-semibold">Omvsab IT Solutions</h3>
              </div>

              <div className="rounded-2xl bg-secondary p-5 min-w-[240px]">
                <div className="inline-flex items-center gap-2 text-sm font-medium">
                  <CalendarDays className="w-4 h-4 text-primary" />
                  Jul 2024 - Jan 2025
                </div>
                <p className="text-sm text-muted-foreground mt-3">
                  Worked on backend development, client requirements, testing, and deployment workflows.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {stack.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-card text-sm font-medium card-shadow"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <div key={achievement} className="rounded-2xl bg-card p-5 card-shadow">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground leading-relaxed">{achievement}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
