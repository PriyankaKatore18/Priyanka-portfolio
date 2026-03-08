import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Software Developer
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 leading-tight">
            Hi, I'm{" "}
            <span className="gradient-text">Priyanka Katore</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Passionate software developer crafting elegant solutions and building 
            digital experiences that make a difference.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button size="lg" className="gradient-bg border-0 text-primary-foreground hover:opacity-90 transition-opacity">
              <Mail className="w-5 h-5 mr-2" />
              Get in Touch
            </Button>
            <Button size="lg" variant="outline" className="border-2">
              <Download className="w-5 h-5 mr-2" />
              Download CV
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
