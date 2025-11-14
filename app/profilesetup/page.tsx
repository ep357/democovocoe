"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Upload, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"



  const router = useRouter()
  const profileImageRef = useRef<string>("")
  const avatarImgRef = useRef<HTMLImageElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        profileImageRef.current = reader.result as string
        if (avatarImgRef.current) {
          avatarImgRef.current.src = reader.result as string
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const formData = new FormData(e.currentTarget)
    const education = formData.get("education") as string
    const age = formData.get("age") as string
    const jobName = formData.get("jobName") as string
    const bio = formData.get("bio") as string

    // Validation

    // Store profile data (in real app, this would be an API call)

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-purple-200 dark:border-purple-800">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-purple-900 dark:text-purple-100">
            Complete Your Profile
          </CardTitle>
          <p className="text-sm text-purple-700 dark:text-purple-300 mt-2">
            Tell us about yourself to get started
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Profile Picture Upload */}
            <div className="flex flex-col items-center gap-3">
              <Avatar className="w-24 h-24">
                <AvatarImage ref={avatarImgRef} />
                <AvatarFallback className="bg-purple-200 dark:bg-purple-800 text-purple-900 dark:text-purple-100">
                  <Upload className="w-8 h-8" />
                </AvatarFallback>
              </Avatar>
              <Label 
                htmlFor="profile-picture" 
                className="cursor-pointer text-sm font-medium text-purple-700 dark:text-purple-300 hover:text-purple-900 dark:hover:text-purple-100 underline"
              >
                Upload Profile Picture
              </Label>
              <Input
                id="profile-picture"
                name="profile-picture"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Education Qualification */}
            <div className="space-y-2">
              <Label htmlFor="education" className="text-purple-900 dark:text-purple-100">
                Education Qualification
              </Label>
              <Input
                id="education"
                name="education"
                placeholder="e.g., Bachelor's in Computer Science"
                className="border-purple-200 dark:border-purple-800 focus:border-purple-600"
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label htmlFor="age" className="text-purple-900 dark:text-purple-100">
                Age
              </Label>
              <Input
                id="age"
                name="age"
                type="number"
                placeholder="e.g., 25"
                min="18"
                max="100"
                className="border-purple-200 dark:border-purple-800 focus:border-purple-600"
              />
            </div>

            {/* Job Name */}
            <div className="space-y-2">
              <Label htmlFor="jobName" className="text-purple-900 dark:text-purple-100">
                Job / Occupation
              </Label>
              <Input
                id="jobName"
                name="jobName"
                placeholder="e.g., Software Engineer"
                className="border-purple-200 dark:border-purple-800 focus:border-purple-600"
              />
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label htmlFor="bio" className="text-purple-900 dark:text-purple-100">
                Bio
              </Label>
              <Textarea
                id="bio"
                name="bio"
                placeholder="Tell us about yourself, your interests, and what you're looking for..."
                className="border-purple-200 dark:border-purple-800 focus:border-purple-600 min-h-[100px]"
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold"
            >
              Continue to App
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
  }