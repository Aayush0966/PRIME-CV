'use client'

import { User } from "next-auth"
import { useState } from "react"
import { toast } from "sonner"

interface ProfileImageUploadProps {
  userData: User
  onImageChange?: (file: File) => void
}

export default function ProfileImageUpload({ userData, onImageChange }: ProfileImageUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string>(userData.image || '/placeholder-avatar.jpg')
  const [loading, setLoading] = useState(false)

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setPreviewUrl(imageUrl)
      
      const formData = new FormData()
      formData.append('image', file)
      
      setLoading(true)
      try {
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          const errorText = await response.text()
          throw new Error(`Network response was not ok: ${errorText}`)
        }

        const data = await response.json()
        onImageChange?.(file)
        toast.success("Your profile photo has been updated.", {
          duration: 3000,
        })
      } catch (error) {
        console.error('Error uploading image:', error)
        toast.error("Failed to update profile photo.")
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-purple-600/50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg"></div>
      <img
        src={previewUrl}
        alt="Profile"
        className="relative w-32 h-32 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-xl transition-all duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
        <label htmlFor="photo-upload" className="cursor-pointer w-full h-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">Change Photo</span>
        </label>
        <input
          id="photo-upload"
          name="image" 
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />
      </div>
    </div>
  )
} 