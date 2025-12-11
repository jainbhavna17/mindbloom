import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { mockSessions } from "@/lib/mockData";
import { ArrowLeft } from "lucide-react";
import { SessionPlayer } from "@/components/features/SessionPlayer";

export default function SessionPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const session = mockSessions.find(s => s.id === Number(sessionId)) || mockSessions[0];

  const handleNext = () => {
    if (session.id < 7) {
      navigate(`/session/${session.id + 1}`);
    } else {
      navigate('/learning-dna');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon">
            <Link to="/assessment">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{session.title}</h1>
            <p className="text-muted-foreground capitalize">
              Session {session.id} • {session.method.replace('-', ' ')} Learning
            </p>
          </div>
        </div>
      </div>

      {/* Player */}
      <SessionPlayer
        session={session}
        onNext={handleNext}
        autoPlay={true}
      />
    </div>
  );
}
