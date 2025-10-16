"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { 
  Database, 
  Server, 
  Copy, 
  Check, 
  Trash2, 
  TestTube, 
  Loader2,
  ExternalLink,
  Shield,
  Zap
} from "lucide-react"

// Form schemas
const databaseDeploySchema = z.object({
  databaseType: z.string().min(1, "Database type is required"),
  useCustomDetails: z.boolean().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  databaseName: z.string().optional(),
}).refine((data) => {
  if (data.useCustomDetails) {
    return data.username && data.password && data.databaseName
  }
  return true
}, {
  message: "Custom details are required when enabled",
  path: ["username"],
})

type DatabaseDeployForm = z.infer<typeof databaseDeploySchema>

interface DatabaseConnection {
  id: string
  type: string
  ipAddress: string
  port: string
  username: string
  password: string
  databaseName: string
  connectionString: string
  status: 'active' | 'inactive'
  createdAt: string
}

const DatabasePage = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [isDeploying, setIsDeploying] = useState(false)
  const [deployedConnections, setDeployedConnections] = useState<DatabaseConnection[]>([
    {
      id: "1",
      type: "MongoDB",
      ipAddress: "192.168.1.100",
      port: "27017",
      username: "admin",
      password: "secure_password_123",
      databaseName: "production_db",
      connectionString: "mongodb://admin:secure_password_123@192.168.1.100:27017/production_db",
      status: "active",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      type: "PostgreSQL",
      ipAddress: "192.168.1.101",
      port: "5432",
      username: "postgres",
      password: "postgres_secure_456",
      databaseName: "analytics_db",
      connectionString: "postgresql://postgres:postgres_secure_456@192.168.1.101:5432/analytics_db",
      status: "active",
      createdAt: "2024-01-20",
    },
  ])
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set())

  const databaseForm = useForm<DatabaseDeployForm>({
    resolver: zodResolver(databaseDeploySchema),
    defaultValues: {
      useCustomDetails: false,
    },
  })

  const onDeploySubmit = async (data: DatabaseDeployForm) => {
    setIsDeploying(true)
    setIsLoading(true)
    
    // Simulate deployment process
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Generate mock connection details
    const newConnection: DatabaseConnection = {
      id: Date.now().toString(),
      type: data.databaseType,
      ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`,
      port: data.databaseType === "MongoDB" ? "27017" : 
            data.databaseType === "PostgreSQL" ? "5432" : "3306",
      username: data.username || "admin",
      password: data.password || `secure_${Math.random().toString(36).substr(2, 9)}`,
      databaseName: data.databaseName || "default_db",
      connectionString: "",
      status: "active",
      createdAt: new Date().toISOString().split('T')[0],
    }
    
    // Generate connection string
    if (data.databaseType === "MongoDB") {
      newConnection.connectionString = `mongodb://${newConnection.username}:${newConnection.password}@${newConnection.ipAddress}:${newConnection.port}/${newConnection.databaseName}`
    } else if (data.databaseType === "PostgreSQL") {
      newConnection.connectionString = `postgresql://${newConnection.username}:${newConnection.password}@${newConnection.ipAddress}:${newConnection.port}/${newConnection.databaseName}`
    } else {
      newConnection.connectionString = `mysql://${newConnection.username}:${newConnection.password}@${newConnection.ipAddress}:${newConnection.port}/${newConnection.databaseName}`
    }
    
    setDeployedConnections(prev => [newConnection, ...prev])
    databaseForm.reset()
    setIsDeploying(false)
    setIsLoading(false)
  }

  const copyToClipboard = async (text: string, itemId: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedItems(prev => new Set([...Array.from(prev), itemId]))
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

  const deleteConnection = (id: string) => {
    setDeployedConnections(prev => prev.filter(conn => conn.id !== id))
  }

  const testConnection = async (connection: DatabaseConnection) => {
    setIsLoading(true)
    // Simulate connection test
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsLoading(false)
    // Show success/error message
  }

  const getDatabaseIcon = (type: string) => {
    switch (type) {
      case "MongoDB":
        return "🍃"
      case "PostgreSQL":
        return "🐘"
      case "MySQL":
        return "🐬"
      default:
        return "🗄️"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "active" ? "text-green-600" : "text-red-600"
  }

  const getStatusIcon = (status: string) => {
    return status === "active" ? "🟢" : "🔴"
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
              <Database className="h-8 w-8" />
              Database Deployment
            </h1>
            <p className="text-muted-foreground">
              Deploy and manage your database instances with ease
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Deploy Database Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Deploy Database
                </CardTitle>
                <CardDescription>
                  Choose your database type and configure deployment settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={databaseForm.handleSubmit(onDeploySubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="databaseType">Database Type</Label>
                    <Select
                      value={databaseForm.watch("databaseType")}
                      onValueChange={(value) => databaseForm.setValue("databaseType", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select database type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MongoDB">
                          <div className="flex items-center gap-2">
                            <span>🍃</span>
                            <span>MongoDB</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="PostgreSQL">
                          <div className="flex items-center gap-2">
                            <span>🐘</span>
                            <span>PostgreSQL</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="MySQL">
                          <div className="flex items-center gap-2">
                            <span>🐬</span>
                            <span>MySQL</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {databaseForm.formState.errors.databaseType && (
                      <p className="text-sm text-red-500">
                        {databaseForm.formState.errors.databaseType.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="useCustomDetails"
                        checked={databaseForm.watch("useCustomDetails")}
                        onCheckedChange={(checked) => databaseForm.setValue("useCustomDetails", checked)}
                      />
                      <Label htmlFor="useCustomDetails">Use custom database details</Label>
                    </div>

                    {databaseForm.watch("useCustomDetails") && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4 p-4 border rounded-lg bg-muted/50"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input
                              id="username"
                              placeholder="Enter username"
                              {...databaseForm.register("username")}
                            />
                            {databaseForm.formState.errors.username && (
                              <p className="text-sm text-red-500">
                                {databaseForm.formState.errors.username.message}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                              id="password"
                              type="password"
                              placeholder="Enter password"
                              {...databaseForm.register("password")}
                            />
                            {databaseForm.formState.errors.password && (
                              <p className="text-sm text-red-500">
                                {databaseForm.formState.errors.password.message}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="databaseName">Database Name</Label>
                          <Input
                            id="databaseName"
                            placeholder="Enter database name"
                            {...databaseForm.register("databaseName")}
                          />
                          {databaseForm.formState.errors.databaseName && (
                            <p className="text-sm text-red-500">
                              {databaseForm.formState.errors.databaseName.message}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading}
                    size="lg"
                  >
                    {isDeploying ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Deploying Database...
                      </>
                    ) : (
                      <>
                        <Database className="h-4 w-4 mr-2" />
                        Deploy Database
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Connection Info Display */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Server className="h-5 w-5" />
                Active Connections
              </h2>

              {deployedConnections.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Database className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No databases deployed</h3>
                    <p className="text-muted-foreground">
                      Deploy your first database to get started
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {deployedConnections.map((connection) => (
                    <motion.div
                      key={connection.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{getDatabaseIcon(connection.type)}</span>
                              <div>
                                <CardTitle className="text-lg">{connection.type}</CardTitle>
                                <div className="flex items-center gap-2">
                                  <span className={`text-sm ${getStatusColor(connection.status)}`}>
                                    {getStatusIcon(connection.status)} {connection.status}
                                  </span>
                                  <span className="text-xs text-muted-foreground">
                                    Created {new Date(connection.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => testConnection(connection)}
                                disabled={isLoading}
                              >
                                <TestTube className="h-4 w-4 mr-1" />
                                Test
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => deleteConnection(connection.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <Label className="text-muted-foreground">IP Address & Port</Label>
                              <div className="flex items-center gap-2">
                                <code className="bg-muted px-2 py-1 rounded text-xs">
                                  {connection.ipAddress}:{connection.port}
                                </code>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => copyToClipboard(
                                    `${connection.ipAddress}:${connection.port}`,
                                    `ip-${connection.id}`
                                  )}
                                >
                                  {copiedItems.has(`ip-${connection.id}`) ? (
                                    <Check className="h-3 w-3 text-green-600" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            <div>
                              <Label className="text-muted-foreground">Username & Password</Label>
                              <div className="flex items-center gap-2">
                                <code className="bg-muted px-2 py-1 rounded text-xs">
                                  {connection.username} / {connection.password}
                                </code>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => copyToClipboard(
                                    `${connection.username}:${connection.password}`,
                                    `creds-${connection.id}`
                                  )}
                                >
                                  {copiedItems.has(`creds-${connection.id}`) ? (
                                    <Check className="h-3 w-3 text-green-600" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div>
                            <Label className="text-muted-foreground">Database Name</Label>
                            <div className="flex items-center gap-2">
                              <code className="bg-muted px-2 py-1 rounded text-xs">
                                {connection.databaseName}
                              </code>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => copyToClipboard(
                                  connection.databaseName,
                                  `db-${connection.id}`
                                )}
                              >
                                {copiedItems.has(`db-${connection.id}`) ? (
                                  <Check className="h-3 w-3 text-green-600" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                              </Button>
                            </div>
                          </div>

                          <div>
                            <Label className="text-muted-foreground flex items-center gap-2">
                              <Shield className="h-4 w-4" />
                              Connection String
                            </Label>
                            <div className="flex items-center gap-2">
                              <code className="bg-muted px-2 py-1 rounded text-xs flex-1 break-all">
                                {connection.connectionString}
                              </code>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => copyToClipboard(
                                  connection.connectionString,
                                  `conn-${connection.id}`
                                )}
                              >
                                {copiedItems.has(`conn-${connection.id}`) ? (
                                  <Check className="h-3 w-3 text-green-600" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default DatabasePage





