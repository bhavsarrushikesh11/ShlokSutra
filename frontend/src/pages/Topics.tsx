import CategoryCard from "@/components/CategoryCard";
import {
  Brain,
  Heart,
  Shield,
  Sparkles,
  Target,
  Zap,
  Sun,
  Moon,
  Wind,
  Flame,
} from "lucide-react";

const Topics = () => {
  const categories = [
    {
      title: "Stress & Anxiety",
      description: "Find peace and calm through ancient wisdom",
      icon: Brain,
      href: "/topics/stress",
      gradient: "bg-gradient-primary",
    },
    {
      title: "Duty & Purpose",
      description: "Discover your dharma and life's calling",
      icon: Target,
      href: "/topics/duty",
      gradient: "bg-gradient-secondary",
    },
    {
      title: "Fear & Courage",
      description: "Overcome fear with spiritual strength",
      icon: Shield,
      href: "/topics/fear",
      gradient: "bg-gradient-primary",
    },
    {
      title: "Love & Compassion",
      description: "Cultivate unconditional love and kindness",
      icon: Heart,
      href: "/topics/love",
      gradient: "bg-gradient-secondary",
    },
    {
      title: "Motivation",
      description: "Ignite your inner fire and determination",
      icon: Flame,
      href: "/topics/motivation",
      gradient: "bg-gradient-primary",
    },
    {
      title: "Peace & Serenity",
      description: "Achieve inner tranquility and balance",
      icon: Wind,
      href: "/topics/peace",
      gradient: "bg-gradient-secondary",
    },
    {
      title: "Wisdom",
      description: "Gain profound insights and understanding",
      icon: Sparkles,
      href: "/topics/wisdom",
      gradient: "bg-gradient-primary",
    },
    {
      title: "Action & Karma",
      description: "Learn the art of selfless action",
      icon: Zap,
      href: "/topics/karma",
      gradient: "bg-gradient-secondary",
    },
    {
      title: "Light & Darkness",
      description: "Navigate between ignorance and enlightenment",
      icon: Sun,
      href: "/topics/light",
      gradient: "bg-gradient-primary",
    },
    {
      title: "Meditation",
      description: "Master the practice of mindful awareness",
      icon: Moon,
      href: "/topics/meditation",
      gradient: "bg-gradient-secondary",
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-spiritual">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Explore Topics
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse wisdom from the Bhagavad Gita organized by themes that matter to you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={category.title}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CategoryCard {...category} />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center p-8 bg-card rounded-lg border shadow-soft animate-fade-in-up">
          <h2 className="font-serif text-2xl font-semibold mb-3">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-muted-foreground mb-6">
            Chat with Krishna directly and describe your situation for personalized guidance
          </p>
          <a href="/chat">
            <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2">
              Start Conversation
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topics;
