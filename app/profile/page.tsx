"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { User, Camera, Lock, Key, LogOut, Plus, Trash2, Edit, Save, X } from "lucide-react"
import PasswordStrengthIndicator from "@/components/password-strength-indicator"

// Form schemas
const profileSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  gender: z.string().optional(),
  bio: z.string().optional(),
})

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

const credentialSchema = z.object({
  type: z.string().min(1, "Type is required"),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  accessToken: z.string().min(1, "Access token is required"),
})

type ProfileForm = z.infer<typeof profileSchema>
type ChangePasswordForm = z.infer<typeof changePasswordSchema>
type CredentialForm = z.infer<typeof credentialSchema>

interface Credential {
  id: string
  type: string
  name: string
  description?: string
  createdAt: string
}

const ProfilePage = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isAddCredentialOpen, setIsAddCredentialOpen] = useState(false)
  const [editingCredential, setEditingCredential] = useState<string | null>(null)

  // Mock data
  const [credentials, setCredentials] = useState<Credential[]>([
    {
      id: "1",
      type: "GitHub",
      name: "Personal GitHub",
      description: "Main development account",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      type: "GitHub",
      name: "Work GitHub",
      description: "Company development account",
      createdAt: "2024-01-20",
    },
  ])

  // Profile Form
  const profileForm = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "John Doe",
      gender: "male",
      bio: "Full-stack developer passionate about creating amazing user experiences.",
    },
  })

  // Change Password Form
  const changePasswordForm = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema),
  })

  // Credential Form
  const credentialForm = useForm<CredentialForm>({
    resolver: zodResolver(credentialSchema),
    defaultValues: {
      type: "GitHub",
    },
  })

  const onProfileSubmit = async (data: ProfileForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  const onChangePasswordSubmit = async (data: ChangePasswordForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    changePasswordForm.reset()
    setIsLoading(false)
  }

  const onCredentialSubmit = async (data: CredentialForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (editingCredential) {
      // Update existing credential
      setCredentials(prev => prev.map(cred => 
        cred.id === editingCredential 
          ? { ...cred, ...data, id: editingCredential }
          : cred
      ))
      setEditingCredential(null)
    } else {
      // Add new credential
      const newCredential: Credential = {
        id: Date.now().toString(),
        ...data,
        createdAt: new Date().toISOString().split('T')[0],
      }
      setCredentials(prev => [...prev, newCredential])
    }
    
    credentialForm.reset()
    setIsAddCredentialOpen(false)
    setIsLoading(false)
  }

  const deleteCredential = (id: string) => {
    setCredentials(prev => prev.filter(cred => cred.id !== id))
  }

  const editCredential = (credential: Credential) => {
    setEditingCredential(credential.id)
    credentialForm.reset({
      type: credential.type,
      name: credential.name,
      description: credential.description || "",
      accessToken: "••••••••••••••••", // Masked token
    })
    setIsAddCredentialOpen(true)
  }

  const handleLogout = () => {
    // Handle logout logic
    console.log("Logging out...")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Profile & Settings</h1>
            <p className="text-muted-foreground">Manage your account settings and preferences</p>
          </div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="credentials">Credentials</TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Profile Information
                  </CardTitle>
                  <CardDescription>
                    Update your personal information and profile picture
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src="/placeholder-avatar.jpg" alt="Profile" />
                        <AvatarFallback className="text-lg">JD</AvatarFallback>
                      </Avatar>
                      <div>
                        <Button type="button" variant="outline" size="sm">
                          <Camera className="h-4 w-4 mr-2" />
                          Change Photo
                        </Button>
                        <p className="text-sm text-muted-foreground mt-1">
                          JPG, PNG or GIF. Max size 2MB.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          placeholder="Enter your full name"
                          {...profileForm.register("fullName")}
                        />
                        {profileForm.formState.errors.fullName && (
                          <p className="text-sm text-red-500">
                            {profileForm.formState.errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                          value={profileForm.watch("gender")}
                          onValueChange={(value) => profileForm.setValue("gender", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                        {profileForm.formState.errors.gender && (
                          <p className="text-sm text-red-500">
                            {profileForm.formState.errors.gender.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio (Optional)</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself..."
                        rows={4}
                        {...profileForm.register("bio")}
                      />
                      {profileForm.formState.errors.bio && (
                        <p className="text-sm text-red-500">
                          {profileForm.formState.errors.bio.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Change Password
                  </CardTitle>
                  <CardDescription>
                    Update your password to keep your account secure
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={changePasswordForm.handleSubmit(onChangePasswordSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showCurrentPassword ? "text" : "password"}
                          placeholder="Enter current password"
                          {...changePasswordForm.register("currentPassword")}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        >
                          {showCurrentPassword ? "Hide" : "Show"}
                        </Button>
                      </div>
                      {changePasswordForm.formState.errors.currentPassword && (
                        <p className="text-sm text-red-500">
                          {changePasswordForm.formState.errors.currentPassword.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <div className="relative">
                        <Input
                          id="newPassword"
                          type={showNewPassword ? "text" : "password"}
                          placeholder="Enter new password"
                          {...changePasswordForm.register("newPassword")}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        >
                          {showNewPassword ? "Hide" : "Show"}
                        </Button>
                      </div>
                      {changePasswordForm.formState.errors.newPassword && (
                        <p className="text-sm text-red-500">
                          {changePasswordForm.formState.errors.newPassword.message}
                        </p>
                      )}
                      <PasswordStrengthIndicator password={changePasswordForm.watch("newPassword") || ""} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm new password"
                          {...changePasswordForm.register("confirmPassword")}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? "Hide" : "Show"}
                        </Button>
                      </div>
                      {changePasswordForm.formState.errors.confirmPassword && (
                        <p className="text-sm text-red-500">
                          {changePasswordForm.formState.errors.confirmPassword.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? "Updating..." : "Update Password"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Credentials Tab */}
            <TabsContent value="credentials" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Key className="h-5 w-5" />
                        Credential Management
                      </CardTitle>
                      <CardDescription>
                        Manage your API credentials and access tokens
                      </CardDescription>
                    </div>
                    <Dialog open={isAddCredentialOpen} onOpenChange={setIsAddCredentialOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Credential
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {editingCredential ? "Edit Credential" : "Add New Credential"}
                          </DialogTitle>
                          <DialogDescription>
                            {editingCredential 
                              ? "Update your credential information" 
                              : "Add a new API credential to your account"
                            }
                          </DialogDescription>
                        </DialogHeader>
                        
                        <form onSubmit={credentialForm.handleSubmit(onCredentialSubmit)} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="type">Type</Label>
                            <Select
                              value={credentialForm.watch("type")}
                              onValueChange={(value) => credentialForm.setValue("type", value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select credential type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="GitHub">GitHub</SelectItem>
                                <SelectItem value="GitLab">GitLab</SelectItem>
                                <SelectItem value="Bitbucket">Bitbucket</SelectItem>
                              </SelectContent>
                            </Select>
                            {credentialForm.formState.errors.type && (
                              <p className="text-sm text-red-500">
                                {credentialForm.formState.errors.type.message}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="name">Credential Name</Label>
                            <Input
                              id="name"
                              placeholder="Enter credential name"
                              {...credentialForm.register("name")}
                            />
                            {credentialForm.formState.errors.name && (
                              <p className="text-sm text-red-500">
                                {credentialForm.formState.errors.name.message}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="description">Description (Optional)</Label>
                            <Textarea
                              id="description"
                              placeholder="Enter description"
                              rows={3}
                              {...credentialForm.register("description")}
                            />
                            {credentialForm.formState.errors.description && (
                              <p className="text-sm text-red-500">
                                {credentialForm.formState.errors.description.message}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="accessToken">Access Token</Label>
                            <Textarea
                              id="accessToken"
                              placeholder="Enter access token"
                              rows={4}
                              {...credentialForm.register("accessToken")}
                            />
                            {credentialForm.formState.errors.accessToken && (
                              <p className="text-sm text-red-500">
                                {credentialForm.formState.errors.accessToken.message}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <Button type="submit" disabled={isLoading} className="flex-1">
                              {isLoading ? "Saving..." : editingCredential ? "Update" : "Save"} Credential
                            </Button>
                            {editingCredential && (
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                  setEditingCredential(null)
                                  credentialForm.reset()
                                  setIsAddCredentialOpen(false)
                                }}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {credentials.map((credential) => (
                      <motion.div
                        key={credential.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{credential.name}</h3>
                            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                              {credential.type}
                            </span>
                          </div>
                          {credential.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {credential.description}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">
                            Added on {new Date(credential.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => editCredential(credential)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteCredential(credential.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                    
                    {credentials.length === 0 && (
                      <div className="text-center py-8">
                        <Key className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-medium mb-2">No credentials yet</h3>
                        <p className="text-muted-foreground mb-4">
                          Add your first API credential to get started
                        </p>
                        <Button onClick={() => setIsAddCredentialOpen(true)}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Credential
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Logout Section */}
          <Card className="mt-8">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Account Actions</h3>
                  <p className="text-sm text-muted-foreground">
                    Sign out of your account
                  </p>
                </div>
                <Button variant="destructive" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default ProfilePage






