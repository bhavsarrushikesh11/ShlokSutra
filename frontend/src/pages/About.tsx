import { Card } from "@/components/ui/card";
import { Sparkles, Brain, Heart, Book } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-spiritual">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            About Shlok Sutra
          </h1>
          <p className="text-xl text-muted-foreground">
            Bridging Ancient Wisdom with Modern Technology
          </p>
        </div>

        <div className="space-y-8 animate-fade-in-up">
          <Card className="p-8 shadow-soft">
            <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Our Vision
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Shlok Sutra is born from the belief that the timeless wisdom of the Bhagavad Gita
              can guide us through modern challenges. We combine the power of artificial intelligence
              with the profound teachings of Lord Krishna to make spiritual guidance accessible to
              everyone, anytime, anywhere.
            </p>
          </Card>

          <Card className="p-8 shadow-soft">
            <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
              <Brain className="h-6 w-6 text-secondary" />
              How It Works
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Emotion Detection</h3>
                <p>Our AI analyzes the emotional tone of your queries to understand what you're going through.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Intent Recognition</h3>
                <p>We identify the underlying intent behind your questions to provide the most relevant guidance.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Contextual Wisdom</h3>
                <p>Based on your situation, we retrieve and explain the most appropriate shlokas from the Bhagavad Gita.</p>
              </div>
            </div>
          </Card>

          <Card className="p-8 shadow-soft">
            <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
              <Book className="h-6 w-6 text-primary" />
              The Bhagavad Gita
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Bhagavad Gita is a 700-verse Hindu scripture that is part of the epic Mahabharata.
              It is a conversation between Prince Arjuna and Lord Krishna, who serves as his charioteer.
              Set on the battlefield of Kurukshetra, the Gita addresses the moral and philosophical
              dilemmas faced by Arjuna.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The teachings cover a wide range of spiritual topics including dharma (duty), yoga,
              meditation, karma (action), and the nature of the self and reality. Its wisdom has
              guided millions of people for over 2,000 years and remains relevant today.
            </p>
          </Card>

          <Card className="p-8 shadow-soft">
            <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
              <Heart className="h-6 w-6 text-secondary" />
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We aim to make spiritual wisdom accessible, practical, and personalized. Whether you're
              facing stress, seeking purpose, or looking for daily inspiration, Shlok Sutra is here
              to illuminate your path with the eternal light of Krishna's teachings. Our goal is not
              to replace traditional spiritual practice, but to complement it with modern accessibility
              and personalization.
            </p>
          </Card>
        </div>

        <div className="mt-12 text-center p-8 bg-gradient-primary rounded-lg text-primary-foreground shadow-glow animate-fade-in-up">
          <h2 className="font-serif text-2xl font-semibold mb-3">
            Join Us on This Journey
          </h2>
          <p className="mb-6 opacity-90">
            Experience the transformative power of the Bhagavad Gita in your daily life
          </p>
          <a href="/chat">
            <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-background text-foreground hover:bg-background/90 h-10 px-6 py-2">
              Start Your Journey
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
