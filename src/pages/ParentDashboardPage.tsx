import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { StatCard } from "@/components/ui/stat-card";
import { 
  mockStudent, 
  mockProgressData, 
  mockTherapistNotes, 
  mockTasks,
  mockLearningDNA,
  mockSessions 
} from "@/lib/mockData";
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  FileText, 
  MessageSquare,
  Download,
  Brain,
  Target,
  Clock,
  Award,
  ChevronRight,
  Plus,
  CheckCircle2,
  Circle,
  AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
} from "recharts";

const statusIcons = {
  completed: CheckCircle2,
  'in-progress': Clock,
  pending: Circle,
};

const statusColors = {
  completed: "text-green-600 bg-green-50",
  'in-progress': "text-blue-600 bg-blue-50",
  pending: "text-muted-foreground bg-muted/30",
};

export default function ParentDashboardPage() {
  const avgAttention = Math.round(
    mockSessions.reduce((acc, s) => acc + s.attention, 0) / mockSessions.length
  );
  const avgEngagement = Math.round(
    mockSessions.reduce((acc, s) => acc + s.engagement, 0) / mockSessions.length
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 bg-primary text-primary-foreground text-3xl">
            <AvatarFallback>{mockStudent.avatar}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{mockStudent.name}'s Progress</h1>
            <p className="text-muted-foreground">
              {mockStudent.grade} • {mockStudent.learningProfile}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button asChild>
            <Link to="/learning-dna">
              <Brain className="h-4 w-4 mr-2" />
              View Full DNA
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Sessions"
          value={mockStudent.totalSessions}
          subtitle="Learning activities"
          icon={Target}
          variant="primary"
        />
        <StatCard
          title="Avg. Attention"
          value={`${avgAttention}%`}
          icon={Brain}
          trend="up"
          trendValue="+12% this month"
        />
        <StatCard
          title="Engagement"
          value={`${avgEngagement}%`}
          icon={TrendingUp}
          trend="up"
          trendValue="+8% this month"
        />
        <StatCard
          title="Learning Streak"
          value={`${mockStudent.currentStreak} days`}
          subtitle="Keep it up!"
          icon={Award}
          variant="accent"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="progress" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="progress" className="data-[state=active]:bg-card">
            <TrendingUp className="h-4 w-4 mr-2" />
            Progress
          </TabsTrigger>
          <TabsTrigger value="sessions" className="data-[state=active]:bg-card">
            <Calendar className="h-4 w-4 mr-2" />
            Sessions
          </TabsTrigger>
          <TabsTrigger value="notes" className="data-[state=active]:bg-card">
            <FileText className="h-4 w-4 mr-2" />
            Notes
          </TabsTrigger>
          <TabsTrigger value="tasks" className="data-[state=active]:bg-card">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Tasks
          </TabsTrigger>
        </TabsList>

        {/* Progress Tab */}
        <TabsContent value="progress" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Learning Progress Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockProgressData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Area 
                        type="monotone" 
                        dataKey="attention" 
                        stackId="1"
                        stroke="hsl(var(--chart-1))" 
                        fill="hsl(var(--chart-1))"
                        fillOpacity={0.3}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="engagement" 
                        stackId="2"
                        stroke="hsl(var(--chart-2))" 
                        fill="hsl(var(--chart-2))"
                        fillOpacity={0.3}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="focus" 
                        stackId="3"
                        stroke="hsl(var(--chart-3))" 
                        fill="hsl(var(--chart-3))"
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-green-50 border border-green-100">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-800">Improving</span>
                  </div>
                  <p className="text-sm text-green-700">Attention span increased by 15% over the past month</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-50 border border-blue-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Best Method</span>
                  </div>
                  <p className="text-sm text-blue-700">Story-based learning shows highest engagement (95%)</p>
                </div>
                <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    <span className="font-medium text-amber-800">Suggestion</span>
                  </div>
                  <p className="text-sm text-amber-700">Consider reducing audio-only sessions</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Personalized Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockLearningDNA.recommendations.slice(0, 3).map((rec, i) => (
                  <div key={i} className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <span className="text-primary font-bold text-sm">{i + 1}</span>
                    </div>
                    <p className="text-foreground text-sm">{rec}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sessions Tab */}
        <TabsContent value="sessions">
          <Card>
            <CardHeader>
              <CardTitle>Session History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockSessions.map((session) => (
                  <div 
                    key={session.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">{session.id}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{session.title}</p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {session.method.replace('-', ' ')} • {session.duration} min
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Attention</p>
                        <p className="font-semibold text-foreground">{session.attention}%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Engagement</p>
                        <p className="font-semibold text-foreground">{session.engagement}%</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Therapist Notes</CardTitle>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Note
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTherapistNotes.map((note) => (
                  <div key={note.id} className="p-4 rounded-xl border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">{note.author}</span>
                      <Badge variant="outline">{note.date}</Badge>
                    </div>
                    <p className="text-muted-foreground">{note.note}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Add a Note</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea placeholder="Write your observations about the child's progress..." rows={4} />
              <Button>
                <MessageSquare className="h-4 w-4 mr-2" />
                Save Note
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tasks Tab */}
        <TabsContent value="tasks">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Learning Tasks</CardTitle>
              <Button size="sm" asChild>
                <Link to="/specialist">
                  <Plus className="h-4 w-4 mr-2" />
                  Assign Task
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockTasks.map((task) => {
                  const StatusIcon = statusIcons[task.status as keyof typeof statusIcons];
                  const statusColor = statusColors[task.status as keyof typeof statusColors];
                  
                  return (
                    <div 
                      key={task.id}
                      className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${statusColor}`}>
                          <StatusIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{task.title}</p>
                          <p className="text-sm text-muted-foreground">Due: {task.dueDate}</p>
                        </div>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`capitalize ${
                          task.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
                          task.status === 'in-progress' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          'bg-muted text-muted-foreground'
                        }`}
                      >
                        {task.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
