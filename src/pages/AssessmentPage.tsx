import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { mockSessions } from "@/lib/mockData";
import { Play, ArrowRight, Info, Sparkles, CheckCircle2, Lock, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import { SessionPlayer } from "@/components/features/SessionPlayer";
import { cn } from "@/lib/utils";

export default function AssessmentPage() {
  const [sessions, setSessions] = useState(mockSessions);
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);

  const completedCount = sessions.filter(s => s.completed).length;
  const progress = (completedCount / 7) * 100;
  const allCompleted = completedCount === 7;

  const handleSessionComplete = (id: number) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, completed: true } : s));
  };

  const handleNext = (currentId: number) => {
    if (currentId < 7) {
      setActiveSessionId(currentId + 1);
    }
  };

  const toggleSession = (id: number) => {
    if (activeSessionId === id) {
      setActiveSessionId(null);
    } else {
      setActiveSessionId(id);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 mb-2">
          <Sparkles className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-4xl font-bold text-foreground">Let's Discover Your Learning Style!</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Complete these 7 fun mini-games to help us understand how you learn best.
        </p>
      </div>

      {/* Progress Overview */}
      <Card className="bg-card/50 border-primary/20 backdrop-blur-sm overflow-hidden">
        <div className="h-2 bg-muted">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <CardContent className="p-6 flex items-center justify-between">
          <div>
            <p className="font-medium text-lg mb-1">Your Journey</p>
            <p className="text-muted-foreground">{completedCount} of 7 sessions completed</p>
          </div>
          {allCompleted ? (
            <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/20">
              <Link to="/learning-dna">
                View Your Profile
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          ) : (
            <div className="text-right">
              <p className="text-sm font-medium text-primary">
                {Math.round(progress)}% Complete
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sessions List */}
      <div className="space-y-4">
        {sessions.map((session, index) => {
          const isLocked = index > 0 && !sessions[index - 1].completed;
          const isActive = activeSessionId === session.id;
          const isCompleted = session.completed;

          return (
            <div
              key={session.id}
              className={cn(
                "rounded-2xl border transition-all duration-300 overflow-hidden",
                isActive
                  ? "bg-card border-primary/50 shadow-lg ring-1 ring-primary/20"
                  : "bg-card/50 border-border hover:border-primary/30 hover:bg-card/80"
              )}
            >
              <button
                onClick={() => !isLocked && toggleSession(session.id)}
                disabled={isLocked}
                className={cn(
                  "w-full flex items-center justify-between p-6 text-left transition-colors",
                  isLocked && "opacity-50 cursor-not-allowed"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-colors",
                    isCompleted ? "bg-green-500/20 text-green-500" :
                      isActive ? "bg-primary text-primary-foreground" :
                        isLocked ? "bg-muted text-muted-foreground" : "bg-primary/20 text-primary"
                  )}>
                    {isCompleted ? <CheckCircle2 className="h-6 w-6" /> : session.id}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      {session.title}
                      {isLocked && <Lock className="h-4 w-4 text-muted-foreground" />}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {session.method.replace('-', ' ')} Learning • {session.duration} mins
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {!isLocked && !isActive && !isCompleted && (
                    <span className="text-sm font-medium text-primary flex items-center">
                      Start <Play className="ml-2 h-4 w-4" />
                    </span>
                  )}
                  {!isLocked && (
                    isActive ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </button>

              {/* Inline Player */}
              {isActive && (
                <div className="border-t border-border/50 p-6 bg-black/5">
                  <SessionPlayer
                    session={session}
                    autoPlay={true}
                    onComplete={() => handleSessionComplete(session.id)}
                    onNext={() => handleNext(session.id)}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="bg-accent/10 border border-accent/20 rounded-2xl p-6 flex gap-4 items-start">
        <div className="p-3 rounded-xl bg-accent/20 text-accent-foreground shrink-0">
          <Info className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-1">Why these different sessions?</h3>
          <p className="text-muted-foreground leading-relaxed">
            We test different learning styles (Visual, Interactive, Story-based, etc.) to see what naturally engages your child.
            There are no right or wrong answers here – just learning!
          </p>
        </div>
      </div>
    </div>
  );
}
