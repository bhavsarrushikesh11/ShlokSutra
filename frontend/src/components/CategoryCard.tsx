import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  gradient?: string;
}

const CategoryCard = ({
  title,
  description,
  icon: Icon,
  href,
  gradient = "bg-gradient-primary",
}: CategoryCardProps) => {
  return (
    <Link to={href}>
      <Card className="group p-6 hover:shadow-glow transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 animate-scale-in">
        <div className={`w-12 h-12 rounded-lg ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          <Icon className="h-6 w-6 text-primary-foreground" />
        </div>
        <h3 className="font-serif text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </Card>
    </Link>
  );
};

export default CategoryCard;
