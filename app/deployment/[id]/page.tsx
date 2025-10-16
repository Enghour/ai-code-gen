"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  ArrowLeft,
  Rocket, 
  Github, 
  Clock,
  CheckCircle,
  XCircle,
  Activity,
  Terminal,
  ExternalLink,
  Play,
  Pause,
  RotateCcw,
  Settings,
  User,
  Tag,
  Calendar,
  Globe,
  Shield,
  Zap,
  AlertTriangle,
  Info,
  Download,
  RefreshCw,
  TrendingUp,
  Users,
  Eye,
  ArrowUpDown,
  History,
  BarChart3,
  Server,
  Database,
  Network,
  Timer,
  AlertCircle
} from "lucide-react"

interface DeploymentDetail {
  id: string
  name: string
  type: 'frontend' | 'backend'
  framework: string
  repository: string
  branch: string
  status: 'success' | 'failed' | 'running' | 'pending'
  createdAt: string
  updatedAt: string
  duration: string
  version: string
  author: string
  logs: number
  environment: string
  region: string
  url?: string
  healthCheck: 'healthy' | 'unhealthy' | 'unknown'
  trafficMetrics: {
    daily: number
    weekly: number
    monthly: number
    totalRequests: number
    averageResponseTime: string
    errorRate: number
  }
  versionHistory: {
    version: string
    deployedAt: string
    author: string
    status: 'active' | 'inactive'
    description: string
  }[]
}

interface DeploymentLog {
  id: string
  timestamp: string
  level: 'info' | 'warning' | 'error' | 'success'
  message: string
}

const mockDeploymentDetail: DeploymentDetail = {
  id: '1',
  name: 'React E-commerce App',
  type: 'frontend',
  framework: 'React',
  repository: 'github.com/company/ecommerce-app',
  branch: 'main',
  status: 'success',
  createdAt: '2024-01-15T10:30:00Z',
  updatedAt: '2024-01-15T10:32:34Z',
  duration: '2m 34s',
  version: 'v1.2.3',
  author: 'John Doe',
  logs: 156,
  environment: 'production',
  region: 'us-east-1',
  url: 'https://ecommerce-app.company.com',
  healthCheck: 'healthy',
  trafficMetrics: {
    daily: 12500,
    weekly: 87500,
    monthly: 375000,
    totalRequests: 1250000,
    averageResponseTime: '245ms',
    errorRate: 0.2
  },
  versionHistory: [
    {
      version: 'v1.2.3',
      deployedAt: '2024-01-15T10:30:00Z',
      author: 'John Doe',
      status: 'active',
      description: 'Added new payment gateway integration'
    },
    {
      version: 'v1.2.2',
      deployedAt: '2024-01-10T14:20:00Z',
      author: 'Jane Smith',
      status: 'inactive',
      description: 'Fixed checkout flow bug'
    },
    {
      version: 'v1.2.1',
      deployedAt: '2024-01-05T09:15:00Z',
      author: 'Mike Johnson',
      status: 'inactive',
      description: 'Performance optimizations'
    },
    {
      version: 'v1.2.0',
      deployedAt: '2023-12-28T16:45:00Z',
      author: 'Sarah Wilson',
      status: 'inactive',
      description: 'Major UI redesign'
    }
  ]
}

const mockLogs: DeploymentLog[] = [
  {
    id: '1',
    timestamp: '10:30:00',
    level: 'info',
    message: 'Starting deployment process...'
  },
  {
    id: '2',
    timestamp: '10:30:15',
    level: 'info',
    message: 'Cloning repository from github.com/company/ecommerce-app'
  },
  {
    id: '3',
    timestamp: '10:30:45',
    level: 'success',
    message: 'Repository cloned successfully'
  },
  {
    id: '4',
    timestamp: '10:31:00',
    level: 'info',
    message: 'Detected Node.js version: 18.17.0'
  },
  {
    id: '5',
    timestamp: '10:31:15',
    level: 'info',
    message: 'Installing dependencies with npm...'
  },
  {
    id: '6',
    timestamp: '10:31:45',
    level: 'success',
    message: 'Dependencies installed successfully'
  },
  {
    id: '7',
    timestamp: '10:32:00',
    level: 'info',
    message: 'Building application...'
  },
  {
    id: '8',
    timestamp: '10:32:15',
    level: 'success',
    message: 'Build completed successfully'
  },
  {
    id: '9',
    timestamp: '10:32:20',
    level: 'info',
    message: 'Deploying to production...'
  },
  {
    id: '10',
    timestamp: '10:32:34',
    level: 'success',
    message: 'Deployment completed successfully!'
  }
]

