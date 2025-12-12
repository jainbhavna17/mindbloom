import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Stethoscope, UserCog, ArrowRight, Brain, Heart, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const roles = [
  {
    id: "parent",
    title: "I'm a Parent",
    description: "Track your child's progress, view reports, and collaborate with specialists",
    icon: Users,
    href: "/parent",
    color: "bg-primary/20 text-primary",
  },
  {
    id: "therapist",
    title: "I'm a Therapist",
    description: "Access detailed analytics, add session notes, and manage treatment plans",
    icon: Stethoscope,
    href: "/specialist",
    color: "bg-secondary/20 text-secondary",
  },
  {
    id: "specialist",
    title: "I'm a Specialist",
    description: "Create custom content, assign learning tasks, and collaborate with teams",
    icon: UserCog,
    href: "/specialist",
    color: "bg-accent/20 text-accent-foreground",
  },
];

const features = [
  {
    icon: Brain,
    title: "EEG-Based Attention Analysis",
    description: "Real-time monitoring of attention, focus, and engagement levels during learning sessions",
  },
  {
    icon: Heart,
    title: "Personalized Learning Paths",
    description: "Adaptive pedagogy that adjusts to each child's unique learning DNA profile",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Content",
    description: "Generate custom lessons, worksheets, and stories tailored to individual needs",
  },
];

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center p-2 px-4 mb-8 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Personalized Learning</span>
            </div>

            <div className="flex flex-col items-center justify-center mb-10 gap-6">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary/30 to-secondary/30 blur-2xl opacity-50 group-hover:opacity-75 transition duration-500" />
                <img src={logo} alt="MindBloom Logo" className="relative w-40 h-40 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105" />
              </div>
              <span className="text-5xl font-serif font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white/80 via-white/90 to-white animate-fade-in">
                MindBloom
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/70">

              Your Child's <br />
              <span className="text-primary">Full Potential</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              MindBloom combines EEG technology with adaptive AI to create a learning experience that evolves with your child.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="text-lg px-8 h-14 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300">
                <Link to={isAuthenticated ? "/dashboard" : "/login"}>
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 h-14 rounded-full border-white/10 hover:bg-white/5 backdrop-blur-sm">
                <Link to="/assessment">Start Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Choose Your Path</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Select the role that best describes you to get a personalized experience.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {roles.map((role) => (
              <Card key={role.id} className="group relative overflow-hidden border-white/5 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className={`inline-flex p-4 rounded-2xl ${role.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <role.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{role.title}</h3>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{role.description}</p>
                  <Button asChild variant="ghost" className="w-full group-hover:bg-white/10">
                    <Link to={role.href}>
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-20 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="inline-flex p-5 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 mb-6 group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2.5rem] p-12 text-center border border-white/10 backdrop-blur-md relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />

            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Learning?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Start with our 7-session assessment to discover your child's unique Learning DNA profile today.
            </p>
            <Button asChild size="lg" className="text-lg px-10 h-14 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25">
              <Link to="/assessment">
                Start Free Assessment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
