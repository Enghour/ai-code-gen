"use client"

import { motion } from "framer-motion"
import { Progress } from "@/components/ui/progress"
import { Check, X } from "lucide-react"

interface PasswordStrengthIndicatorProps {
  password: string
}

const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
  const getPasswordStrength = (password: string) => {
    let score = 0
    const checks = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      symbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    }

    Object.values(checks).forEach((check) => {
      if (check) score += 20
    })

    return { score, checks }
  }

  const { score, checks } = getPasswordStrength(password)

  const getStrengthColor = (score: number) => {
    if (score < 40) return "bg-red-500"
    if (score < 80) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getStrengthText = (score: number) => {
    if (score < 40) return "Weak"
    if (score < 80) return "Medium"
    return "Strong"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-3"
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Password Strength</span>
          <span className={`font-medium ${
            score < 40 ? "text-red-500" : 
            score < 80 ? "text-yellow-500" : 
            "text-green-500"
          }`}>
            {getStrengthText(score)}
          </span>
        </div>
        <Progress 
          value={score} 
          className="h-2"
        />
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm text-muted-foreground">Requirements:</div>
        <div className="space-y-1">
          {[
            { key: "length", label: "At least 8 characters" },
            { key: "lowercase", label: "One lowercase letter" },
            { key: "uppercase", label: "One uppercase letter" },
            { key: "number", label: "One number" },
            { key: "symbol", label: "One special character" },
          ].map(({ key, label }) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center space-x-2 text-sm"
            >
              {checks[key as keyof typeof checks] ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <X className="h-4 w-4 text-red-500" />
              )}
              <span className={checks[key as keyof typeof checks] ? "text-green-600" : "text-red-600"}>
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default PasswordStrengthIndicator






