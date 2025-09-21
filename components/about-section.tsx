import { Card, CardContent } from "@/components/ui/card"
import { Bot, Users, Trophy, Lightbulb } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Bot,
      title: "Advanced Robotics",
      description: "Design and build cutting-edge robots using the latest technology and programming languages.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work alongside passionate peers in a supportive environment that fosters creativity and learning.",
    },
    {
      icon: Trophy,
      title: "Competitive Excellence",
      description: "Compete in regional and national robotics competitions, showcasing our innovative solutions.",
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Explore emerging technologies like AI, machine learning, and autonomous systems.",
    },
  ]

  return (
    <section id="about" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">About TechTitans</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {
              "We're a passionate community of high school students dedicated to pushing the boundaries of robotics and engineering. Our club combines technical excellence with creative problem-solving to build robots that compete at the highest levels."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
              <CardContent className="p-6 text-center">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card border border-border rounded-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground mb-4">
                {
                  "To inspire and educate the next generation of engineers, programmers, and innovators through hands-on robotics experience. We believe in learning by doing, failing fast, and iterating towards excellence."
                }
              </p>
              <p className="text-muted-foreground">
                {
                  "Our club provides a platform for students to explore STEM fields, develop technical skills, and build lasting friendships while working on challenging and rewarding projects."
                }
              </p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-foreground mb-4">What We Do</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Design and build competition robots</li>
                <li>• Learn programming languages (Python, C++, Java)</li>
                <li>• 3D modeling and CAD design</li>
                <li>• Electronics and circuit design</li>
                <li>• Project management and teamwork</li>
                <li>• Community outreach and mentoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
