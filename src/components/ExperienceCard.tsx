interface ExperienceCardProps {
  company: string;
  role: string;
  period: string;
  description: string;
  index: number;
}

const ExperienceCard = ({ company, role, period, description, index }: ExperienceCardProps) => {
  return (
    <div 
      className="relative pl-8 pb-8 border-l-2 border-primary/50 last:pb-0 animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-neon animate-pulse" />
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h3 className="text-lg font-bold text-foreground">{role}</h3>
            <p className="text-sm text-primary font-semibold">{company}</p>
          </div>
          <span className="text-sm text-muted-foreground">{period}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default ExperienceCard;
