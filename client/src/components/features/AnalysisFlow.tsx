import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import {
    Upload,
    FileText,
    CheckCircle,
    Activity,
    Brain,
    Zap,
    Loader2,
    ArrowRight,
    TrendingUp,
    Timer,
    Focus
} from "lucide-react";
import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    ZAxis,
    ResponsiveContainer,
    Tooltip,
    Cell,
    CartesianGrid
} from "recharts";
import { cn } from "@/lib/utils";

// Mock data generation for EEG points
const generateData = () => {
    const attributes = [
        "Visual Learning",
        "Anime Context",
        "Audio Cues",
        "Real Life Application",
        "Theoretical Concept",
        "Problem Solving"
    ];

    return Array.from({ length: 50 }, (_, i) => {
        const isFocused = Math.random() > 0.3; // 70% chance of focus
        return {
            x: i * 2, // Time spread
            y: 1, // All on same line
            z: Math.random() * 200 + 100, // Size variation
            focused: isFocused,
            color: isFocused ? "#22c55e" : "#ef4444", // Green (Focus) / Red (Unfocused)
            label: isFocused ? "Focused" : "Distracted",
            attribute: attributes[Math.floor(Math.random() * attributes.length)]
        };
    });
};

interface AnalysisFlowProps {
    onComplete: () => void;
}

