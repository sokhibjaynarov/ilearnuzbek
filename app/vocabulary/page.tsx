"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Check, X } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { vocabularyWords, type UserProgress, initialProgress } from "@/lib/game-data"

export default function VocabularyPage() {
  const [progress, setProgress] = useState<UserProgress>(initialProgress)
  const [selectedUzbek, setSelectedUzbek] = useState<string | null>(null)
  const [selectedEnglish, setSelectedEnglish] = useState<string | null>(null)
  const [matches, setMatches] = useState<Set<string>>(new Set())
  const [wrongMatch, setWrongMatch] = useState(false)
  const [score, setScore] = useState(0)
  const [gameWords, setGameWords] = useState(vocabularyWords.slice(0, 6))

  // Shuffle English words for display
  const [shuffledEnglish, setShuffledEnglish] = useState<typeof vocabularyWords>([])

  useEffect(() => {
    const saved = localStorage.getItem("uzbek-progress")
    if (saved) {
      setProgress(JSON.parse(saved))
    }
    // Shuffle English words
    setShuffledEnglish([...gameWords].sort(() => Math.random() - 0.5))
  }, [])

  useEffect(() => {
    if (selectedUzbek && selectedEnglish) {
      const uzbekWord = gameWords.find((w) => w.id === selectedUzbek)
      const englishWord = gameWords.find((w) => w.id === selectedEnglish)

      if (uzbekWord?.english === englishWord?.english) {
        // Correct match
        setMatches(new Set([...matches, selectedUzbek, selectedEnglish]))
        setScore(score + 10)
        setSelectedUzbek(null)
        setSelectedEnglish(null)

        // Check if game is complete
        if (matches.size + 2 >= gameWords.length * 2) {
          setTimeout(() => {
            const newProgress = {
              ...progress,
              points: progress.points + score + 10,
              level: Math.floor((progress.points + score + 10) / 100) + 1,
              gamesCompleted: progress.gamesCompleted + 1,
            }
            setProgress(newProgress)
            localStorage.setItem("uzbek-progress", JSON.stringify(newProgress))
          }, 500)
        }
      } else {
        // Wrong match
        setWrongMatch(true)
        setTimeout(() => {
          setSelectedUzbek(null)
          setSelectedEnglish(null)
          setWrongMatch(false)
        }, 800)
      }
    }
  }, [selectedUzbek, selectedEnglish])

  const isMatched = (id: string) => matches.has(id)
  const isSelected = (id: string) => selectedUzbek === id || selectedEnglish === id

  const gameComplete = matches.size >= gameWords.length * 2

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Vocabulary Match</h1>
            <p className="text-sm text-muted-foreground mt-1">Match Uzbek words with English</p>
          </div>
          <div className="bg-primary text-primary-foreground rounded-full px-4 py-2 font-bold">{score} pts</div>
        </div>

        {!gameComplete ? (
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {/* Uzbek Words Column */}
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-center text-foreground mb-4">Uzbek</h2>
              {gameWords.map((word) => (
                <Card
                  key={`uzbek-${word.id}`}
                  className={`p-4 cursor-pointer transition-all duration-300 border-2 ${
                    isMatched(word.id)
                      ? "bg-accent/20 border-accent opacity-50 cursor-not-allowed"
                      : isSelected(word.id)
                        ? wrongMatch
                          ? "bg-destructive/20 border-destructive scale-95"
                          : "bg-primary/20 border-primary scale-105"
                        : "hover:bg-muted border-border hover:scale-105"
                  }`}
                  onClick={() => {
                    if (!isMatched(word.id) && !selectedUzbek) {
                      setSelectedUzbek(word.id)
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground">{word.uzbek}</p>
                    {isMatched(word.id) && <Check className="w-5 h-5 text-accent" />}
                    {isSelected(word.id) && wrongMatch && <X className="w-5 h-5 text-destructive" />}
                  </div>
                </Card>
              ))}
            </div>

            {/* English Words Column */}
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-center text-foreground mb-4">English</h2>
              {shuffledEnglish.map((word) => (
                <Card
                  key={`english-${word.id}`}
                  className={`p-4 cursor-pointer transition-all duration-300 border-2 ${
                    isMatched(word.id)
                      ? "bg-accent/20 border-accent opacity-50 cursor-not-allowed"
                      : isSelected(word.id)
                        ? wrongMatch
                          ? "bg-destructive/20 border-destructive scale-95"
                          : "bg-primary/20 border-primary scale-105"
                        : "hover:bg-muted border-border hover:scale-105"
                  }`}
                  onClick={() => {
                    if (!isMatched(word.id) && !selectedEnglish) {
                      setSelectedEnglish(word.id)
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground">{word.english}</p>
                    {isMatched(word.id) && <Check className="w-5 h-5 text-accent" />}
                    {isSelected(word.id) && wrongMatch && <X className="w-5 h-5 text-destructive" />}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <Card className="p-8 text-center bg-gradient-to-br from-accent/20 to-primary/20 border-2 border-accent">
            <div className="mb-6">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Great Job!</h2>
              <p className="text-muted-foreground mb-4">You matched all the words correctly</p>
              <p className="text-2xl font-bold text-primary">+{score} points</p>
            </div>
            <Link href="/">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Back to Home
              </Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  )
}
