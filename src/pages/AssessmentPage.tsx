import { useState } from "react";
import { SessionCard } from "@/components/features/SessionCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockSessions, pedagogyMethods } from "@/lib/mockData";
import { Play, ArrowRight, Info, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function AssessmentPage() {
  const [sessions] = useState(mockSessions);
  const completedCount = sessions.filter(s => s.completed).length;
  const progress = (completedCount / 7) * 100;
  const allCompleted = completedCount === 7;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">7-Session Assessment</h1>
          <p className="text-muted-foreground mt-1">
            Discover your child's unique learning style through adaptive pedagogy
          </p>
        </div>
        {allCompleted && (
          <Button asChild size="lg">
            <Link to="/learning-dna">
              <Sparkles className="h-5 w-5 mr-2" />
              View Learning DNA
            </Link>
          </Button>
        )}
      </div>

      {/* Progress Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-foreground">Assessment Progress</span>
                <span className="text-sm text-muted-foreground">{completedCount} of 7 sessions</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>
            {!allCompleted && (
              <Button asChild className="md:ml-6">
                <Link to={`/session/${completedCount + 1}`}>
                  <Play className="h-4 w-4 mr-2" />
                  Continue Session {completedCount + 1}
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-accent border-accent-foreground/20">
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="p-3 rounded-xl bg-accent-foreground/10">
              <Info className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-accent-foreground mb-1">How it works</h3>
              <p className="text-sm text-accent-foreground/80">
                Each session tests a different learning style: Visual, Interactive, Story-based, 
                Gamified, Audio, Hands-on, and Slow-paced. We analyze attention, focus, and engagement 
                to build a comprehensive Learning DNA profile.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sessions Grid */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">All Sessions</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sessions.map((session, index) => (
            <SessionCard
              key={session.id}
              {...session}
              isActive={index === completedCount && !allCompleted}
            />
          ))}
        </div>
      </div>

      {/* Pedagogy Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Methods Tested</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pedagogyMethods.map((method) => (
              <div 
                key={method.id}
                className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <h4 className="font-medium text-foreground mb-1">{method.name}</h4>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      {allCompleted && (
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <Sparkles className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Assessment Complete!</h2>
            <p className="mb-6 opacity-90">
              We've analyzed all 7 sessions. View your child's personalized Learning DNA profile.
            </p>
            <Button asChild variant="secondary" size="lg">
              <Link to="/learning-dna">
                View Learning DNA
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
