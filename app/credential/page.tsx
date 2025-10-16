"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Key, Plus, Trash2, Edit, Save, X, Eye, EyeOff, Copy, Check } from "lucide-react"

// Form schema
const credentialSchema = z.object({
  type: z.string().min(1, "Type is required"),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  accessToken: z.string().min(1, "Access token is required"),
})

type CredentialForm = z.infer<typeof credentialSchema>

interface Credential {
  id: string
  type: string
  name: string
  description?: string
  accessToken: string
  createdAt: string
  isVisible: boolean
}

const CredentialPage = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [isAddCredentialOpen, setIsAddCredentialOpen] = useState(false)
  const [editingCredential, setEditingCredential] = useState<string | null>(null)
  const [showTokens, setShowTokens] = useState<Set<string>>(new Set())
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set())
  const [showFormToken, setShowFormToken] = useState(false)

  const [credentials, setCredentials] = useState<Credential[]>([
    {
      id: "1",
      type: "GitHub",
      name: "Personal GitHub",
      description: "Main development account",
      accessToken: "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      createdAt: "2024-01-15",
      isVisible: false,
    },
    {
      id: "2",
      type: "GitHub",
      name: "Work GitHub",
      description: "Company development account",
      accessToken: "ghp_yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
      createdAt: "2024-01-20",
      isVisible: false,
    },
    {
      id: "3",
      type: "GitLab",
      name: "GitLab CI/CD",
      description: "CI/CD pipeline credentials",
      accessToken: "glpat-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      createdAt: "2024-01-25",
      isVisible: false,
    },
  ])

  const credentialForm = useForm<CredentialForm>({
    resolver: zodResolver(credentialSchema),
    defaultValues: {
      type: "GitHub",
    },
  })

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
        isVisible: false,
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
      accessToken: credential.accessToken,
    })
    setIsAddCredentialOpen(true)
  }

  const toggleTokenVisibility = (id: string) => {
    setShowTokens(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const copyToClipboard = async (text: string, itemId: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedItems(prev => {
        const newSet = new Set(prev)
        newSet.add(itemId)
        return newSet
      })
      setTimeout(() => {
        setCopiedItems(prev => {
          const newSet = new Set(prev)
          newSet.delete(itemId)
          return newSet
        })
      }, 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const maskToken = (token: string) => {
    if (token.length <= 8) return token
    return token.substring(0, 4) + "•".repeat(token.length - 8) + token.substring(token.length - 4)
  }

  const getCredentialIcon = (type: string) => {
    switch (type) {
      case "GitHub":
        return "🐙"
      case "GitLab":
        return "🦊"
      case "Bitbucket":
        return "🪣"
      default:
        return "🔑"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Key className="h-8 w-8" />
              Credential Management
            </h1>
            <p className="text-muted-foreground">
              Manage your API credentials and access tokens securely
            </p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Key className="h-5 w-5" />
                    API Credentials
                  </CardTitle>
                  <CardDescription>
                    Store and manage your API credentials for different services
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
                            <SelectItem value="GitHub">
                              <div className="flex items-center gap-2">
                                <span>🐙</span>
                                <span>GitHub</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="GitLab">
                              <div className="flex items-center gap-2">
                                <span>🦊</span>
                                <span>GitLab</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="Bitbucket">
                              <div className="flex items-center gap-2">
                                <span>🪣</span>
                                <span>Bitbucket</span>
                              </div>
                            </SelectItem>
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
                        <div className="relative">
                          <Textarea
                            id="accessToken"
                            placeholder="Enter access token"
                            rows={4}
                            className="pr-10"
                            {...credentialForm.register("accessToken")}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-2 h-6 w-6"
                            onClick={() => setShowFormToken(!showFormToken)}
                          >
                            {showFormToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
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
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{getCredentialIcon(credential.type)}</span>
                        <div>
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
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-2">
                              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                                {showTokens.has(credential.id) 
                                  ? credential.accessToken 
                                  : maskToken(credential.accessToken)
                                }
                              </code>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => toggleTokenVisibility(credential.id)}
                              >
                                {showTokens.has(credential.id) ? (
                                  <EyeOff className="h-3 w-3" />
                                ) : (
                                  <Eye className="h-3 w-3" />
                                )}
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => copyToClipboard(
                                  credential.accessToken,
                                  `token-${credential.id}`
                                )}
                              >
                                {copiedItems.has(`token-${credential.id}`) ? (
                                  <Check className="h-3 w-3 text-green-600" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                              </Button>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              Added {new Date(credential.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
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
        </motion.div>
      </div>
    </div>
  )
}

export default CredentialPage

