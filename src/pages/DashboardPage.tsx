import { StatCard } from "@/components/ui/stat-card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Target, 
  Zap, 
  Clock, 
  TrendingUp, 
  Play,
  Calendar,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";
import { 
  mockStudent, 
  mockProgressData, 
  mockSessions, 
  mockLearningDNA 
} from "@/lib/mockData";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function DashboardPage() {
  const completedSessions = mockSessions.filter(s => s.completed).length;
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
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back! <span className="text-4xl">{mockStudent.avatar}</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {mockStudent.name}'s learning journey • {mockStudent.lastActive}
          </p>
        </div>
        <div className="flex gap-3">
          <Button asChild variant="outline">
            <Link to="/learning-dna">
              <Brain className="h-4 w-4 mr-2" />
              View Learning DNA
            </Link>
          </Button>
          <Button asChild>
            <Link to="/assessment">
              <Play className="h-4 w-4 mr-2" />
              Continue Learning
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Sessions Completed"
          value={completedSessions}
          subtitle="of 7 total sessions"
          icon={Target}
          variant="primary"
        />
        <StatCard
          title="Avg. Attention"
          value={`${avgAttention}%`}
          subtitle="During sessions"
          icon={Brain}
          trend="up"
          trendValue="+12% this week"
        />
        <StatCard
          title="Engagement Score"
          value={`${avgEngagement}%`}
          subtitle="Overall rating"
          icon={Zap}
          trend="up"
          trendValue="+8% this week"
        />
        <StatCard
          title="Learning Streak"
          value={`${mockStudent.currentStreak} days`}
          subtitle="Keep it going!"
          icon={Award}
          variant="accent"
        />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Progress Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Progress Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockProgressData}>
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
                  <Line 
                    type="monotone" 
                    dataKey="attention" 
                    stroke="hsl(var(--chart-1))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-1))' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="hsl(var(--chart-2))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-2))' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="focus" 
                    stroke="hsl(var(--chart-3))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-3))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Session Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-center">
              <ProgressRing 
                value={Math.round((completedSessions / 7) * 100)} 
                label="Complete"
                color="primary"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-sm text-muted-foreground">Preferred Style</span>
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                  Story-based
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-sm text-muted-foreground">Best Time</span>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Morning
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-sm text-muted-foreground">Attention Span</span>
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                  15-20 min
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Recent Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockSessions.slice(0, 4).map((session) => (
              <div 
                key={session.id}
                className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{session.title}</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {session.method.replace('-', ' ')} • {session.duration} min
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{session.attention}%</p>
                  <p className="text-sm text-muted-foreground">Attention</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
