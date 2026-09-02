const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      skills: ["Java", "Core Java", "JavaScript", "SQL", "OOP"],
    },
    {
      title: "Frontend",
      skills: [
        "React",
        "Next.js",
        "HTML",
        "CSS",
        "JSP",
        "jQuery",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
    {
      title: "Backend & Frameworks",
      skills: [
        "Spring Boot",
        "Spring MVC",
        "Hibernate",
        "Spring Security",
        "Node.js",
        "Express.js",
        "REST APIs",
        "Microservices",
        "API Development",
      ],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL", "NoSQL"],
    },
    {
      title: "Testing & API Tools",
      skills: ["JUnit", "Mockito", "Postman", "Swagger", "Git", "GitHub", "Vite"],
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS", "AWS EC2", "AWS S3", "Docker", "Jenkins", "Apache Tomcat"],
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

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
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
