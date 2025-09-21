import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Play } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Autonomous Navigation Robot",
      description:
        "Advanced robot capable of autonomous navigation using computer vision and machine learning algorithms.",
      technologies: ["Python", "OpenCV", "TensorFlow", "ROS"],
      status: "Completed",
      image: "/autonomous-robot-navigation-computer-vision.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Robotic Arm Controller",
      description: "Precision robotic arm with 6 degrees of freedom, controlled via custom software interface.",
      technologies: ["C++", "Arduino", "Servo Control", "3D Printing"],
      status: "In Progress",
      image: "/robotic-arm-6dof-precision-control.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Smart Home Automation",
      description: "IoT-based home automation system with voice control and mobile app integration.",
      technologies: ["IoT", "Raspberry Pi", "Node.js", "React Native"],
      status: "Completed",
      image: "/smart-home-automation-iot-raspberry-pi.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Competition Bot 2024",
      description:
        "Our latest competition robot designed for the FIRST Robotics Competition with advanced scoring mechanisms.",
      technologies: ["Java", "WPILib", "CAD Design", "Pneumatics"],
      status: "Competition Ready",
      image: "/first-robotics-competition-robot-2024.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "Drone Swarm Coordination",
      description: "Multi-drone system with coordinated flight patterns and obstacle avoidance capabilities.",
      technologies: ["Python", "DroneKit", "Computer Vision", "Swarm Intelligence"],
      status: "Research Phase",
      image: "/drone-swarm-coordination-multiple-drones.jpg",
      github: "#",
      demo: "#",
    },
    {
      title: "AI-Powered Sorting System",
      description: "Automated sorting system using machine learning for object recognition and classification.",
      technologies: ["Python", "PyTorch", "Computer Vision", "Conveyor Systems"],
      status: "Prototype",
      image: "/ai-sorting-system-machine-learning-conveyor.jpg",
      github: "#",
      demo: "#",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-accent text-accent-foreground"
      case "Competition Ready":
        return "bg-primary text-primary-foreground"
      case "In Progress":
        return "bg-secondary text-secondary-foreground"
      case "Prototype":
        return "bg-muted text-muted-foreground"
      case "Research Phase":
        return "bg-card text-card-foreground border border-border"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {
              "Explore our innovative robotics projects, from competition robots to research prototypes. Each project showcases our team's technical skills and creative problem-solving abilities."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <div className="relative">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <Badge className={`absolute top-4 right-4 ${getStatusColor(project.status)}`}>{project.status}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-foreground text-lg">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs border-primary/30 text-primary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Github className="h-4 w-4 mr-1" />
                    Code
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Play className="h-4 w-4 mr-1" />
                    Demo
                  </Button>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Open Source & Collaboration</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {
              "Many of our projects are open source and available on GitHub. We believe in sharing knowledge and collaborating with the global robotics community."
            }
          </p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Github className="h-4 w-4 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  )
}
