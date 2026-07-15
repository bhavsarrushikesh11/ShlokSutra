import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Share2, Heart } from "lucide-react";
import { useState } from "react";

interface ShlokaCardProps {
  sanskrit: string;
  transliteration: string;
  translation: string;
  explanation: string;
  chapter?: number;
  verse?: number;
}

const ShlokaCard = ({
  sanskrit,
  transliteration,
  translation,
  explanation,
  chapter,
  verse,
}: ShlokaCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Bhagavad Gita ${chapter}:${verse}`,
          text: `${sanskrit}\n\n${translation}`,
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    }
  };

  return (
    <Card className="p-6 shadow-glow hover:shadow-xl transition-shadow duration-300 animate-fade-in">
      {chapter && verse && (
        <div className="text-sm text-muted-foreground mb-3">
          Chapter {chapter}, Verse {verse}
        </div>
      )}

      <div className="space-y-4">
        <div className="p-4 bg-gradient-spiritual rounded-lg">
          <p className="font-serif text-lg text-center text-foreground leading-relaxed">
            {sanskrit}
          </p>
        </div>

        <div className="text-sm text-muted-foreground italic text-center">
          {transliteration}
        </div>

        <div className="border-l-4 border-primary pl-4">
          <p className="font-medium text-foreground">{translation}</p>
        </div>

        <div className="text-sm text-muted-foreground leading-relaxed">
          <p className="font-semibold mb-2 text-foreground">Explanation:</p>
          {explanation}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsFavorite(!isFavorite)}
            className={isFavorite ? "text-primary" : ""}
          >
            <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleShare}>
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default ShlokaCard;
