import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, CheckCircle, Play, Star } from "lucide-react";

interface SubjectGamesProps {
  userClass: string;
  subdivision?: string;
  onBack: () => void;
}

export const SubjectGames = ({ userClass, subdivision, onBack }: SubjectGamesProps) => {
  // Subject mapping based on class and subdivision
  const getSubjects = () => {
    const baseSubjects = ["Mathematics", "Science", "English", "Social Studies"];
    
    if (userClass === "11th" || userClass === "12th") {
      switch (subdivision) {
        case "Bio-Maths":
          return ["Mathematics", "Physics", "Chemistry", "Biology"];
        case "Computer-Maths":
          return ["Mathematics", "Physics", "Chemistry", "Computer Science"];
        case "Arts":
          return ["English", "History", "Geography", "Political Science"];
        case "Pure Science":
          return ["Mathematics", "Physics", "Chemistry", "Biology"];
        default:
          return baseSubjects;
      }
    }
    
    return baseSubjects;
  };

  const subjects = getSubjects();

  const getGameLevels = (subject: string) => {
    // Mock game levels - in real app, this would come from backend
    const levels = [
      { id: 1, name: "Basic Concepts", isUnlocked: true, completed: true, stars: 3 },
      { id: 2, name: "Intermediate", isUnlocked: true, completed: false, stars: 0 },
      { id: 3, name: "Advanced", isUnlocked: false, completed: false, stars: 0 },
      { id: 4, name: "Expert", isUnlocked: false, completed: false, stars: 0 },
      { id: 5, name: "Master", isUnlocked: false, completed: false, stars: 0 },
    ];
    return levels;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack} className="transition-smooth">
          ← Back to Dashboard
        </Button>
        <Badge variant="secondary" className="gradient-primary text-white">
          STEM Games - {userClass} Grade
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {subjects.map((subject) => {
          const levels = getGameLevels(subject);
          const completedLevels = levels.filter(l => l.completed).length;
          const totalLevels = levels.length;
          const progress = (completedLevels / totalLevels) * 100;

          return (
            <Card key={subject} className="shadow-card transition-smooth hover:shadow-elevated">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{subject} Games</CardTitle>
                  <Badge variant="outline">{completedLevels}/{totalLevels} Levels</Badge>
                </div>
                <CardDescription>Interactive learning games for {subject}</CardDescription>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {levels.map((level) => (
                    <div 
                      key={level.id}
                      className={`flex items-center justify-between p-3 rounded-lg border transition-smooth ${
                        level.isUnlocked 
                          ? "bg-background hover:bg-muted cursor-pointer" 
                          : "bg-muted/50 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {level.completed ? (
                          <CheckCircle className="w-5 h-5 text-success" />
                        ) : level.isUnlocked ? (
                          <Play className="w-5 h-5 text-primary" />
                        ) : (
                          <Lock className="w-5 h-5 text-muted-foreground" />
                        )}
                        <span className={`font-medium ${!level.isUnlocked ? "text-muted-foreground" : ""}`}>
                          {level.name}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {level.completed && (
                          <div className="flex items-center gap-1">
                            {[...Array(3)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${
                                  i < level.stars ? "text-warning fill-warning" : "text-muted-foreground"
                                }`} 
                              />
                            ))}
                          </div>
                        )}
                        
                        <Button 
                          size="sm" 
                          variant={level.completed ? "outline" : "default"}
                          disabled={!level.isUnlocked}
                          className="transition-smooth"
                        >
                          {level.completed ? "Replay" : level.isUnlocked ? "Play" : "Locked"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};