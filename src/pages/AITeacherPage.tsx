import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockAIContent, mockLearningDNA } from "@/lib/mockData";
import { 
  Bot, 
  Video, 
  FileText, 
  Presentation, 
  BookOpen, 
  Sparkles,
  Wand2,
  Clock,
  Download,
  Play,
  Loader2,
  CheckCircle2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type ContentType = "video" | "worksheet" | "slides" | "story";

export default function AITeacherPage() {
  const { toast } = useToast();
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [generating, setGenerating] = useState<ContentType | null>(null);
  const [generatedContent, setGeneratedContent] = useState<ContentType[]>([]);

  const handleGenerate = async (type: ContentType) => {
    if (!topic) {
      toast({
        title: "Topic required",
        description: "Please enter a topic for the content.",
        variant: "destructive",
      });
      return;
    }

    setGenerating(type);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setGenerating(null);
    setGeneratedContent(prev => [...prev, type]);
    
    toast({
      title: "Content Generated!",
      description: `Your ${type} has been created based on the learner's DNA profile.`,
    });
  };

  const contentTypes = [
    {
      id: "video" as ContentType,
      title: "Video Lesson",
      icon: Video,
      description: "Create an engaging video lesson tailored to visual and story-based learning",
      mock: mockAIContent.videoLesson,
      color: "bg-red-100 text-red-700",
    },
    {
      id: "worksheet" as ContentType,
      title: "Interactive Worksheet",
      icon: FileText,
      description: "Generate a printable worksheet with games and visual activities",
      mock: mockAIContent.worksheet,
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: "slides" as ContentType,
      title: "Slide Presentation",
      icon: Presentation,
      description: "Create animated slides with colorful visuals and simple concepts",
      mock: mockAIContent.slides,
      color: "bg-green-100 text-green-700",
    },
    {
      id: "story" as ContentType,
      title: "Story Explanation",
      icon: BookOpen,
      description: "Write a custom story that teaches the concept through narrative",
      mock: mockAIContent.story,
      color: "bg-amber-100 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
          <Bot className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Personal Teacher</h1>
          <p className="text-muted-foreground">
            Generate custom learning content tailored to the learner's DNA profile
          </p>
        </div>
      </div>

      {/* Learner Context */}
      <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Content will be optimized for:</h3>
              <div className="flex flex-wrap gap-2">
                {mockLearningDNA.preferredPedagogy.map((style) => (
                  <Badge key={style} variant="outline" className="capitalize bg-primary/10 text-primary border-primary/30">
                    {style} Learning
                  </Badge>
                ))}
                <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/30">
                  {mockLearningDNA.attentionSpan.optimal} attention span
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <span className="text-sm">AI-powered personalization</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            What would you like to teach?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Input
                id="topic"
                placeholder="e.g., Colors, Numbers 1-10, Basic Shapes..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="grade">Grade Level</Label>
              <Input
                id="grade"
                placeholder="e.g., 1st Grade, Pre-K..."
                defaultValue="3rd Grade"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Additional Details (optional)</Label>
            <Textarea
              id="description"
              placeholder="Any specific focus areas, concepts to include, or learning goals..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Content Types */}
      <div className="grid md:grid-cols-2 gap-4">
        {contentTypes.map((content) => {
          const isGenerated = generatedContent.includes(content.id);
          const isGenerating = generating === content.id;
          
          return (
            <Card 
              key={content.id}
              className={`transition-all ${isGenerated ? 'border-green-200 bg-green-50/50' : ''}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${content.color}`}>
                    <content.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{content.title}</h3>
                      {isGenerated && (
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{content.description}</p>
                    
                    {isGenerated ? (
                      <div className="p-3 rounded-lg bg-card border border-border mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{content.mock.thumbnail}</span>
                          <div>
                            <p className="font-medium text-foreground">{content.mock.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {content.id === 'video' && `${(content.mock as any).duration}`}
                              {content.id === 'worksheet' && `${(content.mock as any).pages} pages`}
                              {content.id === 'slides' && `${(content.mock as any).slides} slides`}
                              {content.id === 'story' && `${(content.mock as any).readingTime} read`}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Play className="h-3 w-3 mr-1" />
                            Preview
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    ) : null}
                    
                    <Button 
                      onClick={() => handleGenerate(content.id)}
                      disabled={isGenerating || generating !== null}
                      className="w-full"
                      variant={isGenerated ? "outline" : "default"}
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : isGenerated ? (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Regenerate
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Generate {content.title}
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tips */}
      <Card className="bg-accent border-accent-foreground/20">
        <CardContent className="p-6">
          <h3 className="font-semibold text-accent-foreground mb-3">Tips for best results</h3>
          <ul className="space-y-2 text-sm text-accent-foreground/80">
            <li className="flex items-start gap-2">
              <span className="text-accent-foreground">•</span>
              Be specific about the topic you want to teach
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-foreground">•</span>
              Content will automatically adapt to the learner's preferred styles (visual, story-based, gamified)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-foreground">•</span>
              Sessions are kept under 20 minutes to match optimal attention span
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-foreground">•</span>
              Generated content includes breaks and engagement checkpoints
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
