import Navigation from "@/components/Navigation";
import ProjectCard from "@/components/ProjectCard";
import ExperienceCard from "@/components/ExperienceCard";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/Anonymous PFP.jpeg";
import projectTaskflow from "@/assets/project-taskflow.jpg";
import projectEcocart from "@/assets/project-ecocart.jpg";
import projectEventplanner from "@/assets/project-eventplanner.jpg";
import projectFoodiefinder from "@/assets/project-foodiefinder.jpg";

const Index = () => {
  const projects = [
    {
      title: "TaskFlow",
      description: "Task management system with drag-and-drop, real-time collaboration, and responsive layout.",
      image: projectTaskflow,
    },
    {
      title: "EcoCart",
      description: "E-commerce platform promoting eco-friendly products with payment integration.",
      image: projectEcocart,
    },
    {
      title: "EventPlanner",
      description: "Event planning web application, enabling users to organise and manage events effortlessly.",
      image: projectEventplanner,
    },
    {
      title: "FoodieFinder",
      description: "Modern-looking restaurant discovery platform featuring real-time search, reviews, and ratings.",
      image: projectFoodiefinder,
    },
  ];

  const experiences = [
    {
      company: "FakeCorp",
      role: "Senior Engineer",
      period: "2021 - Present",
      description: "Leading frontend architecture and development of scalable web applications using React, TypeScript, and modern tooling.",
    },
    {
      company: "InnovateLabs",
      role: "Full Stack Developer",
      period: "2019 - 2021",
      description: "Built and maintained multiple client projects, focusing on performance optimization and user experience.",
    },
    {
      company: "StartupHub",
      role: "Frontend Developer",
      period: "2017 - 2019",
      description: "Developed responsive web interfaces and implemented modern design systems for various startups.",
    },
  ];

  const skills = [
    "React", "TypeScript", "Node.js", "Next.js", 
    "Tailwind CSS", "PostgreSQL", "GraphQL", "Docker"
  ];

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 hexagon-pattern neon-line">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <p className="text-muted-foreground text-lg">Yo, It's me WHY 👋</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-foreground">Let's</span>
                <br />
                <span className="text-primary">Get Fake</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                I'm a fake developer with no passion and action. Just surfing the web pretending to code.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button variant="hero" size="lg">
                  Get In Touch
                </Button>
                <Button variant="outline" size="lg" onClick={scrollToProjects}>
                  Browse Projects
                </Button>
              </div>
            </div>
            
            <div className="flex justify-center lg:justify-end animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl" style={{ animation: 'pulse-glow 3s ease-in-out infinite' }} />
                <div className="absolute inset-0 rounded-full border-2 border-primary/30" style={{ animation: 'pulse-glow 3s ease-in-out infinite' }} />
                <img
                  src={profileImage}
                  alt="Profile"
                  className="relative w-80 h-80 rounded-full border-primary shadow-neon animate-float"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative hexagon-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-12 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-foreground">Projects</span>
              <span className="text-primary">.</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-foreground">Experience</span>
              <span className="text-primary">.</span>
            </h2>
          </div>
          
          <div className="max-w-3xl">
            {experiences.map((experience, index) => (
              <ExperienceCard key={experience.company} {...experience} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 relative hexagon-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-12 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-foreground">Skills</span>
              <span className="text-primary">.</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-4 max-w-3xl">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="px-6 py-3 bg-card border-2 border-border rounded-lg text-foreground font-medium hover:border-primary hover:shadow-primary transition-all duration-300 cursor-default animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-primary/20 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © 2025 FakeDev. Built with fake magic.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                GitHub
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                LinkedIn
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Twitter
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
