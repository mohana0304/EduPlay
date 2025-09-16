import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  MessageCircle, 
  Upload, 
  Download,
  BarChart3,
  Video,
  Send
} from "lucide-react";

interface TeacherDashboardProps {
  userData: {
    name: string;
  };
  onLogout: () => void;
}

export const TeacherDashboard = ({ userData, onLogout }: TeacherDashboardProps) => {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const classes = [
    { id: "6th", name: "6th Grade", students: 28, avgPerformance: 78 },
    { id: "7th", name: "7th Grade", students: 32, avgPerformance: 82 },
    { id: "8th", name: "8th Grade", students: 25, avgPerformance: 75 },
    { id: "9th", name: "9th Grade", students: 30, avgPerformance: 80 },
    { id: "10th", name: "10th Grade", students: 27, avgPerformance: 85 },
    { id: "11th", name: "11th Grade", students: 35, avgPerformance: 88 },
    { id: "12th", name: "12th Grade", students: 24, avgPerformance: 90 },
  ];

  const students = [
    { id: 1, name: "John Doe", gameScore: 2450, lessonProgress: 85, lastActive: "2 hours ago" },
    { id: 2, name: "Jane Smith", gameScore: 2890, lessonProgress: 92, lastActive: "1 hour ago" },
    { id: 3, name: "Mike Johnson", gameScore: 1980, lessonProgress: 78, lastActive: "3 hours ago" },
    { id: 4, name: "Sarah Wilson", gameScore: 3120, lessonProgress: 95, lastActive: "30 min ago" },
  ];

  const handleClassSelect = (classId: string) => {
    setSelectedClass(classId);
  };

  const handleSendMessage = () => {
    // Handle message sending logic here
    setMessage("");
  };

  const renderClassDashboard = () => {
    const currentClass = classes.find(c => c.id === selectedClass);
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setSelectedClass(null)}
            className="transition-smooth"
          >
            ← Back to All Classes
          </Button>
          <Badge variant="secondary" className="gradient-primary text-white text-lg px-4 py-2">
            {currentClass?.name}
          </Badge>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="chat">Chat</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="shadow-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{currentClass?.students}</div>
                  <p className="text-xs text-muted-foreground">Active learners</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{currentClass?.avgPerformance}%</div>
                  <p className="text-xs text-muted-foreground">Class average</p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Today</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">22</div>
                  <p className="text-xs text-muted-foreground">Students online</p>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Class Performance Overview</CardTitle>
                <CardDescription>Student progress and engagement metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">Last active: {student.lastActive}</p>
                      </div>
                      <div className="flex gap-4 text-sm">
                        <div className="text-center">
                          <p className="font-medium">{student.gameScore}</p>
                          <p className="text-muted-foreground">Game Score</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium">{student.lessonProgress}%</p>
                          <p className="text-muted-foreground">Lessons</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Student Management</CardTitle>
                <CardDescription>View and manage individual student progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.map((student) => (
                    <Card key={student.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{student.name}</h4>
                          <p className="text-sm text-muted-foreground">Performance Details</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">View Profile</Button>
                          <Button variant="outline" size="sm">Send Message</Button>
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="font-medium">Game Score: {student.gameScore}</p>
                        </div>
                        <div>
                          <p className="font-medium">Lesson Progress: {student.lessonProgress}%</p>
                        </div>
                        <div>
                          <p className="font-medium">Last Active: {student.lastActive}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                <Button className="w-full mt-4 gradient-primary">
                  <Download className="w-4 h-4 mr-2" />
                  Download Class Report
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Upload Lesson Content</CardTitle>
                <CardDescription>Add new video lessons for your students</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="lesson-title">Lesson Title</Label>
                  <Input id="lesson-title" placeholder="Enter lesson title" />
                </div>
                <div>
                  <Label htmlFor="lesson-subject">Subject</Label>
                  <Input id="lesson-subject" placeholder="Enter subject" />
                </div>
                <div>
                  <Label htmlFor="lesson-description">Description</Label>
                  <Textarea id="lesson-description" placeholder="Enter lesson description" />
                </div>
                <div>
                  <Label htmlFor="lesson-video">Video File</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Video className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">MP4, MOV, AVI up to 500MB</p>
                    <Button variant="outline" className="mt-4">
                      <Upload className="w-4 h-4 mr-2" />
                      Choose File
                    </Button>
                  </div>
                </div>
                <Button className="w-full gradient-secondary">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Lesson
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Broadcast Message</CardTitle>
                  <CardDescription>Send a message to all students in this class</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Type your message to the class..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[120px]"
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    className="w-full gradient-primary"
                    disabled={!message.trim()}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send to Class
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Recent Messages</CardTitle>
                  <CardDescription>Latest communications with students</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-medium text-sm">John Doe</p>
                      <p className="text-sm">"Can you explain the math problem from today's lesson?"</p>
                      <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="font-medium text-sm">Jane Smith</p>
                      <p className="text-sm">"Thank you for the extra practice materials!"</p>
                      <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    View All Messages
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  if (selectedClass) {
    return (
      <div className="min-h-screen gradient-learning p-4">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gradient-primary">Teacher Dashboard</h1>
              <p className="text-muted-foreground mt-1">Welcome back, {userData.name}</p>
            </div>
            <Button variant="outline" onClick={onLogout}>Logout</Button>
          </header>
          {renderClassDashboard()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-learning p-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gradient-primary">Teacher Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, {userData.name}</p>
          </div>
          <Button variant="outline" onClick={onLogout}>Logout</Button>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {classes.map((classInfo) => (
            <Card
              key={classInfo.id}
              className="shadow-card transition-all duration-300 cursor-pointer hover:shadow-elevated hover:scale-105"
              onClick={() => handleClassSelect(classInfo.id)}
            >
              <CardHeader className="text-center">
                <BookOpen className="w-12 h-12 mx-auto text-primary mb-2" />
                <CardTitle className="text-xl">{classInfo.name}</CardTitle>
                <CardDescription>Manage your classroom</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Students:</span>
                    <Badge variant="secondary">{classInfo.students}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Avg Performance:</span>
                    <Badge variant="secondary">{classInfo.avgPerformance}%</Badge>
                  </div>
                </div>
                <Button className="w-full mt-4 gradient-primary">
                  Manage Class
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common teaching tasks and tools</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <Upload className="w-6 h-6 mb-2" />
                Upload Content
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <MessageCircle className="w-6 h-6 mb-2" />
                Send Message
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <Download className="w-6 h-6 mb-2" />
                Download Reports
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};