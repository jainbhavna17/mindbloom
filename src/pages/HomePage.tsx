import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Stethoscope, UserCog, ArrowRight, Brain, Heart, Sparkles } from "lucide-react";
import mascot from "@/assets/mascot.png";
import heroBg from "@/assets/hero-bg.png";

const roles = [
  {
    id: "parent",
    title: "I'm a Parent",
    description: "Track your child's progress, view reports, and collaborate with specialists",
    icon: Users,
    href: "/parent",
    color: "bg-primary hover:bg-primary/90",
  },
  {
    id: "therapist",
    title: "I'm a Therapist",
    description: "Access detailed analytics, add session notes, and manage treatment plans",
    icon: Stethoscope,
    href: "/parent",
    color: "bg-secondary hover:bg-secondary/90",
  },
  {
    id: "specialist",
    title: "I'm a Specialist",
    description: "Create custom content, assign learning tasks, and collaborate with teams",
    icon: UserCog,
    href: "/specialist",
    color: "bg-accent-foreground hover:bg-accent-foreground/90",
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
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <img 
                src={mascot} 
                alt="Nesty the Learning Owl" 
                className="w-24 h-24 md:w-32 md:h-32 animate-bounce"
                style={{ animationDuration: '2s' }}
              />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Welcome to <span className="text-primary">NeuroNest</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              A personalized learning platform designed for special-needs children, using 
              EEG-based attention analysis and AI-powered adaptive pedagogy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link to="/dashboard">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8">
                <Link to="/assessment">Start Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Choose Your Role</h2>
            <p className="text-muted-foreground">Select how you'll be using NeuroNest today</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {roles.map((role) => (
              <Card key={role.id} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-4 rounded-2xl ${role.color} text-primary-foreground mb-4 group-hover:scale-110 transition-transform`}>
                    <role.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{role.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{role.description}</p>
                  <Button asChild variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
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
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Why NeuroNest?</h2>
            <p className="text-muted-foreground">Powered by science, designed with love</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="inline-flex p-4 rounded-2xl bg-accent mb-4">
                  <feature.icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Ready to Begin?</h2>
          <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
            Start with our 7-session assessment to discover your child's unique Learning DNA profile.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link to="/assessment">
              Start Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
