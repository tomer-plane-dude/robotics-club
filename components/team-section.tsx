import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail } from "lucide-react"

export function TeamSection() {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "Team Captain",
      grade: "12th Grade",
      specialties: ["Programming", "AI/ML", "Team Leadership"],
      image: "/student-leader-robotics-team-captain.jpg",
    },
    {
      name: "Sarah Johnson",
      role: "Lead Engineer",
      grade: "11th Grade",
      specialties: ["Mechanical Design", "CAD", "3D Printing"],
      image: "/female-student-engineer-robotics.jpg",
    },
    {
      name: "Marcus Rodriguez",
      role: "Programming Lead",
      grade: "12th Grade",
      specialties: ["Software Development", "Autonomous Systems", "Sensors"],
      image: "/student-programmer-robotics-coding.jpg",
    },
    {
      name: "Emma Thompson",
      role: "Electronics Specialist",
      grade: "10th Grade",
      specialties: ["Circuit Design", "Embedded Systems", "Hardware"],
      image: "/student-electronics-engineer-circuits.jpg",
    },
  ]

  return (
    <section id="team" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Meet Our Team</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {
              "Our diverse team of talented students brings together expertise in programming, engineering, design, and innovation to create exceptional robotics solutions."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-6 text-center">
                <div className="relative mb-4">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-primary/20"
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-1">{member.role}</p>
                <p className="text-sm text-muted-foreground mb-3">{member.grade}</p>
                <div className="flex flex-wrap gap-1 justify-center mb-4">
                  {member.specialties.map((specialty, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
                <div className="flex justify-center space-x-2">
                  <Github className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                  <Linkedin className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                  <Mail className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Join Our Growing Team</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {
              "We're always looking for passionate students interested in robotics, programming, and engineering. No prior experience required – just enthusiasm to learn!"
            }
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-2">Open Positions</div>
              <div className="text-muted-foreground">Programmers, Designers, Engineers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">Meeting Time</div>
              <div className="text-muted-foreground">Tuesdays & Thursdays, 3:30-5:30 PM</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-2">Location</div>
              <div className="text-muted-foreground">Engineering Lab, Room 204</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
