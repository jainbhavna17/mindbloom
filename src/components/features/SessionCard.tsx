import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Eye, 
  MousePointer, 
  BookOpen, 
  Gamepad2, 
  Headphones, 
  Hand, 
  Clock,
  CheckCircle2,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface SessionCardProps {
  id: number;
  method: string;
  title: string;
  attention?: number;
  focus?: number;
  engagement?: number;
  duration?: number;
  completed?: boolean;
  isActive?: boolean;
  onStart?: () => void;
}

const methodIcons: Record<string, React.ElementType> = {
  visual: Eye,
  interactive: MousePointer,
  story: BookOpen,
  gamified: Gamepad2,
  audio: Headphones,
  'hands-on': Hand,
  slow: Clock,
};

const methodColors: Record<string, string> = {
  visual: "bg-purple-100 text-purple-700 border-purple-200",
  interactive: "bg-blue-100 text-blue-700 border-blue-200",
  story: "bg-amber-100 text-amber-700 border-amber-200",
  gamified: "bg-green-100 text-green-700 border-green-200",
  audio: "bg-pink-100 text-pink-700 border-pink-200",
  'hands-on': "bg-teal-100 text-teal-700 border-teal-200",
  slow: "bg-indigo-100 text-indigo-700 border-indigo-200",
};

export function SessionCard({
  id,
  method,
  title,
  attention,
  focus,
  engagement,
  duration,
  completed,
  isActive,
  onStart,
}: SessionCardProps) {
  const Icon = methodIcons[method] || Eye;

  return (
    <Card className={cn(
      "transition-all hover:shadow-lg",
      isActive && "ring-2 ring-primary ring-offset-2",
      completed && "opacity-80"
    )}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "p-2.5 rounded-xl border",
              methodColors[method]
            )}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground capitalize">{method.replace('-', ' ')} Learning</p>
            </div>
          </div>
          {completed ? (
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Done
            </Badge>
          ) : (
            <Badge variant="outline">Session {id}</Badge>
          )}
        </div>

        {completed && attention !== undefined && (
          <div className="space-y-3 mb-4">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Attention</span>
                <span className="font-medium">{attention}%</span>
              </div>
              <Progress value={attention} className="h-2" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Focus</span>
                <span className="font-medium">{focus}%</span>
              </div>
              <Progress value={focus} className="h-2" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Engagement</span>
                <span className="font-medium">{engagement}%</span>
              </div>
              <Progress value={engagement} className="h-2" />
            </div>
          </div>
        )}

        {duration && (
          <p className="text-sm text-muted-foreground mb-4">
            <Clock className="h-4 w-4 inline mr-1" />
            {duration} minutes
          </p>
        )}

        {!completed && (
          <Button asChild className="w-full" variant={isActive ? "default" : "outline"}>
            <Link to={`/session/${id}`}>
              <Play className="h-4 w-4 mr-2" />
              {isActive ? "Continue Session" : "Start Session"}
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
