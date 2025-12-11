import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ui/progress-ring";
import { EmotionIndicator } from "@/components/features/EmotionIndicator";
import { EyeTrackingOverlay } from "@/components/features/EyeTrackingOverlay";
import { mockSessions, mockEyeTrackingData, mockEmotionData } from "@/lib/mockData";
import { 
  ArrowLeft, 
  ArrowRight, 
  Pause, 
  Play, 
  Brain, 
  Eye, 
  Heart,
  Volume2,
  Settings
} from "lucide-react";

export default function SessionPage() {
  const { sessionId } = useParams();
  const session = mockSessions.find(s => s.id === Number(sessionId)) || mockSessions[0];
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [attention, setAttention] = useState(65);
  const [focus, setFocus] = useState(70);
  const [engagement, setEngagement] = useState(75);
  const [showEyeTracking, setShowEyeTracking] = useState(true);

  // Simulate real-time data updates
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentTime(prev => {
        if (prev >= session.duration * 60) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
      
      // Simulate fluctuating metrics
      setAttention(prev => Math.min(100, Math.max(40, prev + (Math.random() - 0.5) * 10)));
      setFocus(prev => Math.min(100, Math.max(40, prev + (Math.random() - 0.5) * 8)));
      setEngagement(prev => Math.min(100, Math.max(50, prev + (Math.random() - 0.5) * 6)));
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, session.duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = (currentTime / (session.duration * 60)) * 100;
  const currentEmotion = mockEmotionData.current as "happy" | "neutral" | "frustrated" | "focused";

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
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-base px-4 py-1">
            {formatTime(currentTime)} / {session.duration}:00
          </Badge>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video/Content Area */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary/20">
              {/* Mock Video Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-4 mx-auto">
                    <Play className="h-10 w-10 text-primary" />
                  </div>
                  <p className="text-lg font-medium text-foreground">{session.title}</p>
                  <p className="text-sm text-muted-foreground capitalize">{session.method.replace('-', ' ')} Learning Session</p>
                </div>
              </div>
              
              {/* Eye Tracking Overlay */}
              {showEyeTracking && (
                <EyeTrackingOverlay points={mockEyeTrackingData} />
              )}
            </div>
            
            {/* Video Controls */}
            <CardContent className="p-4">
              <div className="space-y-4">
                <Progress value={progressPercent} className="h-2" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground">
                      {formatTime(currentTime)} / {session.duration}:00
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant={showEyeTracking ? "secondary" : "ghost"} 
                      size="sm"
                      onClick={() => setShowEyeTracking(!showEyeTracking)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Eye Tracking
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Metrics */}
        <div className="space-y-4">
          {/* Attention Ring */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Brain className="h-4 w-4 text-primary" />
                Real-time Attention
              </CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center pb-4">
              <ProgressRing 
                value={Math.round(attention)} 
                label="Attention"
                color="primary"
                size={140}
              />
            </CardContent>
          </Card>

          {/* Focus & Engagement */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Eye className="h-4 w-4 text-secondary" />
                Focus & Engagement
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Focus Level</span>
                  <span className="font-medium">{Math.round(focus)}%</span>
                </div>
                <Progress value={focus} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Engagement</span>
                  <span className="font-medium">{Math.round(engagement)}%</span>
                </div>
                <Progress value={engagement} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Emotion Detection */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Heart className="h-4 w-4 text-pink-500" />
                Facial Emotion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <EmotionIndicator emotion={currentEmotion} size="lg" />
              </div>
              <div className="mt-4 flex justify-center gap-2">
                {mockEmotionData.history.slice(-4).map((item, i) => (
                  <EmotionIndicator 
                    key={i} 
                    emotion={item.emotion as any} 
                    size="sm" 
                    showLabel={false}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Session Status */}
          <Card className="bg-accent">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-accent-foreground font-medium mb-2">Session Status</p>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                {isPlaying ? "In Progress" : "Paused"}
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button 
          variant="outline" 
          disabled={session.id === 1}
          asChild
        >
          <Link to={`/session/${session.id - 1}`}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous Session
          </Link>
        </Button>
        
        <Button 
          disabled={session.id === 7}
          asChild
        >
          <Link to={session.id === 7 ? "/learning-dna" : `/session/${session.id + 1}`}>
            {session.id === 7 ? "View Learning DNA" : "Next Session"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
