import Navigation from "@/components/Navigation";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import projectTaskflow from "@/assets/project-taskflow.jpg";
import projectEcocart from "@/assets/project-ecocart.jpg";
import projectEventplanner from "@/assets/project-eventplanner.jpg";
import projectFoodiefinder from "@/assets/project-foodiefinder.jpg";

const Projects = () => {
  const projects = [
    {
      title: "FoodieFinder",
      description: "Modern-looking restaurant discovery platform featuring real-time search, reviews, and ratings.",
      image: projectFoodiefinder,
    },
    {
      title: "EventPlanner",
      description: "Event planning web application, enabling users to organise and manage events effortlessly.",
      image: projectEventplanner,
    },
    {
      title: "EcoCart",
      description: "E-commerce platform promoting eco-friendly products with payment integration.",
      image: projectEcocart,
    },
    {
      title: "TaskFlow",
      description: "Task management system with drag-and-drop, real-time collaboration, and responsive layout.",
      image: projectTaskflow,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 hexagon-pattern">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl animate-slide-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="text-foreground">My </span>
              <span className="text-primary">Best</span>
              <span className="text-foreground"> Creations</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Designing and Developing Robust and Stylish Web Applications for a Decade and Counting
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative hexagon-pattern neon-line">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Interested in working together?
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="hero" size="lg">
                Get In Touch
              </Button>
              <Button variant="outline" size="lg">
                Browse Projects
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-primary/20 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © 2025 FakeDev. Built with passion and green energy.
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

export default Projects;
