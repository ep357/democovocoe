"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Compass, Heart, TrendingUp, Settings, ChevronRight, Calendar, Users, Star, Award } from "lucide-react"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AppPage() {
  return (
         <div className="min-h-screen bg-[#181a20] flex items-center justify-center"> 
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 ">
      <div className="max-w-md mx-auto md:max-w-2xl p- pb-8">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white border-none p-4 text-center rounded-b-xl mb-4">
          <CardContent className="p-4 text-center">
            <p className="text-sm font-medium mb-2">More features and mobile app coming soon !</p>
            <Button variant="secondary" size="sm" className="bg-white text-purple-700 hover:bg-purple-50">
              STAY UPDATED!
            </Button>
          </CardContent>
        </div>

        {/* Welcome Card */}
        <Card className="bg-gradient-to-r from-purple-600 to-purple-700 text-white border-none mb-4">
          <CardHeader className="p-6">
            <CardTitle className="text-3xl font-bold mb-2">Welcome to Mingval !</CardTitle>
            <p className="text-sm opacity-90 mb-4">Find the partner you desire</p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Upcoming Festival: Navratri</p>
                <p className="text-xs opacity-90">September 21, 2025</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 text-center">
                <div className="text-3xl font-bold">15</div>
                <div className="text-xs">days left</div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Quick Stats */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-3">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-3">
            <Card className="border-purple-200 dark:border-purple-800">
              <CardContent className="p-4 text-center">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">12</div>
                <p className="text-xs text-purple-700 dark:text-purple-300">Featured Events</p>
              </CardContent>
            </Card>
            <Card className="border-purple-200 dark:border-purple-800">
              <CardContent className="p-4 text-center">
                <Users className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">248</div>
                <p className="text-xs text-purple-700 dark:text-purple-300">Active Partners</p>
              </CardContent>
            </Card>
            <Card className="border-purple-200 dark:border-purple-800">
              <CardContent className="p-4 text-center">
                <Star className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">8</div>
                <p className="text-xs text-purple-700 dark:text-purple-300">Events This Week</p>
              </CardContent>
            </Card>
            <Card className="border-purple-200 dark:border-purple-800">
              <CardContent className="p-4 text-center">
                <Award className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">4.8</div>
                <p className="text-xs text-purple-700 dark:text-purple-300">Avg Rating</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* User Profile Card */}
        <Link href="/app/profile">
          <Card className="bg-white dark:bg-purple-900 border-purple-200 dark:border-purple-800 mb-4 cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4 flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
                <AvatarFallback>AP</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-bold text-purple-900 dark:text-purple-100">Ananya Pandey</h3>
                <p className="text-sm text-purple-700 dark:text-purple-300">19 years old • 3+ years</p>
              </div>
              <div className="text-right">
                <div className="flex gap-3">
                  <div>
                    <div className="text-lg font-bold text-purple-600">24</div>
                    <div className="text-xs text-purple-700 dark:text-purple-300">Sessions</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-green-600">4.8</div>
                    <div className="text-xs text-purple-700 dark:text-purple-300">Rating</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link href="/app/discover">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-white border-none cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-32">
                <Compass className="w-10 h-10 mb-2" />
                <p className="text-sm font-bold">DISCOVER</p>
                <p className="text-xs">EVENTS</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/app/match">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-white border-none cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-32">
                <Heart className="w-10 h-10 mb-2" />
                <p className="text-sm font-bold">FIND</p>
                <p className="text-xs">MATCH</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/app/trending">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-white border-none cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-32">
                <TrendingUp className="w-10 h-10 mb-2" />
                <p className="text-sm font-bold">TRENDING</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/app/settings">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-white border-none cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-32">
                <Settings className="w-10 h-10 mb-2" />
                <p className="text-sm font-bold">SETTINGS</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Trendy Events Section */}
        <div className="mb-4">
          <Link href="/app/discover" className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-purple-900 dark:text-purple-100">Trendy Events !!</h2>
            <ChevronRight className="w-5 h-5 text-purple-700 dark:text-purple-300" />
          </Link>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-none min-w-[160px] flex-shrink-0">
              <CardContent className="p-4 h-32 flex items-end">
                <p className="text-white text-sm font-medium">Thanksgiving Event 1</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-none min-w-[160px] flex-shrink-0">
              <CardContent className="p-4 h-32 flex items-end">
                <p className="text-white text-sm font-medium">Christmas eve part</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Find Your Match Section */}
        <div className="mb-4">
          <Link href="/app/match" className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-purple-900 dark:text-purple-100">Find your match !!</h2>
            <ChevronRight className="w-5 h-5 text-purple-700 dark:text-purple-300" />
          </Link>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-none min-w-[120px] flex-shrink-0">
              <CardContent className="p-4 h-32 flex flex-col justify-end">
                <p className="text-white text-sm font-medium">Akshay kumar</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-none min-w-[120px] flex-shrink-0">
              <CardContent className="p-4 h-32 flex flex-col justify-end">
                <p className="text-white text-sm font-medium">Katrina kaif</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-none min-w-[120px] flex-shrink-0">
              <CardContent className="p-4 h-32 flex flex-col justify-end">
                <p className="text-white text-sm font-medium">ajay d</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <Card className="bg-gradient-to-r from-purple-600 to-purple-700 text-white border-none">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-bold mb-2">More Features and</h3>
            <h3 className="text-xl font-bold">updates coming soon</h3>
          </CardContent>
        </Card>
      </div>
    </div>
    </div>
  )
}