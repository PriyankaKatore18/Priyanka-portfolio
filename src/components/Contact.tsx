import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "priyankakatore819@gmail.com",
      href: "mailto:priyankakatore819@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 93226 56602",
      href: "tel:+919322656602",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Pune, India",
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/priyanka-katore-663a0322a",
      href: "https://linkedin.com/in/priyanka-katore-663a0322a",
    },
  ];

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Open to backend development roles, internships, and project collaborations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-semibold mb-4">
                Let's Connect
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                If you are looking for a backend-focused Java developer who can work
                across APIs, databases, microservices, and delivery workflows, feel
                free to reach out.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card card-shadow hover:card-shadow-hover transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="space-y-6 p-8 rounded-2xl bg-card card-shadow">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input placeholder="Your name" className="bg-background" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input type="email" placeholder="your@email.com" className="bg-background" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <Input placeholder="Role, project, or collaboration" className="bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <Textarea
                placeholder="Tell me about the opportunity or project..."
                className="bg-background min-h-[150px]"
              />
            </div>
            <Button size="lg" className="w-full gradient-bg border-0">
              <Send className="w-5 h-5 mr-2" />
              Start Conversation
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
