import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Freelance Web Developer
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 leading-tight">
            Hi, I&apos;m{" "}
            <span className="gradient-text">Priyanka Katore</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed">
            I build modern websites and scalable web applications as a freelance
            developer, working with React, Node.js, Next.js, Java, and MongoDB
            to deliver fast, reliable digital experiences for businesses.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10 text-sm text-muted-foreground">
            <span className="px-4 py-2 rounded-full bg-card card-shadow inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Pune, India
            </span>
            <span className="px-4 py-2 rounded-full bg-card card-shadow">
              React, Node.js, Next.js
            </span>
            <span className="px-4 py-2 rounded-full bg-card card-shadow">
              Open to freelance and full-time opportunities
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button asChild size="lg" className="gradient-bg border-0 text-primary-foreground hover:opacity-90 transition-opacity">
              <a href="#contact">
                <Mail className="w-5 h-5 mr-2" />
                Get in Touch
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-primary/40 hover:border-primary">
              <a href="/Priyanka_Katore_Resume.pdf" download="Priyanka_Katore_Resume.pdf">
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="flex justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/priyanka-katore-663a0322a/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
            >
              <Linkedin className="w-6 h-6 text-primary" />
            </a>
            <a
              href="https://github.com/PriyankaKatore18"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
            >
              <Github className="w-6 h-6 text-foreground" />
            </a>
            <a
              href="mailto:priyankakatore819@gmail.com"
              className="p-3 rounded-full bg-card card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
            >
              <Mail className="w-6 h-6 text-accent" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
