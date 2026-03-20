const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      skills: ["JavaScript", "Java", "SQL", "OOP"],
    },
    {
      title: "Frontend",
      skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Spring Boot", "REST APIs", "Microservices", "API Development"],
    },
    {
      title: "Databases & Tools",
      skills: ["MongoDB", "MySQL", "Git", "Postman", "Swagger", "Vite"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Tools and technologies I use to design, build, test, and launch modern websites and web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="p-8 rounded-2xl bg-card card-shadow hover:card-shadow-hover transition-all duration-300"
              style={{ animationDelay: `${categoryIndex * 150}ms` }}
            >
              <h3 className="text-2xl font-display font-semibold mb-6 gradient-text">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
