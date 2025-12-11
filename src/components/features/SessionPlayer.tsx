import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ui/progress-ring";
import { EmotionIndicator } from "@/components/features/EmotionIndicator";
import { EyeTrackingOverlay } from "@/components/features/EyeTrackingOverlay";
import { mockEyeTrackingData, mockEmotionData } from "@/lib/mockData";
import {
    Pause,
    Play,
    Brain,
    Eye,
    Heart,
    Volume2,
    Settings,
    Maximize2
} from "lucide-react";

interface SessionPlayerProps {
    session: {
        id: number;
        title: string;
        method: string;
        duration: number;
    };
    onComplete?: () => void;
    onNext?: () => void;
    autoPlay?: boolean;
}

export function SessionPlayer({ session, onComplete, onNext, autoPlay = false }: SessionPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(autoPlay);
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
                    onComplete?.();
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
    }, [isPlaying, session.duration, onComplete]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const progressPercent = (currentTime / (session.duration * 60)) * 100;
    const currentEmotion = mockEmotionData.current as "happy" | "neutral" | "frustrated" | "focused";

    return (
        <div className="grid lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            {/* Video/Content Area */}
            <div className="lg:col-span-2">
                <Card className="overflow-hidden bg-black/20 border-primary/20">
                    <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-secondary/10">
                        {/* Mock Video Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center p-6">
                                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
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
                                        className="h-8 w-8"
                                    >
                                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Volume2 className="h-4 w-4" />
                                    </Button>
                                    <span className="text-sm text-muted-foreground font-mono">
                                        {formatTime(currentTime)} / {session.duration}:00
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant={showEyeTracking ? "secondary" : "ghost"}
                                        size="sm"
                                        onClick={() => setShowEyeTracking(!showEyeTracking)}
                                        className="text-xs h-8"
                                    >
                                        <Eye className="h-3 w-3 mr-2" />
                                        Eye Tracking
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Maximize2 className="h-4 w-4" />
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
                <Card className="bg-card/50 backdrop-blur-sm">
                    <CardHeader className="pb-2 pt-4">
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
                            size={120}
                        />
                    </CardContent>
                </Card>

                {/* Focus & Engagement */}
                <Card className="bg-card/50 backdrop-blur-sm">
                    <CardHeader className="pb-2 pt-4">
                        <CardTitle className="text-sm flex items-center gap-2">
                            <Eye className="h-4 w-4 text-secondary" />
                            Focus & Engagement
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 pb-4">
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">Focus Level</span>
                                <span className="font-medium">{Math.round(focus)}%</span>
                            </div>
                            <Progress value={focus} className="h-1.5" />
                        </div>
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-muted-foreground">Engagement</span>
                                <span className="font-medium">{Math.round(engagement)}%</span>
                            </div>
                            <Progress value={engagement} className="h-1.5" />
                        </div>
                    </CardContent>
                </Card>

                {/* Emotion Detection */}
                <Card className="bg-card/50 backdrop-blur-sm">
                    <CardHeader className="pb-2 pt-4">
                        <CardTitle className="text-sm flex items-center gap-2">
                            <Heart className="h-4 w-4 text-pink-500" />
                            Facial Emotion
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-4">
                        <div className="flex justify-center mb-2">
                            <EmotionIndicator emotion={currentEmotion} size="md" />
                        </div>
                        <div className="flex justify-center gap-1">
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

                {onNext && (
                    <Button onClick={onNext} className="w-full" variant="secondary">
                        Next Session
                    </Button>
                )}
            </div>
        </div>
    );
}
