"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Check, X, MapPin } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { adventureScenes, type UserProgress, initialProgress } from "@/lib/game-data"

export default function AdventurePage() {
  const [progress, setProgress] = useState<UserProgress>(initialProgress)
  const [currentScene, setCurrentScene] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem("uzbek-progress")
    if (saved) {
      setProgress(JSON.parse(saved))
    }
  }, [])

  const scene = adventureScenes[currentScene]
  const gameComplete = currentScene >= adventureScenes.length

  const handleOptionSelect = (index: number) => {
    if (showFeedback) return // Already selected

    setSelectedOption(index)
    setShowFeedback(true)

    if (scene.options[index].isCorrect) {
      setScore(score + 25)
    }
  }

  const handleNext = () => {
    if (currentScene + 1 >= adventureScenes.length) {
      // Game complete
      const newProgress = {
        ...progress,
        points: progress.points + score,
        level: Math.floor((progress.points + score) / 100) + 1,
        gamesCompleted: progress.gamesCompleted + 1,
      }
      setProgress(newProgress)
      localStorage.setItem("uzbek-progress", JSON.stringify(newProgress))
    }

    setCurrentScene(currentScene + 1)
    setSelectedOption(null)
    setShowFeedback(false)
  }

  if (gameComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-chart-4/10 via-background to-chart-4/5 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center bg-gradient-to-br from-chart-4/20 to-primary/20 border-2 border-chart-4">
            <div className="mb-6">
              <div className="w-20 h-20 bg-chart-4 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Quest Complete!</h2>
              <p className="text-muted-foreground mb-4">You successfully navigated through Tashkent</p>
              <p className="text-2xl font-bold text-chart-4">+{score} points</p>
            </div>
            <Link href="/">
              <Button size="lg" className="bg-chart-4 hover:bg-chart-4/90 text-white">
                Back to Home
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-chart-4/10 via-background to-chart-4/5 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Adventure Quest</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Scene {currentScene + 1} of {adventureScenes.length}
            </p>
          </div>
          <div className="bg-chart-4 text-white rounded-full px-4 py-2 font-bold">{score} pts</div>
        </div>

        {/* Story Card */}
        <Card className="p-6 md:p-8 mb-6 bg-gradient-to-br from-chart-4/5 to-chart-4/10">
          <div className="flex items-start gap-3 mb-4">
            <MapPin className="w-6 h-6 text-chart-4 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-foreground mb-2">Your Journey</h3>
              <p className="text-foreground leading-relaxed">{scene.story}</p>
            </div>
          </div>
        </Card>

        {/* Question Card */}
        <Card className="p-6 md:p-8 mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-6 text-center text-balance">{scene.question}</h3>

          {/* Options */}
          <div className="space-y-3">
            {scene.options.map((option, index) => {
              const isSelected = selectedOption === index
              const showResult = showFeedback && isSelected

              return (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  disabled={showFeedback}
                  className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                    showResult
                      ? option.isCorrect
                        ? "bg-accent/20 border-accent"
                        : "bg-destructive/20 border-destructive"
                      : isSelected
                        ? "bg-chart-4/10 border-chart-4"
                        : "bg-card border-border hover:bg-muted hover:scale-105"
                  } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{option.text}</span>
                    {showResult &&
                      (option.isCorrect ? (
                        <Check className="w-5 h-5 text-accent" />
                      ) : (
                        <X className="w-5 h-5 text-destructive" />
                      ))}
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Feedback */}
        {showFeedback && selectedOption !== null && (
          <Card
            className={`p-6 mb-6 ${
              scene.options[selectedOption].isCorrect
                ? "bg-accent/10 border-accent/20"
                : "bg-destructive/10 border-destructive/20"
            }`}
          >
            <p className="text-center font-medium text-foreground leading-relaxed">
              {scene.options[selectedOption].feedback}
            </p>
          </Card>
        )}

        {/* Next Button */}
        {showFeedback && (
          <Button onClick={handleNext} size="lg" className="w-full bg-chart-4 hover:bg-chart-4/90 text-white">
            {currentScene + 1 >= adventureScenes.length ? "Complete Quest" : "Continue Journey"}
          </Button>
        )}
      </div>
    </div>
  )
}
