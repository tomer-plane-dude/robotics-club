import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Calendar, MapPin, Medal } from "lucide-react"

export function CompetitionsSection() {
  const competitions = [
    {
      name: "FIRST Robotics Competition",
      date: "March 2024",
      location: "Regional Championship",
      result: "1st Place",
      status: "completed",
      description: "Dominated the regional competition with our autonomous robot design.",
      image: "/robotics-competition-arena-first-place-trophy.jpg",
    },
    {
      name: "VEX Robotics World Championship",
      date: "April 2024",
      location: "Dallas, TX",
      result: "3rd Place",
      status: "completed",
      description: "Competed against teams from around the world in the ultimate robotics challenge.",
      image: "/vex-robotics-world-championship-competition.jpg",
    },
    {
      name: "State Engineering Fair",
      date: "February 2024",
      location: "State University",
      result: "Innovation Award",
      status: "completed",
      description: "Recognized for our innovative approach to autonomous navigation systems.",
      image: "/engineering-fair-innovation-award-robotics.jpg",
    },
    {
      name: "National Robotics Challenge",
      date: "May 2024",
      location: "Washington, DC",
      result: "Qualified",
      status: "upcoming",
      description: "Preparing for the national competition with our latest robot design.",
      image: "/national-robotics-challenge-preparation.jpg",
    },
  ]

  const achievements = [
    { title: "Regional Champions", count: "3x", icon: Trophy },
    { title: "State Qualifiers", count: "5x", icon: Medal },
    { title: "Innovation Awards", count: "7", icon: Trophy },
    { title: "Team Spirit Awards", count: "4", icon: Medal },
  ]

  return (
    <section id="competitions" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Competitions & Achievements
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {
              "Our team consistently performs at the highest levels in regional, state, and national robotics competitions, earning recognition for both technical excellence and innovation."
            }
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {achievements.map((achievement, index) => (
            <Card key={index} className="bg-card border-border text-center">
              <CardContent className="p-6">
                <achievement.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground mb-1">{achievement.count}</div>
                <div className="text-sm text-muted-foreground">{achievement.title}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Competitions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {competitions.map((competition, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
              <div className="relative">
                <img
                  src={competition.image || "/placeholder.svg"}
                  alt={competition.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <Badge
                  className={`absolute top-4 right-4 ${
                    competition.status === "completed"
                      ? "bg-accent text-accent-foreground"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  {competition.status === "completed" ? "Completed" : "Upcoming"}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-foreground">{competition.name}</CardTitle>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{competition.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{competition.location}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="border-primary text-primary">
                    {competition.result}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-sm">{competition.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Competition Season 2024-2025</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {
              "We're gearing up for another exciting competition season. Follow our journey as we design, build, and compete with our latest robot innovations."
            }
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">Next Competition</div>
              <div className="text-muted-foreground">Regional Qualifier - January 2025</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-2">Robot Status</div>
              <div className="text-muted-foreground">Design Phase - 75% Complete</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">Team Goal</div>
              <div className="text-muted-foreground">World Championship Qualification</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
