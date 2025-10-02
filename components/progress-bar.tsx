"use client"

import { Trophy, Star } from "lucide-react"

interface ProgressBarProps {
  points: number
  level: number
}

export function ProgressBar({ points, level }: ProgressBarProps) {
  const pointsForNextLevel = level * 100
  const progress = ((points % 100) / pointsForNextLevel) * 100

  return (
    <div className="bg-card rounded-2xl p-4 shadow-lg border-2 border-primary/20">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-full p-2">
            <Trophy className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Level {level}</p>
            <p className="text-xs text-muted-foreground">{points} points</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-secondary text-secondary" />
          <span className="text-lg font-bold text-foreground">{points}</span>
        </div>
      </div>
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-primary via-secondary to-accent h-full rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-2 text-center">
        {pointsForNextLevel - (points % 100)} points to level {level + 1}
      </p>
    </div>
  )
}
