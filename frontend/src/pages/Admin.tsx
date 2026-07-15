import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, TrendingUp, Users, BookOpen, MessageSquare } from "lucide-react";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder authentication (in production, this would be proper auth)
    if (password === "admin123") {
      setIsAuthenticated(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-spiritual">
        <Card className="p-8 w-full max-w-md shadow-glow animate-fade-in">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="font-serif text-3xl font-bold mb-2">Admin Access</h1>
            <p className="text-muted-foreground">Enter password to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Demo password: admin123
          </p>
        </Card>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-spiritual">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="font-serif text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage Shlok Sutra content and analytics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 shadow-soft animate-fade-in-up">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">1,234</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-secondary rounded-lg flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">5,678</p>
                <p className="text-sm text-muted-foreground">Total Chats</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">700</p>
                <p className="text-sm text-muted-foreground">Total Shlokas</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-secondary rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">89%</p>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Management Sections */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 shadow-soft animate-fade-in-up">
            <h2 className="font-serif text-2xl font-semibold mb-4">Manage Daily Shloka</h2>
            <p className="text-muted-foreground mb-4">
              Update the daily shloka that appears on the homepage and daily shloka page
            </p>
            <Button className="w-full">Edit Daily Shloka</Button>
          </Card>

          <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
            <h2 className="font-serif text-2xl font-semibold mb-4">Shloka Database</h2>
            <p className="text-muted-foreground mb-4">
              Add, edit, or remove shlokas from the complete Bhagavad Gita database
            </p>
            <Button className="w-full">Manage Shlokas</Button>
          </Card>

          <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-serif text-2xl font-semibold mb-4">User Analytics</h2>
            <p className="text-muted-foreground mb-4">
              View detailed analytics about user engagement and popular topics
            </p>
            <Button className="w-full">View Analytics</Button>
          </Card>

          <Card className="p-6 shadow-soft animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            <h2 className="font-serif text-2xl font-semibold mb-4">AI Configuration</h2>
            <p className="text-muted-foreground mb-4">
              Configure AI model settings, prompts, and response parameters
            </p>
            <Button className="w-full">Configure AI</Button>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button
            variant="outline"
            onClick={() => setIsAuthenticated(false)}
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
