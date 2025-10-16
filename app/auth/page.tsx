"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Eye, EyeOff, Mail, Lock, ArrowLeft, Clock, RefreshCw } from "lucide-react"
import PasswordStrengthIndicator from "@/components/password-strength-indicator"

// Form schemas
const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
})

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
})

const resetPasswordSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type SignUpForm = z.infer<typeof signUpSchema>
type SignInForm = z.infer<typeof signInSchema>
type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>
type OtpForm = z.infer<typeof otpSchema>
type ResetPasswordForm = z.infer<typeof resetPasswordSchema>

const AuthPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otpTimer, setOtpTimer] = useState(0)
  const [forgotPasswordStep, setForgotPasswordStep] = useState<'email' | 'otp' | 'reset'>('email')

  // Sign Up Form
  const signUpForm = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
  })

  // Sign In Form
  const signInForm = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
  })

  // Forgot Password Form
  const forgotPasswordForm = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  // OTP Form
  const otpForm = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
  })

  // Reset Password Form
  const resetPasswordForm = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
  })

  const onSignUpSubmit = async (data: SignUpForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setOtpSent(true)
    setOtpTimer(180) // 3 minutes
    setIsLoading(false)
  }

  const onSignInSubmit = async (data: SignInForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsLoading(false)
    // Redirect to dashboard
  }

  const onForgotPasswordSubmit = async (data: ForgotPasswordForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setForgotPasswordStep('otp')
    setOtpTimer(180)
    setIsLoading(false)
  }

  const onOtpSubmit = async (data: OtpForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setForgotPasswordStep('reset')
    setIsLoading(false)
  }

  const onResetPasswordSubmit = async (data: ResetPasswordForm) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
    // Reset forms and redirect
  }

  const resendOtp = () => {
    setOtpTimer(180)
    // Simulate resend API call
  }

  // Timer effect
  React.useEffect(() => {
    if (otpTimer > 0) {
      const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [otpTimer])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl border-0 bg-background/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="mx-auto w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">Welcome</CardTitle>
              <CardDescription>
                Sign in to your account or create a new one
              </CardDescription>
            </motion.div>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              {/* Sign In Tab */}
              <TabsContent value="signin" className="space-y-4">
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  onSubmit={signInForm.handleSubmit(onSignInSubmit)}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-email"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10"
                        {...signInForm.register("email")}
                      />
                    </div>
                    {signInForm.formState.errors.email && (
                      <p className="text-sm text-red-500">
                        {signInForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signin-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signin-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="pl-10 pr-10"
                        {...signInForm.register("password")}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {signInForm.formState.errors.password && (
                      <p className="text-sm text-red-500">
                        {signInForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="link" className="p-0 h-auto">
                          Forgot Password?
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Reset Password</DialogTitle>
                          <DialogDescription>
                            Enter your email address and we'll send you a verification code.
                          </DialogDescription>
                        </DialogHeader>
                        
                        {forgotPasswordStep === 'email' && (
                          <form onSubmit={forgotPasswordForm.handleSubmit(onForgotPasswordSubmit)} className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="forgot-email">Email</Label>
                              <Input
                                id="forgot-email"
                                type="email"
                                placeholder="Enter your email"
                                {...forgotPasswordForm.register("email")}
                              />
                              {forgotPasswordForm.formState.errors.email && (
                                <p className="text-sm text-red-500">
                                  {forgotPasswordForm.formState.errors.email.message}
                                </p>
                              )}
                            </div>
                            <Button type="submit" className="w-full" disabled={isLoading}>
                              {isLoading ? "Sending..." : "Send Reset Code"}
                            </Button>
                          </form>
                        )}

                        {forgotPasswordStep === 'otp' && (
                          <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="otp">Verification Code</Label>
                              <Input
                                id="otp"
                                type="text"
                                placeholder="Enter 6-digit code"
                                maxLength={6}
                                {...otpForm.register("otp")}
                              />
                              {otpForm.formState.errors.otp && (
                                <p className="text-sm text-red-500">
                                  {otpForm.formState.errors.otp.message}
                                </p>
                              )}
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">
                                  Code expires in: {formatTime(otpTimer)}
                                </span>
                                <Button
                                  type="button"
                                  variant="link"
                                  size="sm"
                                  onClick={resendOtp}
                                  disabled={otpTimer > 0}
                                >
                                  <RefreshCw className="h-4 w-4 mr-1" />
                                  Resend Code
                                </Button>
                              </div>
                            </div>
                            <Button type="submit" className="w-full" disabled={isLoading}>
                              {isLoading ? "Verifying..." : "Verify Code"}
                            </Button>
                          </form>
                        )}

                        {forgotPasswordStep === 'reset' && (
                          <form onSubmit={resetPasswordForm.handleSubmit(onResetPasswordSubmit)} className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="reset-password">New Password</Label>
                              <Input
                                id="reset-password"
                                type="password"
                                placeholder="Enter new password"
                                {...resetPasswordForm.register("password")}
                              />
                              {resetPasswordForm.formState.errors.password && (
                                <p className="text-sm text-red-500">
                                  {resetPasswordForm.formState.errors.password.message}
                                </p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="reset-confirm-password">Confirm New Password</Label>
                              <Input
                                id="reset-confirm-password"
                                type="password"
                                placeholder="Confirm new password"
                                {...resetPasswordForm.register("confirmPassword")}
                              />
                              {resetPasswordForm.formState.errors.confirmPassword && (
                                <p className="text-sm text-red-500">
                                  {resetPasswordForm.formState.errors.confirmPassword.message}
                                </p>
                              )}
                            </div>
                            <Button type="submit" className="w-full" disabled={isLoading}>
                              {isLoading ? "Resetting..." : "Reset Password"}
                            </Button>
                          </form>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Signing In..." : "Sign In"}
                  </Button>
                </motion.form>
              </TabsContent>

              {/* Sign Up Tab */}
              <TabsContent value="signup" className="space-y-4">
                {!otpSent ? (
                  <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    onSubmit={signUpForm.handleSubmit(onSignUpSubmit)}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10"
                          {...signUpForm.register("email")}
                        />
                      </div>
                      {signUpForm.formState.errors.email && (
                        <p className="text-sm text-red-500">
                          {signUpForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          className="pl-10 pr-10"
                          {...signUpForm.register("password")}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {signUpForm.formState.errors.password && (
                        <p className="text-sm text-red-500">
                          {signUpForm.formState.errors.password.message}
                        </p>
                      )}
                      <PasswordStrengthIndicator password={signUpForm.watch("password") || ""} />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-confirm-password"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          className="pl-10 pr-10"
                          {...signUpForm.register("confirmPassword")}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {signUpForm.formState.errors.confirmPassword && (
                        <p className="text-sm text-red-500">
                          {signUpForm.formState.errors.confirmPassword.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading ? "Creating Account..." : "Create Account"}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="text-center">
                      <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <Mail className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold">Check your email</h3>
                      <p className="text-sm text-muted-foreground">
                        We've sent a 6-digit verification code to your email address.
                      </p>
                    </div>

                    <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="signup-otp">Verification Code</Label>
                        <Input
                          id="signup-otp"
                          type="text"
                          placeholder="Enter 6-digit code"
                          maxLength={6}
                          {...otpForm.register("otp")}
                        />
                        {otpForm.formState.errors.otp && (
                          <p className="text-sm text-red-500">
                            {otpForm.formState.errors.otp.message}
                          </p>
                        )}
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Code expires in: {formatTime(otpTimer)}
                          </span>
                          <Button
                            type="button"
                            variant="link"
                            size="sm"
                            onClick={resendOtp}
                            disabled={otpTimer > 0}
                          >
                            <RefreshCw className="h-4 w-4 mr-1" />
                            Resend Code
                          </Button>
                        </div>
                      </div>

                      <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? "Verifying..." : "Verify Email"}
                      </Button>
                    </form>
                  </motion.div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default AuthPage


