"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Check, X, Volume2, Play } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { listeningQuestions, type UserProgress, initialProgress } from "@/lib/game-data"

export default function ListeningPage() {
  const [progress, setProgress] = useState<UserProgress>(initialProgress)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [hasPlayed, setHasPlayed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("uzbek-progress")
    if (saved) {
      setProgress(JSON.parse(saved))
    }
  }, [])

  const question = listeningQuestions[currentQuestion]
  const gameComplete = currentQuestion >= listeningQuestions.length

  // Simulate audio playback with text-to-speech
  const playAudio = () => {
    setHasPlayed(true)
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(question.audioText)
      utterance.lang = "uz-UZ" // Uzbek language code
      utterance.rate = 0.8 // Slower for learning
      window.speechSynthesis.cancel() // Cancel any ongoing speech
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleAnswerSelect = (answer: string) => {
    if (isCorrect !== null) return // Already answered

    setSelectedAnswer(answer)
    const correct = answer === question.correctAnswer
    setIsCorrect(correct)

    if (correct) {
      setScore(score + 20)
    }
  }

  const handleNext = () => {
    if (currentQuestion + 1 >= listeningQuestions.length) {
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

    setCurrentQuestion(currentQuestion + 1)
    setSelectedAnswer(null)
    setIsCorrect(null)
    setHasPlayed(false)
  }

  if (gameComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-accent/10 via-background to-accent/5 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center bg-gradient-to-br from-accent/20 to-primary/20 border-2 border-accent">
            <div className="mb-6">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Amazing Listening!</h2>
              <p className="text-muted-foreground mb-4">You completed all listening exercises</p>
              <p className="text-2xl font-bold text-accent">+{score} points</p>
            </div>
            <Link href="/">
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                Back to Home
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/10 via-background to-accent/5 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Listening Practice</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Question {currentQuestion + 1} of {listeningQuestions.length}
            </p>
          </div>
          <div className="bg-accent text-accent-foreground rounded-full px-4 py-2 font-bold">{score} pts</div>
        </div>

        {/* Audio Player Card */}
        <Card className="p-8 mb-6 bg-gradient-to-br from-accent/10 to-accent/5">
          <div className="text-center">
            <div className="mb-4">
              <Volume2 className="w-12 h-12 text-accent mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-4">Listen to the Uzbek phrase</p>
            </div>
            <Button onClick={playAudio} size="lg" className="bg-accent hover:bg-accent/90 text-white gap-2">
              <Play className="w-5 h-5" />
              {hasPlayed ? "Play Again" : "Play Audio"}
            </Button>
          </div>
        </Card>

        {/* Question Card */}
        <Card className="p-6 md:p-8 mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-6 text-center">{question.question}</h3>

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = selectedAnswer === option
              const showCorrect = isCorrect !== null && option === question.correctAnswer
              const showWrong = isSelected && isCorrect === false

              return (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isCorrect !== null}
                  className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left font-medium ${
                    showCorrect
                      ? "bg-accent/20 border-accent text-accent-foreground"
                      : showWrong
                        ? "bg-destructive/20 border-destructive text-destructive-foreground"
                        : isSelected
                          ? "bg-accent/10 border-accent"
                          : "bg-card border-border hover:bg-muted hover:scale-105"
                  } ${isCorrect !== null ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showCorrect && <Check className="w-5 h-5" />}
                    {showWrong && <X className="w-5 h-5" />}
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Feedback */}
        {isCorrect !== null && (
          <Card
            className={`p-6 mb-6 ${isCorrect ? "bg-accent/10 border-accent/20" : "bg-destructive/10 border-destructive/20"}`}
          >
            <p className="text-center font-semibold">
              {isCorrect ? "Correct! Well done!" : `The correct answer was: ${question.correctAnswer}`}
            </p>
            <p className="text-center text-sm text-muted-foreground mt-2">
              Audio text: <span className="font-medium text-foreground">{question.audioText}</span>
            </p>
          </Card>
        )}

        {/* Next Button */}
        {isCorrect !== null && (
          <Button onClick={handleNext} size="lg" className="w-full bg-accent hover:bg-accent/90">
            {currentQuestion + 1 >= listeningQuestions.length ? "Finish" : "Next Question"}
          </Button>
        )}
      </div>
    </div>
  )
}
