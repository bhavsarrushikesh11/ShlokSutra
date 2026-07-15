import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MessageCircle, Sparkles, Book, Heart } from "lucide-react";
import heroImage from "@/assets/hero-krishna.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-foreground">
            Welcome to{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Shlok Sutra
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover timeless wisdom from the Bhagavad Gita through AI-powered spiritual guidance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/chat">
              <Button size="lg" className="gap-2 shadow-glow animate-glow-pulse">
                <MessageCircle className="h-5 w-5" />
                Start Chat with Krishna
              </Button>
            </Link>
            <Link to="/daily-shloka">
              <Button size="lg" variant="secondary" className="gap-2">
                <Book className="h-5 w-5" />
                Daily Shloka
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-spiritual">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-serif text-4xl font-bold text-center mb-12 animate-fade-in">
            How Shlok Sutra Helps You
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 animate-fade-in-up">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">AI-Powered Guidance</h3>
              <p className="text-muted-foreground">
                Our AI understands your emotions and intent to provide personalized spiritual advice
              </p>
            </div>

            <div className="text-center p-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Book className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Ancient Wisdom</h3>
              <p className="text-muted-foreground">
                Access authentic shlokas from the Bhagavad Gita with explanations and context
              </p>
            </div>

            <div className="text-center p-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Daily Inspiration</h3>
              <p className="text-muted-foreground">
                Receive a new shloka every day for continuous spiritual growth and reflection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-bold mb-6 animate-fade-in">
            Begin Your Spiritual Journey Today
          </h2>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
            Whether you seek peace, guidance, or wisdom, Shlok Sutra is here to illuminate your path
          </p>
          <Link to="/chat">
            <Button size="lg" className="gap-2 shadow-glow">
              <MessageCircle className="h-5 w-5" />
              Chat with Krishna Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
