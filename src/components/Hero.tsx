import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center px-6 pt-28 pb-20 relative overflow-hidden">
      <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        <div className="min-w-0 animate-fade-in text-center lg:text-left">
          <div className="mb-6 inline-block">
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Freelance Web Developer
            </span>
          </div>

          <h1 className="mx-auto lg:mx-0 max-w-sm sm:max-w-none text-[2.35rem] sm:text-5xl md:text-7xl font-bold font-display mb-6 leading-tight">
            <span className="block lg:inline">Hi, I&apos;m</span>{" "}
            <span className="block lg:inline gradient-text">Priyanka Katore</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 max-w-3xl lg:max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            I build modern websites and scalable web applications as a freelance
            developer, working with React, Node.js, Next.js, Java, and MongoDB
            to deliver fast, reliable digital experiences for businesses.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10 text-sm text-muted-foreground w-full max-w-xs sm:max-w-md mx-auto lg:mx-0 lg:max-w-none">
            <span className="w-full sm:w-auto px-4 py-2 rounded-full bg-card card-shadow inline-flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Pune, India
            </span>
            <span className="w-full sm:w-auto px-4 py-2 rounded-full bg-card card-shadow text-center">
              React, Node.js, Next.js
            </span>
            <span className="w-full sm:w-auto max-w-full px-4 py-2 rounded-full bg-card card-shadow text-center">
              Open to freelance and full-time opportunities
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12 w-full max-w-xs sm:max-w-none mx-auto lg:mx-0">
            <Button asChild size="lg" className="w-full sm:w-auto gradient-bg border-0 text-primary-foreground hover:opacity-90 transition-opacity">
              <a href="#contact">
                <Mail className="w-5 h-5 mr-2" />
                Get in Touch
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-2 border-primary/40 hover:border-primary">
              <a href="/Priyanka_Katore_Resume.pdf" download="Priyanka_Katore_Resume.pdf">
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="flex justify-center lg:justify-start gap-4">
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

        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-lg min-w-0 animate-fade-in">
          <div className="relative h-[430px] sm:h-[540px] lg:h-[620px] overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-secondary via-card to-background card-shadow">
            <div className="absolute inset-x-0 bottom-0 h-1/3 gradient-bg opacity-15" />
            <img
              src="/profile-photo.png"
              alt="Priyanka Katore"
              className="relative z-10 h-full w-full object-contain object-bottom p-4 pt-8 sm:p-6"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
