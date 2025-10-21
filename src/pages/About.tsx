import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import profileImage from "@/assets/Anonymous PFP.jpeg";

const About = () => {
  const skills = [
    "Responsive Design",
    "UI/UX Expertise",
    "HTML5/CSS3 Mastery",
    "JavaScript Proficiency",
    "Design Tools Mastery",
    "Collaborative Team Player",
    "Problem Solving",
    "Keeping Abreast of Trends",
    "Attention to Detail",
    "React & TypeScript",
    "Node.js & Express",
    "Database Management"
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
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
              <span className="text-foreground">About me</span>
              <span className="text-primary">.</span>
            </h1>
            <div className="border-l-4 border-primary pl-6 py-2">
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed">
                Developing beautiful and functional websites is what I love doing, and that's why I give my all in every new challenge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stack & Special Place Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* My Stack */}
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                <span className="text-foreground">My Stack</span>
                <span className="text-primary">.</span>
              </h2>
              <div className="bg-card/80 backdrop-blur-sm border-2 border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300">
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="px-4 py-2 text-sm border-2 border-border hover:border-primary hover:shadow-neon transition-all duration-300 animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <span className="text-primary mr-2">★</span>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* My Special Place */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                <span className="text-foreground">My Special Place</span>
                <span className="text-primary">.</span>
              </h2>
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/30 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
                <div className="relative overflow-hidden rounded-2xl border-2 border-border group-hover:border-primary transition-all duration-300">
                  <img
                    src={profileImage}
                    alt="Special Place"
                    className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Story Section */}
      <section className="py-20 relative hexagon-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="text-foreground">My Story</span>
              <span className="text-primary">.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                My journey as a full-stack developer started back in 2010, working as a freelancer for clients all over the world for several years.
              </p>
              
              <p>
                After being on my own for a while, I decided to enter the corporate world, and I started working as a software developer at <span className="text-primary font-semibold">Webflow</span>, the same platform I was using with my freelance clients.
              </p>
              
              <p>
                After some exciting months of work at Webflow, I decided to transition to <span className="text-primary font-semibold">Stripe</span>, where I returned to what I love: full-stack development.
              </p>
              
              <p>
                My success quickly compounded and I started receiving job offers from the biggest names in the industry.
              </p>
              
              <p>
                All these opportunities led me to travel the world. Eventually, however, I decided to settle down for a more calm and simple routine, and I'm now working at <span className="text-primary font-semibold">FakeCorp</span>. And you know what? I love what I do! 💚
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative neon-line">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Let's create something amazing together
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="hero" size="lg">
                Get In Touch
              </Button>
              <Button variant="outline" size="lg">
                View My Work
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

export default About;
