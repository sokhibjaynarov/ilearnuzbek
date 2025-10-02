"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Check, X, Lightbulb } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { grammarQuestions, type UserProgress, initialProgress } from "@/lib/game-data"

export default function GrammarPage() {
  const [progress, setProgress] = useState<UserProgress>(initialProgress)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem("uzbek-progress")
    if (saved) {
      setProgress(JSON.parse(saved))
    }
  }, [])

  const question = grammarQuestions[currentQuestion]
  const gameComplete = currentQuestion >= grammarQuestions.length

  const handleAnswerSelect = (answer: string) => {
    if (isCorrect !== null) return // Already answered

    setSelectedAnswer(answer)
    const correct = question.correctAnswers.includes(answer)
    setIsCorrect(correct)
    setShowExplanation(true)

    if (correct) {
      setScore(score + 15)
    }
  }

  const handleNext = () => {
    if (currentQuestion + 1 >= grammarQuestions.length) {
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
    setShowExplanation(false)
  }

  const renderSentence = () => {
    const parts = question.sentence.split("___")
    return (
      <div className="text-xl md:text-2xl font-semibold text-foreground text-center mb-8 flex flex-wrap items-center justify-center gap-2">
        <span>{parts[0]}</span>
        <span className="inline-block min-w-[120px] px-4 py-2 bg-muted border-2 border-dashed border-primary rounded-lg">
          {selectedAnswer || "___"}
        </span>
        <span>{parts[1]}</span>
      </div>
    )
  }

  if (gameComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-secondary/10 via-background to-secondary/5 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary">
            <div className="mb-6">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Excellent Work!</h2>
              <p className="text-muted-foreground mb-4">You completed all grammar challenges</p>
              <p className="text-2xl font-bold text-secondary">+{score} points</p>
            </div>
            <Link href="/">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Back to Home
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/10 via-background to-secondary/5 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Grammar Challenge</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Question {currentQuestion + 1} of {grammarQuestions.length}
            </p>
          </div>
          <div className="bg-secondary text-secondary-foreground rounded-full px-4 py-2 font-bold">{score} pts</div>
        </div>

        {/* Question Card */}
        <Card className="p-6 md:p-8 mb-6">
          <p className="text-sm text-muted-foreground mb-4 text-center">Fill in the blank:</p>
          {renderSentence()}

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = selectedAnswer === option
              const showCorrect = isCorrect !== null && question.correctAnswers.includes(option)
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
                          ? "bg-secondary/20 border-secondary"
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

        {/* Explanation */}
        {showExplanation && (
          <Card className="p-6 mb-6 bg-primary/5 border-primary/20">
            <div className="flex gap-3">
              <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Explanation</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{question.explanation}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Next Button */}
        {isCorrect !== null && (
          <Button onClick={handleNext} size="lg" className="w-full bg-secondary hover:bg-secondary/90">
            {currentQuestion + 1 >= grammarQuestions.length ? "Finish" : "Next Question"}
          </Button>
        )}
      </div>
    </div>
  )
}
