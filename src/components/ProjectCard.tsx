import { Card } from "@/components/ui/card";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  index: number;
}

const ProjectCard = ({ title, description, image, index }: ProjectCardProps) => {
  return (
    <Card 
      className="group relative overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-neon cursor-pointer animate-slide-up bg-card/80 backdrop-blur-sm"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 transition-all duration-300 pointer-events-none shadow-inner" />
    </Card>
  );
};

export default ProjectCard;
