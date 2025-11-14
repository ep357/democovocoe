"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, MapPin, Calendar, Users, Star, Bookmark } from "lucide-react"
import Link from "next/link"

export default function DiscoverPage() {
  const events = [
    {
      id: 1,
      name: "Grand Navratri Celebration",
      location: "Pragati Maidan, Delhi",
      date: "23-09-2025 at 7:00pm",
      attending: 202,
      distance: "2.5 km",
      rating: 4.5,
      description: "Traditional Garba and Dandiya with live music and authentic Gujarati food",
      tags: ["Garba", "Dandiya", "Traditional"],
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      name: "Modern Fusion Dandiya Night",
      location: "CP Central Park, Delhi",
      date: "24-09-2025 at 8:00pm",
      attending: 156,
      distance: "1.8 km",
      rating: 4.7,
      description: "Contemporary Dandiya with DJ music and modern choreography",
      tags: ["Dandiya", "Modern", "DJ"],
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-purple-600 text-white p-4">
          <div className="flex items-center justify-center mb-4 relative">
            <Link href="/app" className="absolute left-0">
              <Button variant="ghost" size="icon" className="text-white hover:bg-purple-700">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Discover Events</h1>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
            <Input
              placeholder="Search events, venues..."
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="p-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-4">
            <Badge className="bg-purple-600 hover:bg-purple-700 text-white whitespace-nowrap">All Events</Badge>
            <Badge variant="outline" className="border-purple-300 text-purple-700 whitespace-nowrap">navratri</Badge>
            <Badge variant="outline" className="border-purple-300 text-purple-700 whitespace-nowrap">dandiya</Badge>
            <Badge variant="outline" className="border-purple-300 text-purple-700 whitespace-nowrap">garba</Badge>
          </div>

          {/* Event Cards */}
          <div className="space-y-4">
            {events.map((event) => (
              <Card key={event.id} className="overflow-hidden">
                {/* Image */}
                <div className="relative h-48 bg-gradient-to-br from-purple-400 to-purple-600">
                  <img
                    src={event.image}
                    alt={event.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-purple-600 text-white px-2 py-1 rounded text-xs font-medium">
                    {event.distance}
                  </div>
                  <div className="absolute top-3 right-3 bg-purple-600 text-white px-2 py-1 rounded flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    <span className="text-xs font-medium">{event.rating}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white rounded-full p-2">
                    <Bookmark className="w-5 h-5 text-purple-600" />
                  </div>
                </div>

                <CardContent className="p-4">
                  {/* Event Name */}
                  <h3 className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-3">
                    {event.name}
                  </h3>

                  {/* Event Details */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-purple-700 dark:text-purple-300">
                      <Users className="w-4 h-4" />
                      <span>{event.attending} attending</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-purple-800 dark:text-purple-200 mb-3">
                    {event.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {event.tags.map((tag) => (
                      <Badge key={tag} className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold">
                      Join Event
                    </Button>
                    <Button variant="outline" className="border-purple-300 text-purple-700">
                      Save
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}