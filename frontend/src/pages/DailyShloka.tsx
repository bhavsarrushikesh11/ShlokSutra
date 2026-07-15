import ShlokaCard from "@/components/ShlokaCard";
import { Button } from "@/components/ui/button";
import { Calendar, RefreshCw } from "lucide-react";

const DailyShloka = () => {
  // Sample daily shloka (in production, this would come from backend/API)
  const todayShloka = {
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    transliteration: "karmaṇy-evādhikāras te mā phaleṣhu kadāchana, mā karma-phala-hetur bhūr mā te saṅgo 'stvakarmaṇi",
    translation: "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions. Never consider yourself to be the cause of the results of your activities, nor be attached to inaction.",
    explanation: "This is one of the most famous verses of the Bhagavad Gita. Lord Krishna teaches Arjuna about karma yoga - the yoga of action. We should focus on doing our duty without worrying about success or failure. When we act without attachment to results, we remain balanced and peaceful regardless of outcomes.",
    chapter: 2,
    verse: 47,
  };

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-spiritual">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calendar className="h-6 w-6 text-primary" />
            <p className="text-muted-foreground">{currentDate}</p>
          </div>
          <h1 className="font-serif text-4xl font-bold mb-4">Today's Shloka</h1>
          <p className="text-muted-foreground">
            Reflect on this divine wisdom and let it guide your day
          </p>
        </div>

        <div className="mb-6 animate-fade-in-up">
          <ShlokaCard {...todayShloka} />
        </div>

        <div className="text-center space-y-4 animate-fade-in-up">
          <Button variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            View Previous Shlokas
          </Button>
          <p className="text-sm text-muted-foreground">
            Come back tomorrow for a new shloka
          </p>
        </div>

        {/* Reflection Section */}
        <div className="mt-12 p-6 bg-card rounded-lg border shadow-soft animate-fade-in-up">
          <h2 className="font-serif text-2xl font-semibold mb-4">Daily Reflection</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              <strong className="text-foreground">Morning Contemplation:</strong> As you begin your day,
              consider how you can apply this wisdom in your work and relationships.
            </p>
            <p>
              <strong className="text-foreground">Throughout the Day:</strong> Whenever you feel stressed
              about outcomes, remember to focus on your actions rather than results.
            </p>
            <p>
              <strong className="text-foreground">Evening Review:</strong> Reflect on moments when you
              successfully practiced detachment from results today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyShloka;
