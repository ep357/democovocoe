"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Sun, HelpCircle, FileText, Info, LogOut, Trash2, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  return (
    <div className="min-h-screen ">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-purple-600 text-white p-4 flex items-center gap-3">
          <Link href="/app">
            <Button variant="ghost" size="icon" className="text-white hover:bg-purple-700">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold max-w text-center">Settings</h1>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Settings Options */}
          <div className="space-y-3 mb-6">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <Sun className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100">Theme</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Light mode</p>
                </div>
                <ChevronRight className="w-5 h-5 text-purple-400" />
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100">Support</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Contact us for help</p>
                </div>
                <ChevronRight className="w-5 h-5 text-purple-400" />
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100">Community Guidelines</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Rules and guidelines</p>
                </div>
                <ChevronRight className="w-5 h-5 text-purple-400" />
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <Info className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100">About the App</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Learn more about Mingval</p>
                </div>
                <ChevronRight className="w-5 h-5 text-purple-400" />
              </CardContent>
            </Card>
          </div>

          {/* Account Section */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-purple-900 dark:text-purple-100">Account</h2>
            
            <Card className="cursor-pointer hover:shadow-lg transition-shadow border-orange-200">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                  <LogOut className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-700 dark:text-orange-400">Sign Out</h3>
                  <p className="text-sm text-orange-600 dark:text-orange-500">Sign out of your account</p>
                </div>
                <ChevronRight className="w-5 h-5 text-orange-400" />
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow border-red-200">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-red-700 dark:text-red-400">Delete Account</h3>
                  <p className="text-sm text-red-600 dark:text-red-500">Permanently delete your account</p>
                </div>
                <ChevronRight className="w-5 h-5 text-red-400" />
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 text-sm text-purple-700 dark:text-purple-300">
            <p className="font-medium">Mingval - Festival Social Matching</p>
            <p className="text-xs mt-1">Version 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  )
}
