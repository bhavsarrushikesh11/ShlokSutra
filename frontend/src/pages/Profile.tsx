import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Heart, BookMarked, User, Settings } from "lucide-react";
import ShlokaCard from "@/components/ShlokaCard";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const [userName, setUserName] = useState("Spiritual Seeker");
  const [notes, setNotes] = useState("");
  const { toast } = useToast();

  // Sample favorite shlokas (in production, this would come from backend)
  const favoriteShlokas = [
    {
      sanskrit: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥",
      transliteration: "yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya, siddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga uchyate",
      translation: "Perform your duty equipoised, O Arjuna, abandoning all attachment to success or failure. Such equanimity is called Yoga.",
      explanation: "This verse teaches us the essence of Karma Yoga - performing actions with a balanced mind, without being attached to outcomes.",
      chapter: 2,
      verse: 48,
    },
  ];

  const handleSaveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your preferences have been saved successfully.",
    });
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-spiritual">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Your Profile
          </h1>
          <p className="text-xl text-muted-foreground">
            Personalize your spiritual journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Settings */}
          <Card className="p-6 shadow-soft animate-fade-in-up md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold">Profile</h2>
                <p className="text-sm text-muted-foreground">Your information</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Personal Notes
                </label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Reflections, goals, or personal insights..."
                  rows={4}
                />
              </div>

              <Button onClick={handleSaveProfile} className="w-full gap-2">
                <Settings className="h-4 w-4" />
                Save Changes
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 pt-6 border-t space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Favorite Shlokas</span>
                <span className="font-semibold">{favoriteShlokas.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Days Active</span>
                <span className="font-semibold">7</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Chats</span>
                <span className="font-semibold">23</span>
              </div>
            </div>
          </Card>

          {/* Favorites Section */}
          <div className="md:col-span-2 space-y-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <Card className="p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-6">
                <Heart className="h-6 w-6 text-primary fill-current" />
                <h2 className="font-serif text-2xl font-semibold">Favorite Shlokas</h2>
              </div>

              {favoriteShlokas.length > 0 ? (
                <div className="space-y-4">
                  {favoriteShlokas.map((shloka, index) => (
                    <ShlokaCard key={index} {...shloka} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <BookMarked className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No favorite shlokas yet</p>
                  <p className="text-sm mt-2">
                    Click the heart icon on any shloka to save it here
                  </p>
                </div>
              )}
            </Card>

            {/* Recent Activity */}
            <Card className="p-6 shadow-soft">
              <h2 className="font-serif text-2xl font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <p className="text-sm font-medium">Completed daily shloka reading</p>
                    <p className="text-xs text-muted-foreground">Today at 9:15 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                  <div className="w-2 h-2 bg-secondary rounded-full mt-2" />
                  <div>
                    <p className="text-sm font-medium">Asked about handling stress</p>
                    <p className="text-xs text-muted-foreground">Yesterday at 6:30 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <p className="text-sm font-medium">Explored Karma Yoga topic</p>
                    <p className="text-xs text-muted-foreground">2 days ago</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
