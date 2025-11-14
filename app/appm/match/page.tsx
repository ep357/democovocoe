"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, MapPin, Briefcase, Star, Check } from "lucide-react"
import Link from "next/link"

export default function MatchPage() {
  const partners = [
    {
      id: 1,
      name: "Ananya Pandey",
      age: 19,
      location: "Mayur Vihar",
      distance: "2.5 km",
      rating: 4.5,
      occupation: "Student",
      bio: "Passionate about traditional dance and festivals. Looking for someone to share the joy of Navratri.",
      danceStyles: ["Garba", "Dandiya", "Traditional"],
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ananya"
    },
    {
      id: 2,
      name: "Priya Sharma",
      age: 22,
      location: "Lajpat Nagar",
      distance: "1.8 km",
      rating: 4.7,
      occupation: "Dance Instructor",
      bio: "Professional dancer with expertise in folk dance forms. Love to teach and learn new moves.",
      danceStyles: ["Garba", "Folk Dance"],
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-purple-600 text-white p-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/app">
              <Button variant="ghost" size="icon" className="text-white hover:bg-purple-700">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Partner Match</h1>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
            <Input
              placeholder="Search partners, skills..."
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="p-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-4">
            <Badge className="bg-purple-600 hover:bg-purple-700 text-white whitespace-nowrap">All Partners</Badge>
            <Badge variant="outline" className="border-purple-300 text-purple-700 whitespace-nowrap">garba</Badge>
            <Badge variant="outline" className="border-purple-300 text-purple-700 whitespace-nowrap">dandiya</Badge>
            <Badge variant="outline" className="border-purple-300 text-purple-700 whitespace-nowrap">beginner</Badge>
          </div>

          {/* Partner Cards */}
          <div className="space-y-4">
            {partners.map((partner) => (
              <Card key={partner.id} className="overflow-hidden">
                {/* Image */}
                <div className="relative h-48 bg-gradient-to-br from-purple-400 to-purple-600">
                  <div className="absolute top-3 left-3 bg-purple-600 text-white px-2 py-1 rounded text-xs font-medium">
                    {partner.distance}
                  </div>
                  <div className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 rounded flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    <span className="text-xs font-medium">{partner.rating}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white rounded-full p-2">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                </div>

                <CardContent className="p-4">
                  {/* Name and Details */}
                  <h3 className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-1">
                    {partner.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300 mb-3">
                    <span>Age: {partner.age} years old</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {partner.location}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300 mb-3">
                    <Briefcase className="w-4 h-4" />
                    <span>{partner.occupation}</span>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-purple-800 dark:text-purple-200 mb-3">
                    {partner.bio}
                  </p>

                  {/* Dance Styles */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {partner.danceStyles.map((style) => (
                      <Badge key={style} className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                        {style}
                      </Badge>
                    ))}
                  </div>

                  {/* Engage Button */}
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold">
                    Engage!
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}