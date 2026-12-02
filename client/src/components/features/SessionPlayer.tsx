import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { EmotionIndicator } from "@/components/features/EmotionIndicator";
import { WebcamFaceMesh } from "@/components/features/WebcamFaceMesh";
import {
    Pause,
    Play,
    Brain,
    Eye,
    Heart,
    Volume2,
    Maximize2,
    Activity,
    ChevronLeft,
    ChevronRight,
    Image as ImageIcon,
    Loader2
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
    const playerCardRef = useRef<HTMLDivElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [slides, setSlides] = useState<Array<{ name: string; url: string }>>([]);
    const [slidesLoading, setSlidesLoading] = useState(true);
    const [slidesError, setSlidesError] = useState<string | null>(null);
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);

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

    useEffect(() => {
        let ignore = false;

        const loadSlides = async () => {
            setSlidesLoading(true);
            setSlidesError(null);

            
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL ?? "http://localhost:8000"}/api/session-slides`);
                if (!response.ok) {
                    const errorData = await response.json().catch(() => null);
                    throw new Error(errorData?.detail || "Unable to load session slides");
                }

                const payload = await response.json() as { slides: Array<{ name: string; url: string }> };
                if (!ignore) {
                    setSlides(payload.slides);
                }
            } catch (error) {
                if (!ignore) {
                    setSlidesError(error instanceof Error ? error.message : "Unable to load session slides");
                }
            } finally {
                if (!ignore) {
                    setSlidesLoading(false);
                }
            }
        };

        loadSlides();
        return () => {
            ignore = true;
        };
    }, []);

    useEffect(() => {
        if (!slides.length) return;
        const segmentLength = Math.max(1, Math.floor((session.duration * 60) / slides.length));
        const nextSlideIndex = Math.min(slides.length - 1, Math.floor(currentTime / segmentLength));
        setActiveSlideIndex(nextSlideIndex);
    }, [currentTime, session.duration, slides]);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(document.fullscreenElement === playerCardRef.current);
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);
        return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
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

    const sessionDurationSeconds = session.duration * 60;
    const progressPercent = (currentTime / sessionDurationSeconds) * 100;
    const activeSlide = slides[activeSlideIndex];

    const goToPreviousSlide = () => {
        setActiveSlideIndex((prev) => Math.max(0, prev - 1));
    };

    const goToNextSlide = () => {
        setActiveSlideIndex((prev) => Math.min(slides.length - 1, prev + 1));
    };

    const handleSeek = (nextTime: number) => {
        const clampedTime = Math.max(0, Math.min(sessionDurationSeconds, nextTime));
        setCurrentTime(clampedTime);
    };

    const toggleFullscreen = async () => {
        if (!playerCardRef.current) return;

        if (document.fullscreenElement === playerCardRef.current) {
            await document.exitFullscreen();
            return;
        }

        await playerCardRef.current.requestFullscreen();
    };

    return (
        <div className="grid lg:grid-cols-4 gap-6 min-h-full items-start">
            {/* Video/Content Area - Takes up 3 columns */}
            <div className="lg:col-span-3 flex flex-col gap-4">
                <Card ref={playerCardRef} className="overflow-hidden bg-black border-primary/20 relative group min-h-[420px] lg:min-h-[640px]">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 z-0" />

                    {/* Main Session Slide Area */}
                    <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 py-6 md:px-6 lg:px-8 lg:py-8 pb-24 lg:pb-32">
                        {slidesLoading ? (
                            <div className="flex flex-col items-center gap-4 text-white">
                                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                                <p className="text-lg">Loading session slides...</p>
                            </div>
                        ) : slidesError ? (
                            <div className="flex flex-col items-center gap-4 text-white max-w-xl text-center">
                                <ImageIcon className="h-12 w-12 text-primary" />
                                <h2 className="text-3xl font-bold">{session.title}</h2>
                                <p className="text-white/70">{slidesError}</p>
                            </div>
                        ) : activeSlide ? (
                            <div className="w-full max-w-4xl flex flex-col items-center gap-4">
                                <div className="w-full flex items-center justify-between gap-4 text-white/80 text-xs md:text-sm">
                                    <span className="truncate">{session.title}</span>
                                    <span>Slide {activeSlideIndex + 1} of {slides.length}</span>
                                </div>
                                <div className="relative w-full max-h-[52vh] lg:max-h-[60vh] aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/30">
                                    <img
                                        src={activeSlide.url}
                                        alt={activeSlide.name}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="flex items-center gap-3 flex-wrap justify-center">
                                    <Button variant="secondary" size="icon" onClick={goToPreviousSlide} disabled={activeSlideIndex === 0}>
                                        <ChevronLeft className="h-5 w-5" />
                                    </Button>
                                    <div className="flex gap-2 max-w-full overflow-x-auto px-1">
                                        {slides.map((slide, index) => (
                                            <button
                                                key={slide.name}
                                                type="button"
                                                onClick={() => setActiveSlideIndex(index)}
                                                className={`h-2.5 rounded-full transition-all ${index === activeSlideIndex ? "w-8 bg-primary" : "w-2.5 bg-white/35"}`}
                                                aria-label={`Go to slide ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                    <Button variant="secondary" size="icon" onClick={goToNextSlide} disabled={activeSlideIndex === slides.length - 1}>
                                        <ChevronRight className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4 text-white">
                                <ImageIcon className="h-12 w-12 text-primary" />
                                <p>No slides available for this session.</p>
                            </div>
                        )}

                        {!isPlaying && !slidesLoading && (
                            <Button size="lg" className="mt-8 text-lg px-8" onClick={() => setIsPlaying(true)}>
                                <Play className="mr-2 h-6 w-6" /> Start Session
                            </Button>
                        )}
                    </div>

                    {/* Webcam Overlay - Bottom Right */}
                    <div className="absolute bottom-20 right-3 z-20 w-28 h-20 md:w-40 md:h-28 lg:w-56 lg:h-40 shadow-2xl rounded-xl overflow-hidden border-2 border-white/20 transition-transform hover:scale-105">
                        <WebcamFaceMesh
                            width={224}
                            height={160}
                            onMetricsUpdate={handleMetricsUpdate}
                        />
                        <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-[10px] text-white font-mono">
                            LIVE ANALYSIS
                        </div>
                    </div>

                    {/* Controls Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 md:p-6 z-10 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <input
                                    type="range"
                                    min={0}
                                    max={sessionDurationSeconds}
                                    step={1}
                                    value={currentTime}
                                    onChange={(event) => handleSeek(Number(event.target.value))}
                                    className="w-full h-2 cursor-pointer accent-white"
                                    aria-label="Seek session timeline"
                                />
                            </div>
                            <div className="flex items-center justify-between gap-3 flex-wrap">
                                <div className="flex items-center gap-3 md:gap-4 flex-wrap">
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
                                    <span className="text-white font-mono text-sm">
                                        {formatTime(currentTime)} / {formatTime(sessionDurationSeconds)}
                                    </span>
                                </div>
                                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={toggleFullscreen}>
                                    <Maximize2 className="h-6 w-6" />
                                </Button>
                            </div>
                            {isFullscreen && (
                                <p className="text-xs text-white/70">Press `Esc` to exit fullscreen.</p>
                            )}
                        </div>
                    </div>
                </Card>
            </div>

            {/* Real-time Metrics Sidebar - Takes up 1 column */}
            <div className="lg:col-span-1 space-y-4 overflow-visible lg:overflow-y-auto pr-0 lg:pr-2">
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
