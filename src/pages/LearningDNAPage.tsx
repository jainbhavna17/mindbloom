import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { mockLearningDNA, mockSessions } from "@/lib/mockData";
import {
  Dna,
  Brain,
  Clock,
  Star,
  AlertCircle,
  Sun,
  Eye,
  Ear,
  Hand,
  Lightbulb,
  Share2,
  Download,
  Printer
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const radarData = [
  { subject: 'Visual', score: 85, fullMark: 100 },
  { subject: 'Interactive', score: 72, fullMark: 100 },
  { subject: 'Story-based', score: 95, fullMark: 100 },
  { subject: 'Gamified', score: 88, fullMark: 100 },
  { subject: 'Audio', score: 55, fullMark: 100 },
  { subject: 'Hands-on', score: 78, fullMark: 100 },
  { subject: 'Slow-paced', score: 70, fullMark: 100 },
];

const sessionScores = mockSessions.map(s => ({
  name: s.method,
  attention: s.attention,
  engagement: s.engagement,
}));

const colors = {
  visual: 'hsl(262 83% 58%)',
  interactive: 'hsl(200 80% 50%)',
  story: 'hsl(38 92% 50%)',
  gamified: 'hsl(142 72% 40%)',
  audio: 'hsl(340 75% 55%)',
  'hands-on': 'hsl(174 72% 40%)',
  slow: 'hsl(260 60% 55%)',
};

export default function LearningDNAPage() {
  const handleExportPDF = async () => {
    const element = document.getElementById('report-content');
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff' // Ensure white background for the PDF
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: 'a4'
    });

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('learning-dna-report.pdf');
  };

  return (
    <div className="space-y-6" id="report-content">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary text-primary-foreground">
            <Dna className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Learning DNA Profile</h1>
            <p className="text-muted-foreground">
              Personalized insights based on 7-session assessment
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportPDF}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary text-primary-foreground">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Preferred Learning Style</h3>
                <div className="flex flex-wrap gap-2">
                  {mockLearningDNA.preferredPedagogy.map((style) => (
                    <Badge key={style} variant="outline" className="capitalize bg-primary/10 text-primary border-primary/30">
                      {style}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-secondary text-secondary-foreground">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Optimal Attention Span</h3>
                <p className="text-lg font-bold text-secondary">{mockLearningDNA.attentionSpan.optimal}</p>
                <p className="text-sm text-muted-foreground">{mockLearningDNA.attentionSpan.range}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent to-accent/50 border-accent-foreground/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-accent-foreground text-accent">
                <Sun className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Best Time to Learn</h3>
                <p className="text-lg font-bold text-accent-foreground">{mockLearningDNA.bestTimeToLearn}</p>
                <p className="text-sm text-muted-foreground">Peak cognitive performance</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Learning Style Radar */}
        <Card>
          <CardHeader>
            <CardTitle>Learning Style Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                  />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Session Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Session Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sessionScores} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={80}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="attention" name="Attention" radius={[0, 4, 4, 0]}>
                    {sessionScores.map((entry, index) => (
                      <Cell key={index} fill={Object.values(colors)[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strengths & Support Areas */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-500" />
              Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {mockLearningDNA.strengths.map((strength, i) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-foreground">{strength}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-500" />
              Support Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {mockLearningDNA.supportAreas.map((area, i) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-foreground">{area}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Sensory Sensitivity */}
      <Card>
        <CardHeader>
          <CardTitle>Sensory Sensitivity Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100">
                  <Eye className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Visual</p>
                  <p className="text-sm text-muted-foreground">{mockLearningDNA.sensorySensitivity.visual} sensitivity</p>
                </div>
              </div>
              <Progress value={30} className="h-2" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100">
                  <Ear className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Auditory</p>
                  <p className="text-sm text-muted-foreground">{mockLearningDNA.sensorySensitivity.auditory} sensitivity</p>
                </div>
              </div>
              <Progress value={50} className="h-2" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-teal-100">
                  <Hand className="h-5 w-5 text-teal-600" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Tactile</p>
                  <p className="text-sm text-muted-foreground">{mockLearningDNA.sensorySensitivity.tactile} sensitivity</p>
                </div>
              </div>
              <Progress value={30} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            Personalized Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockLearningDNA.recommendations.map((rec, i) => (
              <div key={i} className="p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <span className="text-primary font-bold">{i + 1}</span>
                </div>
                <p className="text-foreground">{rec}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <div className="flex justify-center gap-4">
        <Button asChild variant="outline" size="lg">
          <Link to="/parent">View Full Report</Link>
        </Button>
        <Button asChild size="lg">
          <Link to="/ai-teacher">Generate Personalized Content</Link>
        </Button>
      </div>
    </div>
  );
}
