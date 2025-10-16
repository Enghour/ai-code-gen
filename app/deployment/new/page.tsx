"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { 
  ArrowLeft,
  Rocket, 
  Github, 
  Package, 
  Settings, 
  Play, 
  CheckCircle, 
  XCircle, 
  Clock,
  Terminal,
  Eye,
  EyeOff,
  RefreshCw,
  AlertCircle,
  Info,
  Zap,
  Shield,
  Globe
} from "lucide-react"

// Form schemas
const frontendDeploymentSchema = z.object({
  name: z.string().min(1, "Deployment name is required"),
  framework: z.string().min(1, "Framework is required"),
  repositoryUrl: z.string().url("Invalid repository URL"),
  branch: z.string().min(1, "Branch is required"),
  packageManager: z.string().min(1, "Package manager is required"),
  isPrivate: z.boolean(),
  githubToken: z.string().optional(),
  nodeVersion: z.string().optional(),
})

const backendDeploymentSchema = z.object({
  name: z.string().min(1, "Deployment name is required"),
  buildTool: z.string().min(1, "Build tool is required"),
  repositoryUrl: z.string().url("Invalid repository URL"),
  branch: z.string().min(1, "Branch is required"),
  isPrivate: z.boolean(),
  githubToken: z.string().optional(),
  jdkVersion: z.string().optional(),
})

type FrontendDeploymentForm = z.infer<typeof frontendDeploymentSchema>
type BackendDeploymentForm = z.infer<typeof backendDeploymentSchema>

interface DeploymentLog {
  id: string
  timestamp: string
  level: 'info' | 'warning' | 'error' | 'success'
  message: string
}

