"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import NewDeploymentModal from "@/components/new-deployment-modal"
import { 
  Rocket, 
  Github, 
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ExternalLink,
  Play,
  Pause,
  RotateCcw,
  Eye,
  MoreHorizontal,
  Calendar,
  User,
  Tag,
  Activity
} from "lucide-react"

interface Deployment {
  id: string
  name: string
  type: 'frontend' | 'backend'
  framework: string
  repository: string
  branch: string
  status: 'success' | 'failed' | 'running' | 'pending'
  createdAt: string
  duration: string
  version: string
  author: string
  logs: number
}

const mockDeployments: Deployment[] = [
  {
    id: '1',
    name: 'React E-commerce App',
    type: 'frontend',
    framework: 'React',
    repository: 'github.com/company/ecommerce-app',
    branch: 'main',
    status: 'success',
    createdAt: '2024-01-15T10:30:00Z',
    duration: '2m 34s',
    version: 'v1.2.3',
    author: 'John Doe',
    logs: 156
  },
  {
    id: '2',
    name: 'Spring Boot API',
    type: 'backend',
    framework: 'Spring Boot',
    repository: 'github.com/company/api-service',
    branch: 'develop',
    status: 'running',
    createdAt: '2024-01-15T11:45:00Z',
    duration: '1m 12s',
    version: 'v2.1.0',
    author: 'Jane Smith',
    logs: 89
  },
  {
    id: '3',
    name: 'Next.js Blog',
    type: 'frontend',
    framework: 'Next.js',
    repository: 'github.com/company/blog',
    branch: 'main',
    status: 'failed',
    createdAt: '2024-01-15T09:15:00Z',
    duration: '0m 45s',
    version: 'v1.0.1',
    author: 'Mike Johnson',
    logs: 23
  },
  {
    id: '4',
    name: 'Gradle Microservice',
    type: 'backend',
    framework: 'Spring Boot',
    repository: 'github.com/company/user-service',
    branch: 'feature/auth',
    status: 'pending',
    createdAt: '2024-01-15T12:00:00Z',
    duration: '0m 0s',
    version: 'v1.5.2',
    author: 'Sarah Wilson',
    logs: 0
  }
]

const DeploymentPage = () => {
  const [deployments] = useState<Deployment[]>(mockDeployments)
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend'>('all')
  const [isNewDeploymentModalOpen, setIsNewDeploymentModalOpen] = useState(false)

  const filteredDeployments = deployments.filter(deployment => 
    filter === 'all' || deployment.type === filter
  )

  const getStatusIcon = (status: Deployment['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'running':
        return <Activity className="h-4 w-4 text-blue-500 animate-pulse" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
    }
  }

  const getStatusColor = (status: Deployment['status']) => {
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

  const getTypeIcon = (type: Deployment['type']) => {
    return type === 'frontend' ? (
      <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-sm">F</span>
      </div>
    ) : (
      <div className="h-8 w-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-sm">B</span>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
                <Rocket className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Deployments</h1>
                <p className="text-muted-foreground text-lg">Manage and monitor your application deployments</p>
              </div>
            </div>
            <Button 
              size="lg" 
              className="shadow-lg"
              onClick={() => setIsNewDeploymentModalOpen(true)}
            >
              <Plus className="h-5 w-5 mr-2" />
              New Deployment
            </Button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Total Deployments</p>
                  <p className="text-3xl font-bold text-blue-900">{deployments.length}</p>
                </div>
                <Rocket className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Successful</p>
                  <p className="text-3xl font-bold text-green-900">
                    {deployments.filter(d => d.status === 'success').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-gradient-to-br from-red-50 to-red-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600">Failed</p>
                  <p className="text-3xl font-bold text-red-900">
                    {deployments.filter(d => d.status === 'failed').length}
                  </p>
                </div>
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-gradient-to-br from-yellow-50 to-yellow-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600">Running</p>
                  <p className="text-3xl font-bold text-yellow-900">
                    {deployments.filter(d => d.status === 'running').length}
                  </p>
                </div>
                <Activity className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center space-x-4 mb-6"
        >
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-muted-foreground">Filter:</span>
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button
              variant={filter === 'frontend' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('frontend')}
            >
              Frontend
            </Button>
            <Button
              variant={filter === 'backend' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('backend')}
            >
              Backend
            </Button>
          </div>
        </motion.div>

        {/* Deployment List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-4"
        >
          {filteredDeployments.map((deployment, index) => (
            <motion.div
              key={deployment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {getTypeIcon(deployment.type)}
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-lg font-semibold">{deployment.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {deployment.framework}
                          </Badge>
                          <Badge className={`text-xs ${getStatusColor(deployment.status)}`}>
                            {deployment.status}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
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
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="flex items-center space-x-2 mb-1">
                          {getStatusIcon(deployment.status)}
                          <span className="text-sm font-medium">{deployment.version}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(deployment.createdAt)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{deployment.duration}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {deployment.status === 'running' && (
                          <Button size="sm" variant="outline">
                            <Pause className="h-4 w-4" />
                          </Button>
                        )}
                        {deployment.status === 'failed' && (
                          <Button size="sm" variant="outline">
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                        )}
                        {deployment.status === 'success' && (
                          <Button size="sm" variant="outline">
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        
                        <Link href={`/deployment/${deployment.id}`}>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        
                        <Button size="sm" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {deployment.logs > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Activity className="h-4 w-4" />
                          <span>{deployment.logs} log entries</span>
                        </div>
                        <Link href={`/deployment/${deployment.id}/logs`}>
                          <Button variant="link" size="sm" className="p-0 h-auto">
                            View Logs
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredDeployments.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center py-12"
          >
            <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
              <Rocket className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No deployments found</h3>
            <p className="text-muted-foreground mb-4">
              {filter === 'all' 
                ? "Get started by creating your first deployment"
                : `No ${filter} deployments found. Try changing the filter or create a new deployment.`
              }
            </p>
            <Button onClick={() => setIsNewDeploymentModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Deployment
            </Button>
          </motion.div>
        )}
      </div>

      {/* New Deployment Modal */}
      <NewDeploymentModal 
        isOpen={isNewDeploymentModalOpen}
        onClose={() => setIsNewDeploymentModalOpen(false)}
      />
    </div>
  )
}

export default DeploymentPage
