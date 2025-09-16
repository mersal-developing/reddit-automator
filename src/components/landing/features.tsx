import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Target, BarChart3, FileText, Users, Zap } from "lucide-react"

const features = [
  {
    title: "AI Content Generation",
    description: "Create engaging Reddit posts and comments with AI that understands community culture.",
    icon: MessageSquare,
  },
  {
    title: "Lead Generation",
    description: "Identify and convert Reddit users into qualified leads for your business.",
    icon: Target,
  },
  {
    title: "Advanced Analytics",
    description: "Track performance, engagement, and ROI across all your Reddit activities.",
    icon: BarChart3,
  },
  {
    title: "Content Templates",
    description: "Access hundreds of proven templates for different industries and use cases.",
    icon: FileText,
  },
  {
    title: "Community Management",
    description: "Monitor and engage with multiple Reddit communities from one dashboard.",
    icon: Users,
  },
  {
    title: "Automation Tools",
    description: "Automate posting, commenting, and lead follow-up to scale your efforts.",
    icon: Zap,
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-4 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive Reddit marketing tools designed to help businesses grow their presence and generate leads.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}