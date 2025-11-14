"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, GraduationCap, Briefcase, Cake, Edit } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-purple-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/app">
              <Button variant="ghost" size="icon" className="text-white hover:bg-purple-700">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">My Profile</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-purple-700">
            <Edit className="w-5 h-5" />
          </Button>
        </div>

        {/* Cover Image */}
        <div className="relative h-32 bg-gradient-to-r from-purple-500 to-purple-700">
          <div className="absolute -bottom-12 left-6">
            <Avatar className="w-24 h-24 border-4 border-white dark:border-purple-900">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
              <AvatarFallback>AP</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Profile Content */}
        <div className="p-4 pt-16">
          {/* Name and Age */}
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-purple-900 dark:text-purple-100">Ananya Pandey</h2>
            <p className="text-sm text-purple-700 dark:text-purple-300">19 years old • 3+ years</p>
          </div>

          {/* About Me */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-2">About Me</h3>
              <p className="text-sm text-purple-800 dark:text-purple-200">
                Passionate about traditional dance and festivals. Looking for someone to share the joy of Navratri.
              </p>
            </CardContent>
          </Card>

          {/* Details */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-3">Details</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium text-purple-900 dark:text-purple-100">Location</p>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Mayur Vihar, Delhi</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium text-purple-900 dark:text-purple-100">College</p>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Delhi University</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium text-purple-900 dark:text-purple-100">Job</p>
                    <p className="text-sm text-purple-700 dark:text-purple-300">Student</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Cake className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium text-purple-900 dark:text-purple-100">Age</p>
                    <p className="text-sm text-purple-700 dark:text-purple-300">19 years old</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dance Styles */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-3">Dance Styles</h3>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">Garba</Badge>
                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">Dandiya</Badge>
                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">Traditional</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Available Days */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-3">Available Days</h3>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="text-purple-700 border-purple-300">Monday</Button>
                <Button variant="outline" className="text-purple-700 border-purple-300">Tuesday</Button>
                <Button variant="outline" className="text-purple-700 border-purple-300">Wednesday</Button>
                <Button variant="outline" className="text-purple-700 border-purple-300">Thursday</Button>
                <Button className="bg-purple-600 hover:bg-purple-700 col-span-2">Friday</Button>
                <Button className="bg-purple-600 hover:bg-purple-700">Saturday</Button>
                <Button className="bg-purple-600 hover:bg-purple-700">Sunday</Button>
              </div>
            </CardContent>
          </Card>

          {/* My Stats */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-3">My Stats</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-purple-600">24</div>
                  <p className="text-xs text-purple-700 dark:text-purple-300">Sessions</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">4.8</div>
                  <p className="text-xs text-purple-700 dark:text-purple-300">Rating</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600">3</div>
                  <p className="text-xs text-purple-700 dark:text-purple-300">Years Exp</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}