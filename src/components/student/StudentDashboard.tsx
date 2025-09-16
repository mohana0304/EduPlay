import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Lock, CheckCircle, BookOpen, Trophy, MessageCircle, Gamepad2, Play, Star } from "lucide-react";
import { SubjectGames } from "./SubjectGames";
import { SubjectLessons } from "./SubjectLessons";

interface StudentDashboardProps {
  userData: {
    name: string;
    class: string;
    subdivision?: string;
  };
  onLogout: () => void;
}

export const StudentDashboard = ({ userData, onLogout }: StudentDashboardProps) => {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<"dashboard" | "games" | "lessons" | "scores">("dashboard");

  const grades = [
    { id: "6th", name: "6th Grade", isUnlocked: userData.class === "6th", progress: userData.class === "6th" ? 65 : 0 },
    { id: "7th", name: "7th Grade", isUnlocked: userData.class === "7th", progress: userData.class === "7th" ? 45 : 0 },
    { id: "8th", name: "8th Grade", isUnlocked: userData.class === "8th", progress: userData.class === "8th" ? 30 : 0 },
    { id: "9th", name: "9th Grade", isUnlocked: userData.class === "9th", progress: userData.class === "9th" ? 20 : 0 },
    { id: "10th", name: "10th Grade", isUnlocked: userData.class === "10th", progress: userData.class === "10th" ? 75 : 0 },
    { id: "11th", name: "11th Grade", isUnlocked: userData.class === "11th", progress: userData.class === "11th" ? 55 : 0 },
    { id: "12th", name: "12th Grade", isUnlocked: userData.class === "12th", progress: userData.class === "12th" ? 40 : 0 },
  ];

  const subdivisions = [
    { id: "bio-maths", name: "Bio-Maths", isUnlocked: userData.subdivision === "Bio-Maths" },
    { id: "computer-maths", name: "Computer-Maths", isUnlocked: userData.subdivision === "Computer-Maths" },
    { id: "arts", name: "Arts", isUnlocked: userData.subdivision === "Arts" },
    { id: "pure-science", name: "Pure Science", isUnlocked: userData.subdivision === "Pure Science" },
  ];

  const handleClassSelect = (classId: string) => {
    const grade = grades.find(g => g.id === classId);
    if (grade?.isUnlocked) {
      setSelectedClass(classId);
    }
  };

  const renderClassHomepage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setSelectedClass(null)}
          className="transition-smooth"
        >
          ← Back to Classes
        </Button>
        <Badge variant="secondary" className="gradient-primary text-white">
          {selectedClass} Grade {userData.subdivision && `- ${userData.subdivision}`}
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Games Section */}
        <Card className="shadow-card transition-smooth hover:shadow-elevated cursor-pointer">
          <CardHeader className="text-center">
            <Gamepad2 className="w-12 h-12 mx-auto text-primary mb-2" />
            <CardTitle className="text-lg">STEM Games</CardTitle>
            <CardDescription>Subject-based interactive games</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Mathematics</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-warning fill-warning" />
                  <span className="text-xs">3/5 levels</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Science</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-warning fill-warning" />
                  <span className="text-xs">2/5 levels</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-sm">English</span>
                <div className="flex items-center gap-1">
                  <Lock className="w-4 h-4" />
                  <span className="text-xs">0/5 levels</span>
                </div>
              </div>
            </div>
            <Button 
              className="w-full mt-4 gradient-primary"
              onClick={() => setCurrentView("games")}
            >
              Play Games
            </Button>
          </CardContent>
        </Card>

        {/* Lessons Section */}
        <Card className="shadow-card transition-smooth hover:shadow-elevated cursor-pointer">
          <CardHeader className="text-center">
            <BookOpen className="w-12 h-12 mx-auto text-secondary mb-2" />
            <CardTitle className="text-lg">Video Lessons</CardTitle>
            <CardDescription>Subject-wise video content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Mathematics</span>
                <div className="flex items-center gap-1">
                  <Progress value={75} className="w-16" />
                  <span className="text-xs">3/4</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Science</span>
                <div className="flex items-center gap-1">
                  <Progress value={50} className="w-16" />
                  <span className="text-xs">2/4</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">English</span>
                <div className="flex items-center gap-1">
                  <Progress value={100} className="w-16" />
                  <span className="text-xs">4/4</span>
                </div>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => setCurrentView("lessons")}
            >
              View Lessons
            </Button>
          </CardContent>
        </Card>

        {/* Scores Section */}
        <Card className="shadow-card transition-smooth hover:shadow-elevated cursor-pointer">
          <CardHeader className="text-center">
            <Trophy className="w-12 h-12 mx-auto text-warning mb-2" />
            <CardTitle className="text-lg">My Scores</CardTitle>
            <CardDescription>Track your progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Game Score</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-warning" />
                  <span className="font-semibold">2,450</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Lesson Score</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-warning" />
                  <span className="font-semibold">1,890</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Rank</span>
                <Badge variant="secondary">#12</Badge>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => setCurrentView('scores')}
            >
              View Details
            </Button>
          </CardContent>
        </Card>

        {/* Chat Section */}
        <Card className="shadow-card transition-smooth hover:shadow-elevated cursor-pointer">
          <CardHeader className="text-center">
            <MessageCircle className="w-12 h-12 mx-auto text-accent mb-2" />
            <CardTitle className="text-lg">Chat Board</CardTitle>
            <CardDescription>Connect with your teacher</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">
                Recent messages from your teacher and classmates
              </div>
              <div className="bg-muted rounded-lg p-3">
                <p className="text-sm">"Great work on the math assignment!"</p>
                <p className="text-xs text-muted-foreground mt-1">- Teacher, 2 hours ago</p>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">Open Chat</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  if (selectedClass) {
    return (
      <div className="min-h-screen gradient-learning p-4">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gradient-primary">Welcome back, {userData.name}!</h1>
              <p className="text-muted-foreground mt-1">Ready to continue learning?</p>
            </div>
            <Button variant="outline" onClick={onLogout}>Logout</Button>
          </header>
          
          {currentView === "games" ? (
            <SubjectGames 
              userClass={selectedClass} 
              subdivision={userData.subdivision}
              onBack={() => setCurrentView("dashboard")}
            />
          ) : currentView === "lessons" ? (
            <SubjectLessons 
              userClass={selectedClass} 
              subdivision={userData.subdivision}
              onBack={() => setCurrentView("dashboard")}
            />
          ) : currentView === "scores" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Button variant="outline" onClick={() => setCurrentView("dashboard")} className="transition-smooth">
                  ← Back to Dashboard
                </Button>
                <Badge variant="secondary" className="gradient-primary text-white">
                  Detailed Scores - {selectedClass} Grade
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {["Mathematics", "Science", "English", "Social Studies"].map((subject) => (
                  <Card key={subject} className="shadow-card">
                    <CardHeader>
                      <CardTitle className="text-lg">{subject}</CardTitle>
                      <CardDescription>Performance breakdown</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Game Levels</span>
                          <span className="font-medium">3/5 completed</span>
                        </div>
                        <Progress value={60} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Video Lessons</span>
                          <span className="font-medium">4/4 watched</span>
                        </div>
                        <Progress value={100} className="h-2" />
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm font-medium">Total Stars</span>
                        <div className="flex items-center gap-1">
                          {[...Array(3)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-warning fill-warning" />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            renderClassHomepage()
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-learning p-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gradient-primary">Welcome, {userData.name}!</h1>
            <p className="text-muted-foreground mt-1">Select your class to start learning</p>
          </div>
          <Button variant="outline" onClick={onLogout}>Logout</Button>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {grades.map((grade) => (
            <Card
              key={grade.id}
              className={`shadow-card transition-all duration-300 cursor-pointer ${
                grade.isUnlocked
                  ? "hover:shadow-elevated hover:scale-105"
                  : "opacity-50 cursor-not-allowed"
              } ${grade.id === userData.class ? "border-gradient-primary shadow-glow" : ""}`}
              onClick={() => handleClassSelect(grade.id)}
            >
              <CardHeader className="text-center">
                <div className="relative">
                  {grade.isUnlocked ? (
                    grade.progress === 100 ? (
                      <CheckCircle className="w-12 h-12 mx-auto text-success mb-2" />
                    ) : (
                      <BookOpen className="w-12 h-12 mx-auto text-primary mb-2" />
                    )
                  ) : (
                    <Lock className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                  )}
                  {grade.id === userData.class && (
                    <Badge className="absolute -top-2 -right-2 gradient-primary">Current</Badge>
                  )}
                </div>
                <CardTitle className="text-xl">{grade.name}</CardTitle>
                <CardDescription>
                  {grade.isUnlocked
                    ? grade.progress === 100
                      ? "Completed"
                      : "In Progress"
                    : "Locked"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={grade.progress} className="mb-4" />
                <p className="text-sm text-center text-muted-foreground">
                  {grade.progress}% Complete
                </p>

                {/* Show subdivisions for 11th and 12th */}
                {(grade.id === "11th" || grade.id === "12th") && grade.isUnlocked && (
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-medium">Subdivisions:</p>
                    {subdivisions.map((sub) => (
                      <div
                        key={sub.id}
                        className={`flex items-center justify-between p-2 rounded-md ${
                          sub.isUnlocked ? "bg-success/10" : "bg-muted"
                        }`}
                      >
                        <span className="text-xs">{sub.name}</span>
                        {sub.isUnlocked ? (
                          <CheckCircle className="w-3 h-3 text-success" />
                        ) : (
                          <Lock className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};