const NewDeploymentPage = () => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend'>('frontend')
  const [isDeploying, setIsDeploying] = useState(false)
  const [deploymentProgress, setDeploymentProgress] = useState(0)
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'cloning' | 'building' | 'deploying' | 'completed' | 'failed'>('idle')
  const [deploymentLogs, setDeploymentLogs] = useState<DeploymentLog[]>([])
  const [showLogs, setShowLogs] = useState(false)
  const [nodeVersion, setNodeVersion] = useState<string>('')
  const [jdkVersion, setJdkVersion] = useState<string>('')
  const [showToken, setShowToken] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  // Frontend Form
  const frontendForm = useForm<FrontendDeploymentForm>({
    resolver: zodResolver(frontendDeploymentSchema),
    defaultValues: {
      name: '',
      framework: '',
      repositoryUrl: '',
      branch: 'main',
      packageManager: 'npm',
      isPrivate: false,
    }
  })

  // Backend Form
  const backendForm = useForm<BackendDeploymentForm>({
    resolver: zodResolver(backendDeploymentSchema),
    defaultValues: {
      name: '',
      buildTool: '',
      repositoryUrl: '',
      branch: 'main',
      isPrivate: false,
    }
  })

  // Simulate version detection
  useEffect(() => {
    if (activeTab === 'frontend') {
      // Simulate Node version detection
      setTimeout(() => {
        setNodeVersion('18.17.0')
        frontendForm.setValue('nodeVersion', '18.17.0')
      }, 1000)
    } else {
      // Simulate JDK version detection
      setTimeout(() => {
        setJdkVersion('17')
        backendForm.setValue('jdkVersion', '17')
      }, 1000)
    }
  }, [activeTab])

  const addLog = (level: DeploymentLog['level'], message: string) => {
    const newLog: DeploymentLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message
    }
    setDeploymentLogs(prev => [...prev, newLog])
  }

  const simulateDeployment = async () => {
    setIsDeploying(true)
    setDeploymentStatus('cloning')
    setDeploymentProgress(0)
    setDeploymentLogs([])
    setShowLogs(true)

    // Simulate cloning
    addLog('info', 'Starting deployment process...')
    addLog('info', 'Cloning repository...')
    await new Promise(resolve => setTimeout(resolve, 2000))
    setDeploymentProgress(25)
    addLog('success', 'Repository cloned successfully')

    // Simulate building
    setDeploymentStatus('building')
    addLog('info', 'Detecting framework and dependencies...')
    await new Promise(resolve => setTimeout(resolve, 1500))
    setDeploymentProgress(50)
    
    if (activeTab === 'frontend') {
      addLog('info', `Detected Node.js version: ${nodeVersion}`)
      addLog('info', 'Creating dynamic Dockerfile...')
    } else {
      addLog('info', `Detected JDK version: ${jdkVersion}`)
      addLog('info', 'Creating dynamic Dockerfile...')
    }
    
    await new Promise(resolve => setTimeout(resolve, 2000))
    setDeploymentProgress(75)
    addLog('success', 'Build completed successfully')

    // Simulate deploying
    setDeploymentStatus('deploying')
    addLog('info', 'Deploying to production...')
    await new Promise(resolve => setTimeout(resolve, 3000))
    setDeploymentProgress(100)
    setDeploymentStatus('completed')
    addLog('success', 'Deployment completed successfully!')
    setIsDeploying(false)
    
    // Redirect to deployment detail page after completion
    setTimeout(() => {
      router.push('/deployment/1')
    }, 2000)
  }

  const onFrontendSubmit = async (data: FrontendDeploymentForm) => {
    console.log('Frontend deployment data:', data)
    await simulateDeployment()
  }

  const onBackendSubmit = async (data: BackendDeploymentForm) => {
    console.log('Backend deployment data:', data)
    await simulateDeployment()
  }

  const getStatusIcon = () => {
    switch (deploymentStatus) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'idle':
        return <Rocket className="h-5 w-5 text-blue-500" />
      default:
        return <Clock className="h-5 w-5 text-yellow-500 animate-spin" />
    }
  }

  const getStatusText = () => {
    switch (deploymentStatus) {
      case 'cloning':
        return 'Cloning Repository'
      case 'building':
        return 'Building Application'
      case 'deploying':
        return 'Deploying to Production'
      case 'completed':
        return 'Deployment Completed'
      case 'failed':
        return 'Deployment Failed'
      default:
        return 'Ready to Deploy'
    }
  }

  const steps = [
    { id: 1, name: 'Configuration', description: 'Set up your deployment' },
    { id: 2, name: 'Repository', description: 'Connect your repository' },
    { id: 3, name: 'Deploy', description: 'Start deployment' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-6">
            <Link href="/deployment">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Deployments
              </Button>
            </Link>
            <div className="h-12 w-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
              <Rocket className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">New Deployment</h1>
              <p className="text-muted-foreground text-lg">Create a new application deployment</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  currentStep >= step.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {currentStep > step.id ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {step.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-0.5 ml-4 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Deployment Forms */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Deployment Configuration</span>
                </CardTitle>
                <CardDescription>
                  Configure your deployment settings for frontend or backend applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'frontend' | 'backend')}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="frontend">Frontend</TabsTrigger>
                    <TabsTrigger value="backend">Backend</TabsTrigger>
                  </TabsList>

                  {/* Frontend Deployment */}
                  <TabsContent value="frontend" className="space-y-6">
                    <form onSubmit={frontendForm.handleSubmit(onFrontendSubmit)} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Deployment Name</Label>
                        <Input
                          id="name"
                          placeholder="My React App"
                          {...frontendForm.register("name")}
                        />
                        {frontendForm.formState.errors.name && (
                          <p className="text-sm text-red-500">
                            {frontendForm.formState.errors.name.message}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="framework">Framework</Label>
                          <Select onValueChange={(value) => frontendForm.setValue('framework', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select framework" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="react">React</SelectItem>
                              <SelectItem value="react-vite">React Vite</SelectItem>
                              <SelectItem value="nextjs">Next.js</SelectItem>
                            </SelectContent>
                          </Select>
                          {frontendForm.formState.errors.framework && (
                            <p className="text-sm text-red-500">
                              {frontendForm.formState.errors.framework.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="packageManager">Package Manager</Label>
                          <Select onValueChange={(value) => frontendForm.setValue('packageManager', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select package manager" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="npm">npm</SelectItem>
                              <SelectItem value="yarn">yarn</SelectItem>
                              <SelectItem value="pnpm">pnpm</SelectItem>
                            </SelectContent>
                          </Select>
                          {frontendForm.formState.errors.packageManager && (
                            <p className="text-sm text-red-500">
                              {frontendForm.formState.errors.packageManager.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="repositoryUrl">GitHub Repository URL</Label>
                        <div className="relative">
                          <Github className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="repositoryUrl"
                            placeholder="https://github.com/username/repository"
                            className="pl-10"
                            {...frontendForm.register("repositoryUrl")}
                          />
                        </div>
                        {frontendForm.formState.errors.repositoryUrl && (
                          <p className="text-sm text-red-500">
                            {frontendForm.formState.errors.repositoryUrl.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="branch">Branch</Label>
                        <Input
                          id="branch"
                          placeholder="main"
                          {...frontendForm.register("branch")}
                        />
                        {frontendForm.formState.errors.branch && (
                          <p className="text-sm text-red-500">
                            {frontendForm.formState.errors.branch.message}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id="isPrivate"
                          checked={frontendForm.watch("isPrivate")}
                          onCheckedChange={(checked) => frontendForm.setValue('isPrivate', checked)}
                        />
                        <Label htmlFor="isPrivate">Private Repository</Label>
                      </div>

                      {frontendForm.watch("isPrivate") && (
                        <div className="space-y-2">
                          <Label htmlFor="githubToken">GitHub Personal Access Token</Label>
                          <div className="relative">
                            <Input
                              id="githubToken"
                              type={showToken ? "text" : "password"}
                              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                              {...frontendForm.register("githubToken")}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-0 top-0 h-full px-3"
                              onClick={() => setShowToken(!showToken)}
                            >
                              {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </div>
                      )}

                      {nodeVersion && (
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center space-x-2 text-blue-700">
                            <CheckCircle className="h-4 w-4" />
                            <span className="font-medium">Detected Node.js version: {nodeVersion}</span>
                          </div>
                          <p className="text-sm text-blue-600 mt-1">
                            Dynamic Dockerfile will be created based on this version
                          </p>
                        </div>
                      )}

                      <Button type="submit" className="w-full" disabled={isDeploying}>
                        {isDeploying ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Deploying...
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-2" />
                            Deploy Frontend
                          </>
                        )}
                      </Button>
                    </form>
                  </TabsContent>

                  {/* Backend Deployment */}
                  <TabsContent value="backend" className="space-y-6">
                    <form onSubmit={backendForm.handleSubmit(onBackendSubmit)} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Deployment Name</Label>
                        <Input
                          id="name"
                          placeholder="My Spring Boot API"
                          {...backendForm.register("name")}
                        />
                        {backendForm.formState.errors.name && (
                          <p className="text-sm text-red-500">
                            {backendForm.formState.errors.name.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="buildTool">Build Tool</Label>
                        <Select onValueChange={(value) => backendForm.setValue('buildTool', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select build tool" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="maven">Maven</SelectItem>
                            <SelectItem value="gradle">Gradle</SelectItem>
                          </SelectContent>
                        </Select>
                        {backendForm.formState.errors.buildTool && (
                          <p className="text-sm text-red-500">
                            {backendForm.formState.errors.buildTool.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="repositoryUrl">GitHub Repository URL</Label>
                        <div className="relative">
                          <Github className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="repositoryUrl"
                            placeholder="https://github.com/username/repository"
                            className="pl-10"
                            {...backendForm.register("repositoryUrl")}
                          />
                        </div>
                        {backendForm.formState.errors.repositoryUrl && (
                          <p className="text-sm text-red-500">
                            {backendForm.formState.errors.repositoryUrl.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="branch">Branch</Label>
                        <Input
                          id="branch"
                          placeholder="main"
                          {...backendForm.register("branch")}
                        />
                        {backendForm.formState.errors.branch && (
                          <p className="text-sm text-red-500">
                            {backendForm.formState.errors.branch.message}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id="isPrivate"
                          checked={backendForm.watch("isPrivate")}
                          onCheckedChange={(checked) => backendForm.setValue('isPrivate', checked)}
                        />
                        <Label htmlFor="isPrivate">Private Repository</Label>
                      </div>

                      {backendForm.watch("isPrivate") && (
                        <div className="space-y-2">
                          <Label htmlFor="githubToken">GitHub Personal Access Token</Label>
                          <div className="relative">
                            <Input
                              id="githubToken"
                              type={showToken ? "text" : "password"}
                              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                              {...backendForm.register("githubToken")}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-0 top-0 h-full px-3"
                              onClick={() => setShowToken(!showToken)}
                            >
                              {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </div>
                      )}

                      {jdkVersion && (
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center space-x-2 text-green-700">
                            <CheckCircle className="h-4 w-4" />
                            <span className="font-medium">Detected JDK version: {jdkVersion}</span>
                          </div>
                          <p className="text-sm text-green-600 mt-1">
                            Dynamic Dockerfile will be created based on this version
                          </p>
                        </div>
                      )}

                      <Button type="submit" className="w-full" disabled={isDeploying}>
                        {isDeploying ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Deploying...
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4 mr-2" />
                            Deploy Backend
                          </>
                        )}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Deployment Status & Logs */}
          <div className="space-y-6">
            {/* Deployment Status */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {getStatusIcon()}
                  <span>Deployment Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-lg font-medium">{getStatusText()}</p>
                  {isDeploying && (
                    <Progress value={deploymentProgress} className="mt-2" />
                  )}
                </div>

                {deploymentStatus !== 'idle' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">{deploymentProgress}%</span>
                    </div>
                    <Progress value={deploymentProgress} />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Deployment Logs */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Terminal className="h-5 w-5" />
                    <span>Deployment Logs</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowLogs(!showLogs)}
                  >
                    {showLogs ? 'Hide' : 'Show'} Logs
                  </Button>
                </CardTitle>
              </CardHeader>
              {showLogs && (
                <CardContent>
                  <div className="bg-black rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
                    {deploymentLogs.length === 0 ? (
                      <p className="text-gray-500">No logs available</p>
                    ) : (
                      <div className="space-y-1">
                        {deploymentLogs.map((log) => (
                          <div key={log.id} className="flex items-start space-x-2">
                            <span className="text-gray-500 text-xs mt-1">{log.timestamp}</span>
                            <span className={`text-xs font-medium ${
                              log.level === 'error' ? 'text-red-400' :
                              log.level === 'warning' ? 'text-yellow-400' :
                              log.level === 'success' ? 'text-green-400' :
                              'text-blue-400'
                            }`}>
                              [{log.level.toUpperCase()}]
                            </span>
                            <span className="text-white">{log.message}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Quick Info */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Info className="h-5 w-5" />
                  <span>Quick Info</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  <span>Auto-detects framework versions</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Shield className="h-4 w-4 text-green-500" />
                  <span>Secure token handling</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Globe className="h-4 w-4 text-blue-500" />
                  <span>Global deployment support</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewDeploymentPage
