import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ProgressRing } from "@/components/ui/progress-ring";
import { EmotionIndicator } from "@/components/features/EmotionIndicator";
import { WebcamFaceMesh } from "@/components/features/WebcamFaceMesh";
import { mockEmotionData } from "@/lib/mockData";
import {
    Pause,
    Play,
    Brain,
    Eye,
    Heart,
    Volume2,
    Maximize2,
    Activity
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

    // Real-time metrics state
    const [attention, setAttention] = useState(65);
    const [focus, setFocus] = useState(70);
    const [engagement, setEngagement] = useState(75);
    const [currentEmotion, setCurrentEmotion] = useState<string>("unfocused");
    const [emotionHistory, setEmotionHistory] = useState<{ time: string, emotion: string }[]>([]);

    const handleMetricsUpdate = useCallback((metrics: { attention: number; emotion: string; focus: number }) => {
        setAttention(prev => (prev * 0.8) + (metrics.attention * 0.2)); // Smooth transitions
        setFocus(prev => (prev * 0.8) + (metrics.focus * 0.2));
        setCurrentEmotion(metrics.emotion);

        // Update engagement based on attention and focus
        setEngagement((metrics.attention + metrics.focus) / 2);
    }, []);

    // Timer logic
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

            // Update emotion history periodically
            if (currentTime % 5 === 0) {
                setEmotionHistory(prev => [
                    ...prev.slice(-4),
                    { time: formatTime(currentTime), emotion: currentEmotion }
                ]);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [isPlaying, session.duration, onComplete, currentTime, currentEmotion]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const progressPercent = (currentTime / (session.duration * 60)) * 100;

    return (
        <div className="grid lg:grid-cols-4 gap-6 h-full">
            {/* Video/Content Area - Takes up 3 columns */}
            <div className="lg:col-span-3 flex flex-col gap-4">
                <Card className="flex-1 overflow-hidden bg-black border-primary/20 relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 z-0" />

                    {/* Main Video Content Placeholder */}
                    <div className="relative z-10 h-full flex flex-col items-center justify-center p-12">
                        <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6 backdrop-blur-sm animate-pulse">
                            <Play className="h-12 w-12 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2">{session.title}</h2>
                        <p className="text-xl text-white/70 capitalize">{session.method.replace('-', ' ')} Learning Session</p>

                        {!isPlaying && (
                            <Button size="lg" className="mt-8 text-lg px-8" onClick={() => setIsPlaying(true)}>
                                <Play className="mr-2 h-6 w-6" /> Start Session
                            </Button>
                        )}
                    </div>

                    {/* Webcam Overlay - Bottom Right */}
                    <div className="absolute bottom-4 right-4 z-20 w-64 h-48 shadow-2xl rounded-xl overflow-hidden border-2 border-white/20 transition-transform hover:scale-105">
                        <WebcamFaceMesh
                            width={256}
                            height={192}
                            onMetricsUpdate={handleMetricsUpdate}
                        />
                        <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-[10px] text-white font-mono">
                            LIVE ANALYSIS
                        </div>
                    </div>

                    {/* Controls Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="space-y-4">
                            <Progress value={progressPercent} className="h-1.5" />
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="text-white hover:bg-white/20"
                                    >
                                        {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                                        <Volume2 className="h-6 w-6" />
                                    </Button>
                                    <span className="text-white font-mono">
                                        {formatTime(currentTime)} / {formatTime(session.duration * 60)}
                                    </span>
                                </div>
                                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                                    <Maximize2 className="h-6 w-6" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Real-time Metrics Sidebar - Takes up 1 column */}
            <div className="lg:col-span-1 space-y-4 overflow-y-auto pr-2">
                {/* Attention Ring */}
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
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
                            size={140}
                            strokeWidth={12}
                        />
                    </CardContent>
                </Card>

                {/* Focus (EEG) */}
                <Card className="bg-card/80 backdrop-blur-sm border-secondary/20">
                    <CardHeader className="pb-2 pt-4">
                        <CardTitle className="text-sm flex items-center gap-2">
                            <Activity className="h-4 w-4 text-secondary" />
                            EEG Focus (Simulated)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 pb-4">
                        <div className="h-24 flex items-end gap-1 justify-between px-2">
                            {/* Fake EEG bars */}
                            {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="w-2 bg-secondary/60 rounded-t-sm transition-all duration-300"
                                    style={{
                                        height: `${Math.max(10, focus + (Math.random() * 40 - 20))}%`,
                                        opacity: 0.5 + (i / 20)
                                    }}
                                />
                            ))}
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Signal Quality</span>
                            <span className="text-green-500 font-bold">EXCELLENT</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Emotion Detection */}
                <Card className="bg-card/80 backdrop-blur-sm border-pink-500/20">
                    <CardHeader className="pb-2 pt-4">
                        <CardTitle className="text-sm flex items-center gap-2">
                            <Heart className="h-4 w-4 text-pink-500" />
                            Facial Emotion
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-4">
                        <div className="flex flex-col items-center mb-4">
                            <EmotionIndicator emotion={currentEmotion as any} size="lg" />
                            <p className="mt-2 font-medium capitalize text-lg">{currentEmotion}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground">Recent Emotions:</p>
                            <div className="flex justify-center gap-2">
                                {emotionHistory.length > 0 ? emotionHistory.map((item, i) => (
                                    <div key={i} title={item.time}>
                                        <EmotionIndicator
                                            emotion={item.emotion as any}
                                            size="sm"
                                            showLabel={false}
                                        />
                                    </div>
                                )) : <span className="text-xs text-muted-foreground">No history yet...</span>}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {onNext && (
                    <Button onClick={onNext} className="w-full py-6 text-lg shadow-lg shadow-primary/20" variant="default">
                        Next Session
                    </Button>
                )}
            </div>
        </div>
    );
}
