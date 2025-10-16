"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Key, User, ArrowRight, Sparkles, Shield, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Hero Section */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8"
            >
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-primary/60 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="h-10 w-10 text-primary-foreground" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Modern Web Application
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                A stunning, user-friendly three-page web application built with Next.js 14, 
                Tailwind CSS, and shadcn/ui components.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <Link href="/auth">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
                  <Link href="/database">
                    Explore Features
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Database className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle>Database Deployment</CardTitle>
                  <CardDescription>
                    Deploy and manage database instances with MongoDB, PostgreSQL, and MySQL support.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/database">
                      Explore Database
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Key className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle>Credential Management</CardTitle>
                  <CardDescription>
                    Securely store and manage your API credentials with advanced encryption.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/credential">
                      Manage Credentials
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <User className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle>Profile & Settings</CardTitle>
                  <CardDescription>
                    Manage your profile, security settings, and account preferences.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/profile">
                      View Profile
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Technology Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-8">Built with Modern Technology</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <div className="flex flex-col items-center p-4 rounded-lg bg-muted/50">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white font-bold text-sm">N</span>
                </div>
                <span className="font-medium">Next.js 14</span>
                <span className="text-sm text-muted-foreground">App Router</span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-lg bg-muted/50">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white font-bold text-sm">T</span>
                </div>
                <span className="font-medium">Tailwind CSS</span>
                <span className="text-sm text-muted-foreground">Styling</span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-lg bg-muted/50">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white font-bold text-sm">R</span>
                </div>
                <span className="font-medium">React Hook Form</span>
                <span className="text-sm text-muted-foreground">Forms</span>
              </div>
              <div className="flex flex-col items-center p-4 rounded-lg bg-muted/50">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white font-bold text-sm">F</span>
                </div>
                <span className="font-medium">Framer Motion</span>
                <span className="text-sm text-muted-foreground">Animations</span>
              </div>
            </div>
          </motion.div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold mb-4">Key Features</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span>Secure Authentication with OTP</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="h-5 w-5 text-yellow-600" />
                  <span>Real-time Password Strength Indicator</span>
                </div>
                <div className="flex items-center gap-3">
                  <Database className="h-5 w-5 text-blue-600" />
                  <span>Database Deployment & Management</span>
                </div>
                <div className="flex items-center gap-3">
                  <Key className="h-5 w-5 text-purple-600" />
                  <span>Credential Management System</span>
                </div>
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-pink-600" />
                  <span>Profile & Settings Management</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold mb-4">Technical Highlights</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Responsive Design with Mobile-First Approach</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Form Validation with Zod Schema</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Smooth Animations with Framer Motion</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Modern UI Components with shadcn/ui</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>TypeScript for Type Safety</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}






