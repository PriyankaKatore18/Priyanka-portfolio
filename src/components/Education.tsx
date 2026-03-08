import { GraduationCap } from "lucide-react";

const Education = () => {
  const education = [
    {
      title: "Bachelor of Engineering (Computer Science)",
      subtitle: "Savitribai Phule Pune University",
      period: "2022 - 2025",
      score: "CGPA 7.48",
    },
    {
      title: "Diploma in Computer Science",
      subtitle: "MSBTE",
      period: "2019 - 2022",
      score: "85.54%",
    },
    {
      title: "Secondary School Certificate",
      subtitle: "SSC",
      period: "2018 - 2019",
      score: "80.00%",
    },
  ];

  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Education <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Academic milestones that support my backend engineering foundation
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {education.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-3xl bg-card card-shadow hover:card-shadow-hover transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-sm font-medium text-primary">{item.period}</span>
                <span className="px-3 py-1 rounded-full bg-secondary text-sm font-medium">
                  {item.score}
                </span>
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
