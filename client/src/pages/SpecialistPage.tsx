import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  mockStudent, 
  mockTasks, 
  mockTherapistNotes,
  pedagogyMethods 
} from "@/lib/mockData";
import { 
  UserCog, 
  Plus, 
  FileText, 
  Users, 
  Share2,
  MessageSquare,
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  Upload,
  Video,
  Presentation,
  Link as LinkIcon,
  Trash2,
  Edit,
  Send
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SpecialistPage() {
  const { toast } = useToast();
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskPedagogy, setTaskPedagogy] = useState("");
  const [newNote, setNewNote] = useState("");

  const handleCreateTask = () => {
    if (!taskTitle) {
      toast({
        title: "Task title required",
        description: "Please enter a title for the task.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Task Created",
      description: `"${taskTitle}" has been assigned to ${mockStudent.name}.`,
    });

    setTaskTitle("");
    setTaskDescription("");
    setTaskPedagogy("");
  };

  const handleShareNote = () => {
    if (!newNote) {
      toast({
        title: "Note required",
        description: "Please enter a note to share.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Note Shared",
      description: "Your note has been shared with the care team.",
    });

    setNewNote("");
  };

  const statusIcons = {
    completed: CheckCircle2,
    'in-progress': Clock,
    pending: Circle,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary text-primary-foreground">
            <UserCog className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Specialist Tools</h1>
            <p className="text-muted-foreground">
              Create content, assign tasks, and collaborate with the care team
            </p>
          </div>
        </div>
      </div>

      {/* Student Quick View */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14 bg-primary text-primary-foreground text-2xl">
                <AvatarFallback>{mockStudent.avatar}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-lg font-semibold text-foreground">{mockStudent.name}</h2>
                <p className="text-muted-foreground">{mockStudent.grade} • {mockStudent.learningProfile}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                {mockStudent.totalSessions} sessions
              </Badge>
              <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/30">
                {mockStudent.currentStreak} day streak
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="tasks" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="tasks" className="data-[state=active]:bg-card">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Assign Tasks
          </TabsTrigger>
          <TabsTrigger value="content" className="data-[state=active]:bg-card">
            <FileText className="h-4 w-4 mr-2" />
            Custom Content
          </TabsTrigger>
          <TabsTrigger value="collaborate" className="data-[state=active]:bg-card">
            <Users className="h-4 w-4 mr-2" />
            Collaboration
          </TabsTrigger>
          <TabsTrigger value="notes" className="data-[state=active]:bg-card">
            <MessageSquare className="h-4 w-4 mr-2" />
            Notes
          </TabsTrigger>
        </TabsList>

        {/* Tasks Tab */}
        <TabsContent value="tasks" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Create Task */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-primary" />
                  Create New Task
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="taskTitle">Task Title</Label>
                  <Input
                    id="taskTitle"
                    placeholder="e.g., Complete color matching worksheet"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taskDesc">Description</Label>
                  <Textarea
                    id="taskDesc"
                    placeholder="Describe the task and any specific instructions..."
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Learning Method</Label>
                    <Select value={taskPedagogy} onValueChange={setTaskPedagogy}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        {pedagogyMethods.map((method) => (
                          <SelectItem key={method.id} value={method.id}>
                            {method.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Input type="date" />
                  </div>
                </div>
                <Button onClick={handleCreateTask} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Assign Task
                </Button>
              </CardContent>
            </Card>

            {/* Existing Tasks */}
            <Card>
              <CardHeader>
                <CardTitle>Assigned Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockTasks.map((task) => {
                    const StatusIcon = statusIcons[task.status as keyof typeof statusIcons];
                    
                    return (
                      <div 
                        key={task.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/30 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <StatusIcon className={`h-5 w-5 ${
                            task.status === 'completed' ? 'text-green-600' :
                            task.status === 'in-progress' ? 'text-blue-600' :
                            'text-muted-foreground'
                          }`} />
                          <div>
                            <p className="font-medium text-foreground text-sm">{task.title}</p>
                            <p className="text-xs text-muted-foreground">Due: {task.dueDate}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Custom Content Tab */}
        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                Upload Custom Content
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                  { icon: FileText, label: "Document", desc: "PDF, Word, etc." },
                  { icon: Video, label: "Video", desc: "MP4, WebM, etc." },
                  { icon: Presentation, label: "Presentation", desc: "PPT, Slides" },
                  { icon: LinkIcon, label: "Link", desc: "External URL" },
                ].map((item, i) => (
                  <div 
                    key={i}
                    className="p-4 rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-pointer text-center"
                  >
                    <item.icon className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
              
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="font-medium text-foreground mb-1">Drop files here or click to upload</p>
                <p className="text-sm text-muted-foreground">Support for images, documents, videos up to 50MB</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Create Teaching Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Plan Title</Label>
                <Input placeholder="e.g., Week 3: Colors and Shapes" />
              </div>
              <div className="space-y-2">
                <Label>Description & Goals</Label>
                <Textarea placeholder="Outline the learning objectives and activities..." rows={4} />
              </div>
              <div className="space-y-2">
                <Label>Recommended Pedagogy Methods</Label>
                <div className="flex flex-wrap gap-2">
                  {pedagogyMethods.slice(0, 4).map((method) => (
                    <Badge 
                      key={method.id} 
                      variant="outline" 
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {method.name}
                    </Badge>
                  ))}
                </div>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Teaching Plan
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Collaboration Tab */}
        <TabsContent value="collaborate" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Care Team
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Dr. Sarah Chen", role: "Lead Therapist", status: "online" },
                    { name: "Maria Rodriguez", role: "Parent", status: "online" },
                    { name: "Dr. James Park", role: "Specialist", status: "offline" },
                  ].map((member, i) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${
                            member.status === 'online' ? 'bg-green-500' : 'bg-muted'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Invite Team Member
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="h-5 w-5 text-primary" />
                  Share Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Resource Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="note">Clinical Note</SelectItem>
                      <SelectItem value="plan">Teaching Plan</SelectItem>
                      <SelectItem value="report">Progress Report</SelectItem>
                      <SelectItem value="resource">Learning Resource</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Message</Label>
                  <Textarea placeholder="Add a message to your team..." rows={3} />
                </div>
                <div className="space-y-2">
                  <Label>Share With</Label>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="cursor-pointer">All Team Members</Badge>
                    <Badge variant="outline" className="cursor-pointer">Parents Only</Badge>
                    <Badge variant="outline" className="cursor-pointer">Therapists Only</Badge>
                  </div>
                </div>
                <Button className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Share with Team
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Shared Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                {mockTherapistNotes.map((note) => (
                  <div key={note.id} className="p-4 rounded-xl border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {note.author.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">{note.author}</span>
                      </div>
                      <Badge variant="outline">{note.date}</Badge>
                    </div>
                    <p className="text-muted-foreground">{note.note}</p>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4 border-t pt-4">
                <Label>Add New Note</Label>
                <Textarea 
                  placeholder="Write your clinical observations, recommendations, or updates..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  rows={4}
                />
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                      <Calendar className="h-3 w-3 mr-1" />
                      Today
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                      Clinical Note
                    </Badge>
                  </div>
                  <Button onClick={handleShareNote}>
                    <Send className="h-4 w-4 mr-2" />
                    Share Note
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
