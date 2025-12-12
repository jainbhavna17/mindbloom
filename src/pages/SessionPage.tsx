import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { mockSessions } from "@/lib/mockData";
import { ArrowLeft, X } from "lucide-react";
import { SessionPlayer } from "@/components/features/SessionPlayer";
import { AnalysisFlow } from "@/components/features/AnalysisFlow";

export default function SessionPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const session = mockSessions.find(s => s.id === Number(sessionId)) || mockSessions[0];
  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleNext = () => {
    // Instead of navigating directly, we start the analysis flow
    setShowAnalysis(true);
  };

  const handleAnalysisComplete = () => {
    navigate('/learning-dna');
  };

  return (
    <div className="h-screen w-screen bg-background flex flex-col overflow-hidden relative">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b bg-card/50 backdrop-blur-sm z-10">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <Link to="/assessment">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold text-foreground">{session.title}</h1>
            <p className="text-sm text-muted-foreground capitalize">
              Session {session.id} • {session.method.replace('-', ' ')} Learning
            </p>
          </div>
        </div>
        <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-destructive/10 hover:text-destructive">
          <Link to="/dashboard">
            <X className="h-5 w-5" />
          </Link>
        </Button>
      </div>

      {/* Player Container */}
      <div className="flex-1 p-6 overflow-hidden">
        <SessionPlayer
          session={session}
          onNext={handleNext}
          autoPlay={true}
        />
      </div>

      {/* Analysis Flow Overlay */}
      {showAnalysis && (
        <AnalysisFlow onComplete={handleAnalysisComplete} />
      )}
    </div>
  );
}
