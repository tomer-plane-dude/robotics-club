import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Clock, Instagram, Twitter, Youtube } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            {"Interested in joining our team or learning more about our robotics program? We'd love to hear from you!"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Send us a message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">First Name</label>
                  <Input placeholder="Enter your first name" className="bg-background border-border" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Last Name</label>
                  <Input placeholder="Enter your last name" className="bg-background border-border" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                <Input type="email" placeholder="Enter your email" className="bg-background border-border" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Grade Level</label>
                <Input placeholder="e.g., 9th Grade, 10th Grade" className="bg-background border-border" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
                <Textarea
                  placeholder="Tell us about your interest in robotics or any questions you have..."
                  className="bg-background border-border min-h-[120px]"
                />
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Send Message</Button>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Location</h3>
                    <p className="text-muted-foreground">
                      Lincoln High School
                      <br />
                      Engineering Lab, Room 204
                      <br />
                      123 Education Drive
                      <br />
                      Tech City, TC 12345
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Meeting Times</h3>
                    <p className="text-muted-foreground">
                      Regular Meetings:
                      <br />
                      Tuesdays & Thursdays
                      <br />
                      3:30 PM - 5:30 PM
                      <br />
                      <br />
                      Competition Season:
                      <br />
                      Additional Saturday sessions
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Contact Info</h3>
                    <p className="text-muted-foreground">
                      Email: techtitans@lincolnhs.edu
                      <br />
                      Phone: (555) 123-4567
                      <br />
                      Faculty Advisor: Ms. Sarah Chen
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Follow Our Journey</h3>
                <div className="flex space-x-4">
                  <Button variant="outline" size="sm" className="border-border bg-transparent">
                    <Instagram className="h-4 w-4 mr-2" />
                    Instagram
                  </Button>
                  <Button variant="outline" size="sm" className="border-border bg-transparent">
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                  <Button variant="outline" size="sm" className="border-border bg-transparent">
                    <Youtube className="h-4 w-4 mr-2" />
                    YouTube
                  </Button>
                </div>
                <p className="text-muted-foreground text-sm mt-3">
                  Follow us on social media for updates on our latest projects, competition results, and
                  behind-the-scenes content!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
