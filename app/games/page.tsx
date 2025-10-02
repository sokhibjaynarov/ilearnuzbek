"use client"

import { useState, useEffect } from "react"
import { BookOpen, Brain, Headphones, Map } from "lucide-react"
import { GameCard } from "@/components/game-card"
import { ProgressBar } from "@/components/progress-bar"
import { initialProgress, type UserProgress } from "@/lib/game-data"

export default function GamesPage() {
  const [progress, setProgress] = useState<UserProgress>(initialProgress)

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("uzbek-progress")
    if (saved) {
      setProgress(JSON.parse(saved))
    }
  }, [])

  const games = [
    {
      title: "Vocabulary Match",
      description: "Match Uzbek words with their English meanings",
      icon: BookOpen,
      href: "/vocabulary",
      color: "bg-gradient-to-br from-primary to-primary/80",
      iconBg: "bg-white/20",
    },
    {
      title: "Grammar Challenge",
      description: "Fill in the blanks and master Uzbek grammar",
      icon: Brain,
      href: "/grammar",
      color: "bg-gradient-to-br from-secondary to-secondary/80",
      iconBg: "bg-white/20",
    },
    {
      title: "Listening Practice",
      description: "Listen and answer questions to improve comprehension",
      icon: Headphones,
      href: "/listening",
      color: "bg-gradient-to-br from-accent to-accent/80",
      iconBg: "bg-white/20",
    },
    {
      title: "Adventure Quest",
      description: "Learn through an interactive story adventure",
      icon: Map,
      href: "/adventure",
      color: "bg-gradient-to-br from-chart-4 to-chart-4/80",
      iconBg: "bg-white/20",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 text-balance">Learn Uzbek</h1>
          <p className="text-muted-foreground text-lg">Master the language through fun games</p>
        </header>

        {/* Progress Bar */}
        <div className="mb-8">
          <ProgressBar points={progress.points} level={progress.level} />
        </div>

        {/* Game Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {games.map((game) => (
            <GameCard key={game.title} {...game} />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Keep playing to unlock new levels and earn more points</p>
        </footer>
      </div>
    </div>
  )
}