const DeploymentDetailPage = () => {
  const params = useParams()
  const [deployment] = useState<DeploymentDetail>(mockDeploymentDetail)
  const [logs] = useState<DeploymentLog[]>(mockLogs)
  const [activeTab, setActiveTab] = useState<'overview' | 'logs' | 'metrics' | 'versions'>('overview')
  const [logCategory, setLogCategory] = useState<'build' | 'runtime'>('build')
  const [selectedVersion, setSelectedVersion] = useState<string>('')
  const [isRollingBack, setIsRollingBack] = useState(false)

  const getStatusIcon = (status: DeploymentDetail['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'running':
        return <Activity className="h-5 w-5 text-blue-500 animate-pulse" />
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />
    }
  }

  const getStatusColor = (status: DeploymentDetail['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'running':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }
  }

  const getHealthIcon = (health: DeploymentDetail['healthCheck']) => {
    switch (health) {
      case 'healthy':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'unhealthy':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'unknown':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
    }
  }

  const getTypeIcon = (type: DeploymentDetail['type']) => {
    return type === 'frontend' ? (
      <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
        <span className="text-white font-bold text-lg">F</span>
      </div>
    ) : (
      <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
        <span className="text-white font-bold text-lg">B</span>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleRollback = async (version: string) => {
    setIsRollingBack(true)
    setSelectedVersion(version)
    // Simulate rollback process
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsRollingBack(false)
    setSelectedVersion('')
    // Update deployment status
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="container mx-auto max-w-7xl">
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
            {getTypeIcon(deployment.type)}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-4xl font-bold">{deployment.name}</h1>
                <Badge className={`${getStatusColor(deployment.status)}`}>
                  {deployment.status}
                </Badge>
                <Badge variant="outline">
                  {deployment.framework}
                </Badge>
              </div>
              <div className="flex items-center space-x-6 text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Github className="h-4 w-4" />
                  <span>{deployment.repository}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Tag className="h-4 w-4" />
                  <span>{deployment.branch}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{deployment.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(deployment.createdAt)}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {deployment.status === 'running' && (
                <Button variant="outline">
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </Button>
              )}
              {deployment.status === 'failed' && (
                <Button variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              )}
              {deployment.status === 'success' && (
                <Button variant="outline">
                  <Play className="h-4 w-4 mr-2" />
                  Redeploy
                </Button>
              )}
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(deployment.status)}
                      <span className="font-semibold capitalize">{deployment.status}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Duration</p>
                    <p className="text-lg font-semibold">{deployment.duration}</p>
                  </div>
                  <Clock className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Version</p>
                    <p className="text-lg font-semibold">{deployment.version}</p>
                  </div>
                  <Tag className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Health</p>
                    <div className="flex items-center space-x-2 mt-1">
                      {getHealthIcon(deployment.healthCheck)}
                      <span className="font-semibold capitalize">{deployment.healthCheck}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="logs">Logs</TabsTrigger>
              <TabsTrigger value="metrics">Traffic</TabsTrigger>
              <TabsTrigger value="versions">Versions</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Deployment Info */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Info className="h-5 w-5" />
                      <span>Deployment Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Type</p>
                        <p className="font-semibold capitalize">{deployment.type}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Framework</p>
                        <p className="font-semibold">{deployment.framework}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Environment</p>
                        <p className="font-semibold capitalize">{deployment.environment}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Region</p>
                        <p className="font-semibold">{deployment.region}</p>
                      </div>
                    </div>
                    {deployment.url && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">URL</p>
                        <a 
                          href={deployment.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                        >
                          <span>{deployment.url}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Quick Stats</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Daily Requests</span>
                      <span className="text-sm font-semibold text-blue-600">{formatNumber(deployment.trafficMetrics.daily)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Response Time</span>
                      <span className="text-sm font-semibold text-orange-600">{deployment.trafficMetrics.averageResponseTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Error Rate</span>
                      <span className="text-sm font-semibold text-red-600">{deployment.trafficMetrics.errorRate}%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Recent Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium">Deployment completed successfully</p>
                        <p className="text-sm text-muted-foreground">{formatDate(deployment.updatedAt)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                      <Activity className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Application started</p>
                        <p className="text-sm text-muted-foreground">{formatDate(deployment.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Logs Tab */}
            <TabsContent value="logs" className="space-y-6 mt-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Terminal className="h-5 w-5" />
                      <span>Deployment Logs</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Select value={logCategory} onValueChange={(value) => setLogCategory(value as 'build' | 'runtime')}>
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="build">Build Logs</SelectItem>
                          <SelectItem value="runtime">Runtime Logs</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <Badge variant="outline" className="mr-2">
                      {logCategory === 'build' ? 'Build Process' : 'Runtime Monitoring'}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {logCategory === 'build' 
                        ? 'Logs from the build and deployment process'
                        : 'Real-time application logs and monitoring data'
                      }
                    </span>
                  </div>
                  <div className="bg-black rounded-lg p-4 h-96 overflow-y-auto font-mono text-sm">
                    {logs.map((log) => (
                      <div key={log.id} className="flex items-start space-x-2 mb-1">
                        <span className="text-gray-500 text-xs mt-1 w-16">{log.timestamp}</span>
                        <span className={`text-xs font-medium w-16 ${
                          log.level === 'error' ? 'text-red-400' :
                          log.level === 'warning' ? 'text-yellow-400' :
                          log.level === 'success' ? 'text-green-400' :
                          'text-blue-400'
                        }`}>
                          [{log.level.toUpperCase()}]
                        </span>
                        <span className="text-white flex-1">{log.message}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Traffic Metrics Tab */}
            <TabsContent value="metrics" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-blue-500" />
                      <span>Daily Traffic</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {formatNumber(deployment.trafficMetrics.daily)}
                    </div>
                    <p className="text-sm text-muted-foreground">requests today</p>
                    <div className="flex items-center mt-2 text-green-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+12% from yesterday</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5 text-green-500" />
                      <span>Weekly Traffic</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {formatNumber(deployment.trafficMetrics.weekly)}
                    </div>
                    <p className="text-sm text-muted-foreground">requests this week</p>
                    <div className="flex items-center mt-2 text-green-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+8% from last week</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Network className="h-5 w-5 text-purple-500" />
                      <span>Monthly Traffic</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {formatNumber(deployment.trafficMetrics.monthly)}
                    </div>
                    <p className="text-sm text-muted-foreground">requests this month</p>
                    <div className="flex items-center mt-2 text-green-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+15% from last month</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Timer className="h-5 w-5 text-orange-500" />
                      <span>Performance Metrics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Average Response Time</span>
                      <span className="font-semibold text-orange-600">{deployment.trafficMetrics.averageResponseTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Total Requests</span>
                      <span className="font-semibold">{formatNumber(deployment.trafficMetrics.totalRequests)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Error Rate</span>
                      <span className="font-semibold text-red-600">{deployment.trafficMetrics.errorRate}%</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Activity className="h-5 w-5 text-green-500" />
                      <span>Health Status</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Overall Health</span>
                      <div className="flex items-center space-x-2">
                        {getHealthIcon(deployment.healthCheck)}
                        <span className="font-semibold capitalize">{deployment.healthCheck}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Last Check</span>
                      <span className="text-sm text-muted-foreground">{formatDate(deployment.updatedAt)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Uptime</span>
                      <span className="font-semibold text-green-600">99.9%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Versions Tab */}
            <TabsContent value="versions" className="space-y-6 mt-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <History className="h-5 w-5" />
                    <span>Version History</span>
                  </CardTitle>
                  <CardDescription>
                    Manage and rollback to previous deployment versions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {deployment.versionHistory.map((version, index) => (
                      <div key={version.version} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            {version.status === 'active' ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <Clock className="h-5 w-5 text-muted-foreground" />
                            )}
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-semibold">{version.version}</span>
                                {version.status === 'active' && (
                                  <Badge className="bg-green-100 text-green-800 border-green-200">
                                    Active
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{version.description}</p>
                              <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                                <span>Deployed by {version.author}</span>
                                <span>•</span>
                                <span>{formatDate(version.deployedAt)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {version.status === 'inactive' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRollback(version.version)}
                              disabled={isRollingBack && selectedVersion === version.version}
                            >
                              {isRollingBack && selectedVersion === version.version ? (
                                <>
                                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                  Rolling back...
                                </>
                              ) : (
                                <>
                                  <ArrowUpDown className="h-4 w-4 mr-2" />
                                  Rollback
                                </>
                              )}
                            </Button>
                          )}
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}

export default DeploymentDetailPage
