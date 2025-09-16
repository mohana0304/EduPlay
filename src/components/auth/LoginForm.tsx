import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, Users, BookOpen } from "lucide-react";

interface LoginFormProps {
  onLogin: (role: string, userData?: any) => void;
}

export const LoginForm = ({ onLogin }: LoginFormProps) => {
  const [studentData, setStudentData] = useState({
    email: "",
    password: "",
    name: "",
    class: "",
    subdivision: ""
  });
  
  const [teacherData, setTeacherData] = useState({
    email: "",
    password: "",
    name: ""
  });

  const [isSignup, setIsSignup] = useState(false);

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignup) {
      onLogin("student", studentData);
    } else {
      onLogin("student", { email: studentData.email });
    }
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignup) {
      onLogin("teacher", teacherData);
    } else {
      onLogin("teacher", { email: teacherData.email });
    }
  };

  const grades = [
    "6th", "7th", "8th", "9th", "10th", "11th", "12th"
  ];

  const subdivisions = [
    "Bio-Maths", "Computer-Maths", "Arts", "Pure Science"
  ];

  return (
    <div className="min-h-screen gradient-learning flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <GraduationCap className="w-16 h-16 mx-auto mb-4 text-primary animate-float" />
          <h1 className="text-4xl font-bold text-gradient-primary mb-2">EduPWA</h1>
          <p className="text-muted-foreground">Your Learning Journey Starts Here</p>
        </div>

        <Tabs defaultValue="student" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 shadow-card">
            <TabsTrigger value="student" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Student
            </TabsTrigger>
            <TabsTrigger value="teacher" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Teacher
            </TabsTrigger>
          </TabsList>

          <TabsContent value="student">
            <Card className="shadow-elevated transition-smooth hover:shadow-glow">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{isSignup ? "Student Signup" : "Student Login"}</CardTitle>
                <CardDescription>
                  {isSignup ? "Create your learning account" : "Continue your learning journey"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleStudentLogin} className="space-y-4">
                  {isSignup && (
                    <div>
                      <Label htmlFor="student-name">Full Name</Label>
                      <Input
                        id="student-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={studentData.name}
                        onChange={(e) => setStudentData({...studentData, name: e.target.value})}
                        required
                      />
                    </div>
                  )}
                  
                  <div>
                    <Label htmlFor="student-email">Email</Label>
                    <Input
                      id="student-email"
                      type="email"
                      placeholder="Enter your email"
                      value={studentData.email}
                      onChange={(e) => setStudentData({...studentData, email: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="student-password">Password</Label>
                    <Input
                      id="student-password"
                      type="password"
                      placeholder="Enter your password"
                      value={studentData.password}
                      onChange={(e) => setStudentData({...studentData, password: e.target.value})}
                      required
                    />
                  </div>
                  
                  {isSignup && (
                    <>
                      <div>
                        <Label htmlFor="student-class">Select Your Class</Label>
                        <Select 
                          value={studentData.class} 
                          onValueChange={(value) => setStudentData({...studentData, class: value, subdivision: ""})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Choose your class" />
                          </SelectTrigger>
                          <SelectContent>
                            {grades.map((grade) => (
                              <SelectItem key={grade} value={grade}>{grade} Grade</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {(studentData.class === "11th" || studentData.class === "12th") && (
                        <div>
                          <Label htmlFor="student-subdivision">Select Subdivision</Label>
                          <Select 
                            value={studentData.subdivision} 
                            onValueChange={(value) => setStudentData({...studentData, subdivision: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Choose your subdivision" />
                            </SelectTrigger>
                            <SelectContent>
                              {subdivisions.map((sub) => (
                                <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </>
                  )}
                  
                  <Button type="submit" className="w-full gradient-primary transition-bounce hover:shadow-glow">
                    {isSignup ? "Create Account" : "Sign In"}
                  </Button>
                </form>
                
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setIsSignup(!isSignup)}
                    className="text-primary hover:underline transition-smooth"
                  >
                    {isSignup ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="teacher">
            <Card className="shadow-elevated transition-smooth hover:shadow-glow">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{isSignup ? "Teacher Signup" : "Teacher Login"}</CardTitle>
                <CardDescription>
                  {isSignup ? "Join our teaching community" : "Access your classroom"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTeacherLogin} className="space-y-4">
                  {isSignup && (
                    <div>
                      <Label htmlFor="teacher-name">Full Name</Label>
                      <Input
                        id="teacher-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={teacherData.name}
                        onChange={(e) => setTeacherData({...teacherData, name: e.target.value})}
                        required
                      />
                    </div>
                  )}
                  
                  <div>
                    <Label htmlFor="teacher-email">Email</Label>
                    <Input
                      id="teacher-email"
                      type="email"
                      placeholder="Enter your email"
                      value={teacherData.email}
                      onChange={(e) => setTeacherData({...teacherData, email: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="teacher-password">Password</Label>
                    <Input
                      id="teacher-password"
                      type="password"
                      placeholder="Enter your password"
                      value={teacherData.password}
                      onChange={(e) => setTeacherData({...teacherData, password: e.target.value})}
                      required
                    />
                  </div>
                  
                  <Button type="submit" className="w-full gradient-secondary transition-bounce hover:shadow-glow">
                    {isSignup ? "Create Account" : "Sign In"}
                  </Button>
                </form>
                
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setIsSignup(!isSignup)}
                    className="text-secondary hover:underline transition-smooth"
                  >
                    {isSignup ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};