export function AnalysisFlow({ onComplete }: AnalysisFlowProps) {
    const { toast } = useToast();
    const [step, setStep] = useState<'upload' | 'analyzing' | 'visualization' | 'attributes'>('upload');
    const [uploadProgress, setUploadProgress] = useState(0);
    const [data, setData] = useState<any[]>([]);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const openFilePicker = () => fileInputRef.current?.click();

    const beginAnalysis = (file: File) => {
        const extension = file.name.split(".").pop()?.toLowerCase();
        if (!extension || !["csv", "edf"].includes(extension)) {
            toast({
                title: "Unsupported file type",
                description: "Please upload a .csv or .edf EEG file.",
                variant: "destructive",
            });
            return;
        }

        setSelectedFile(file);
        setUploadProgress(0);
        setStep('analyzing');
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            beginAnalysis(file);
        }
        event.target.value = "";
    };

    // Upload & Analysis Simulation
    useEffect(() => {
        if (step === 'analyzing') {
            const interval = setInterval(() => {
                setUploadProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => {
                            setData(generateData());
                            setStep('visualization');
                        }, 500);
                        return 100;
                    }
                    return prev + 2;
                });
            }, 50);
            return () => clearInterval(interval);
        }
    }, [step]);

    return (
        <div className="h-full w-full flex items-center justify-center p-6 bg-black/40 backdrop-blur-md absolute inset-0 z-50 animate-in fade-in duration-500">
            <Card className="max-w-5xl w-full h-[700px] border-primary/20 bg-background/95 backdrop-blur-xl relative overflow-hidden flex flex-col shadow-2xl">

                {/* Header Steps */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-secondary/20">
                    <div
                        className="h-full bg-primary transition-all duration-1000 ease-in-out"
                        style={{
                            width: step === 'upload' ? '25%' :
                                step === 'analyzing' ? '50%' :
                                    step === 'visualization' ? '75%' : '100%'
                        }}
                    />
                </div>

                <div className="flex-1 overflow-hidden relative p-8 flex flex-col items-center justify-center">

                    {/* Step 1: Upload */}
                    {step === 'upload' && (
                        <div className="flex flex-col items-center gap-8 animate-in slide-in-from-bottom-10 fade-in duration-700 max-w-lg text-center">
                            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4 ring-4 ring-primary/20">
                                <Upload className="h-10 w-10 text-primary" />
                            </div>
                            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                Upload EEG Data
                            </h2>
                            <p className="text-xl text-muted-foreground">
                                Upload your session's EEG recording file (CSV/EDF) to analyze neural patterns and focus intervals.
                            </p>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".csv,.edf"
                                className="hidden"
                                onChange={handleFileChange}
                            />

                            <div
                                className="w-full h-48 border-2 border-dashed border-primary/30 rounded-xl flex flex-col items-center justify-center gap-4 hover:bg-primary/5 transition-colors cursor-pointer group"
                                onClick={openFilePicker}
                            >
                                <FileText className="h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors" />
                                <div className="text-center">
                                    <p className="font-medium text-lg">Drop your file here</p>
                                    <p className="text-sm text-muted-foreground">or click to browse for a CSV/EDF file</p>
                                </div>
                            </div>

                            <Button
                                size="lg"
                                className="w-full text-lg h-12"
                                onClick={openFilePicker}
                            >
                                Select File
                            </Button>
                        </div>
                    )}

                    {/* Step 2: Analyzing */}
                    {step === 'analyzing' && (
                        <div className="flex flex-col items-center gap-8 animate-in fade-in duration-500 w-full max-w-md">
                            <div className="relative">
                                <Loader2 className="h-24 w-24 text-primary animate-spin" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Brain className="h-8 w-8 text-secondary animate-pulse" />
                                </div>
                            </div>
                            <div className="space-y-4 w-full text-center">
                                <h3 className="text-2xl font-bold">Processing Neural Signals...</h3>
                                {selectedFile && (
                                    <p className="text-sm text-muted-foreground">
                                        {selectedFile.name}
                                    </p>
                                )}
                                <Progress value={uploadProgress} className="h-2" />
                                <p className="text-sm text-muted-foreground animate-pulse">
                                    {uploadProgress < 30 ? "Reading file..." :
                                        uploadProgress < 70 ? "Mapping focus points..." :
                                            "Generating insights..."}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Visualization */}
                    {step === 'visualization' && (
                        <div className="flex flex-col h-full w-full animate-in zoom-in-95 fade-in duration-700">
                            <div className="text-center mb-6">
                                <h2 className="text-3xl font-bold text-foreground">Neural Activity Timeline</h2>
                                <p className="text-muted-foreground">Focus intervals and cognitive states over time</p>
                            </div>

                            <div className="flex-1 w-full bg-card/50 rounded-xl border border-border/50 p-4 shadow-inner relative flex items-center justify-center">
                                <div className="w-full h-48 relative">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                                            <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.1} />
                                            <XAxis
                                                type="number"
                                                dataKey="x"
                                                name="Time"
                                                unit="s"
                                                stroke="#888888"
                                                fontSize={12}
                                                tickLine={false}
                                                axisLine={{ stroke: '#888888', strokeWidth: 1 }}
                                            />
                                            <YAxis type="number" dataKey="y" domain={[0, 2]} hide />
                                            <ZAxis type="number" dataKey="z" range={[100, 400]} />
                                            <Tooltip
                                                cursor={{ strokeDasharray: '3 3' }}
                                                content={({ active, payload }) => {
                                                    if (active && payload && payload.length) {
                                                        const data = payload[0].payload;
                                                        return (
                                                            <div className="bg-background/95 backdrop-blur-md border border-border/50 p-4 rounded-xl shadow-2xl min-w-[200px]">
                                                                <div className="flex items-center gap-2 mb-2">
                                                                    <div className={cn("w-3 h-3 rounded-full shadow-sm", data.focused ? "bg-green-500 shadow-green-500/50" : "bg-red-500 shadow-red-500/50")} />
                                                                    <span className="font-bold text-lg">{data.focused ? "Focused" : "Distracted"}</span>
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <p className="text-sm font-medium text-foreground/80 flex items-center gap-2">
                                                                        <Activity className="h-3 w-3" /> State: {data.attribute}
                                                                    </p>
                                                                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                                                                        <Timer className="h-3 w-3" /> Timestamp: {data.x}s
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        );
                                                    }
                                                    return null;
                                                }}
                                            />
                                            <Scatter name="Focus Points" data={data}>
                                                {data.map((entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={entry.color}
                                                        stroke={entry.color}
                                                        strokeWidth={2}
                                                        fillOpacity={0.6}
                                                    />
                                                ))}
                                            </Scatter>
                                        </ScatterChart>
                                    </ResponsiveContainer>
                                </div>

                                {/* Overlay Legend */}
                                <div className="absolute top-4 right-4 flex gap-4">
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                        <span>Focused</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                        <span>Distracted</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end mt-6">
                                <Button
                                    size="lg"
                                    onClick={() => setStep('attributes')}
                                    className="gap-2 text-lg px-8"
                                >
                                    Analyze Attributes <ArrowRight className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Attributes */}
                    {step === 'attributes' && (
                        <div className="flex flex-col h-full w-full max-w-4xl mx-auto animate-in slide-in-from-right-10 fade-in duration-700">
                            <div className="text-center mb-10">
                                <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500 mb-2">
                                    Session Insights
                                </h2>
                                <p className="text-xl text-muted-foreground">Key cognitive attributes derived from your neural patterns</p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-6 mb-12">
                                <Card className="p-6 border-green-500/20 bg-green-500/5 hover:bg-green-500/10 transition-colors cursor-default">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="p-3 rounded-xl bg-green-500/20 text-green-500">
                                            <Brain className="h-8 w-8" />
                                        </div>
                                        <span className="text-2xl font-bold text-green-500">85%</span>
                                    </div>
                                    <h3 className="text-lg font-semibold mb-1">Deep Focus</h3>
                                    <p className="text-sm text-muted-foreground">Sustained attention spans were higher than average.</p>
                                </Card>

                                <Card className="p-6 border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-colors cursor-default">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="p-3 rounded-xl bg-blue-500/20 text-blue-500">
                                            <Zap className="h-8 w-8" />
                                        </div>
                                        <span className="text-2xl font-bold text-blue-500">120ms</span>
                                    </div>
                                    <h3 className="text-lg font-semibold mb-1">Reaction Time</h3>
                                    <p className="text-sm text-muted-foreground">Neural response to stimuli was sharp and quick.</p>
                                </Card>

                                <Card className="p-6 border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/10 transition-colors cursor-default">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="p-3 rounded-xl bg-purple-500/20 text-purple-500">
                                            <Activity className="h-8 w-8" />
                                        </div>
                                        <span className="text-2xl font-bold text-purple-500">Calm</span>
                                    </div>
                                    <h3 className="text-lg font-semibold mb-1">Mental State</h3>
                                    <p className="text-sm text-muted-foreground">Overall low beta-wave activity indicating calmness.</p>
                                </Card>
                            </div>

                            <div className="flex-1 flex items-end justify-center">
                                <Button
                                    size="lg"
                                    onClick={onComplete}
                                    className="w-full max-w-md text-lg h-14 shadow-xl shadow-primary/20 gap-2 hover:scale-105 transition-transform"
                                >
                                    Generate Learning DNA <ArrowRight className="h-6 w-6" />
                                </Button>
                            </div>
                        </div>
                    )}

                </div>
            </Card>
        </div>
    );
}
