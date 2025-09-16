import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PlayCircle, CheckCircle, Clock, ArrowLeft } from "lucide-react";

interface SubjectLessonsProps {
  userClass: string;
  subdivision?: string;
  onBack: () => void;
}

export const SubjectLessons = ({ userClass, subdivision, onBack }: SubjectLessonsProps) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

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

  const getSubjectLessons = (subject: string) => {
    // Mock lessons - in real app, this would come from backend
    const baseLessons = [
      { 
        id: 1, 
        title: "Introduction to Basics", 
        duration: "15:30", 
        completed: true, 
        uploadedBy: "Ms. Sarah Johnson",
        uploadDate: "2024-01-15"
      },
      { 
        id: 2, 
        title: "Fundamental Concepts", 
        duration: "22:45", 
        completed: true,
        uploadedBy: "Ms. Sarah Johnson",
        uploadDate: "2024-01-18"
      },
      { 
        id: 3, 
        title: "Practical Applications", 
        duration: "18:20", 
        completed: false,
        uploadedBy: "Ms. Sarah Johnson",
        uploadDate: "2024-01-22"
      },
      { 
        id: 4, 
        title: "Advanced Topics", 
        duration: "25:15", 
        completed: false,
        uploadedBy: "Dr. Michael Chen",
        uploadDate: "2024-01-25"
      },
    ];
    return baseLessons;
  };

  const handleVideoComplete = (lessonId: number) => {
    // In real app, this would update progress and unlock next game level
    console.log(`Lesson ${lessonId} completed - unlocking next game level`);
  };

  if (selectedSubject) {
    const lessons = getSubjectLessons(selectedSubject);
    const completedLessons = lessons.filter(l => l.completed).length;
    const progress = (completedLessons / lessons.length) * 100;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={() => setSelectedSubject(null)}
            className="transition-smooth"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Subjects
          </Button>
          <Badge variant="secondary" className="gradient-primary text-white">
            {selectedSubject} - {userClass} Grade
          </Badge>
        </div>

        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">{selectedSubject} Video Lessons</CardTitle>
              <Badge variant="outline">{completedLessons}/{lessons.length} Completed</Badge>
            </div>
            <Progress value={progress} className="mt-2" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lessons.map((lesson) => (
                <Card 
                  key={lesson.id} 
                  className={`transition-smooth hover:shadow-card cursor-pointer ${
                    lesson.completed ? "border-success/30 bg-success/5" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {lesson.completed ? (
                          <CheckCircle className="w-8 h-8 text-success" />
                        ) : (
                          <PlayCircle className="w-8 h-8 text-primary" />
                        )}
                        <div>
                          <h4 className="font-semibold text-lg">{lesson.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {lesson.duration}
                            </div>
                            <span>by {lesson.uploadedBy}</span>
                            <span>{lesson.uploadDate}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {lesson.completed && (
                          <Badge variant="secondary" className="text-success">
                            Completed
                          </Badge>
                        )}
                        <Button 
                          variant={lesson.completed ? "outline" : "default"}
                          onClick={() => handleVideoComplete(lesson.id)}
                          className="transition-smooth"
                        >
                          {lesson.completed ? "Watch Again" : "Watch Now"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack} className="transition-smooth">
          ← Back to Dashboard
        </Button>
        <Badge variant="secondary" className="gradient-primary text-white">
          Video Lessons - {userClass} Grade
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => {
          const lessons = getSubjectLessons(subject);
          const completedLessons = lessons.filter(l => l.completed).length;
          const totalLessons = lessons.length;
          const progress = (completedLessons / totalLessons) * 100;

          return (
            <Card 
              key={subject} 
              className="shadow-card transition-smooth hover:shadow-elevated cursor-pointer"
              onClick={() => setSelectedSubject(subject)}
            >
              <CardHeader className="text-center">
                <PlayCircle className="w-12 h-12 mx-auto text-primary mb-2" />
                <CardTitle className="text-xl">{subject}</CardTitle>
                <CardDescription>
                  {totalLessons} video lessons available
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <Progress value={progress} className="mb-2" />
                    <p className="text-sm text-muted-foreground">
                      {completedLessons}/{totalLessons} lessons completed
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Recent upload:</span>
                      <span className="text-muted-foreground">2 days ago</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Next lesson:</span>
                      <span className="text-primary font-medium">
                        {completedLessons < totalLessons ? "Available" : "All completed"}
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full transition-smooth"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSubject(subject);
                    }}
                  >
                    View Lessons
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};