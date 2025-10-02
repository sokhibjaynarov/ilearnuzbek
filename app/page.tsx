import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Gamepad2, MessageSquare, Globe, TrendingUp, Facebook, Twitter, Instagram } from "lucide-react"

export default function LandingPage() {
  const features = [
    {
      icon: Gamepad2,
      title: "Gamified learning",
      description: "Learn through fun, interactive games",
    },
    {
      icon: MessageSquare,
      title: "Speaking & listening practice",
      description: "Improve your pronunciation and comprehension",
    },
    {
      icon: Globe,
      title: "Tourist-friendly phrases",
      description: "Essential phrases for traveling in Uzbekistan",
    },
    {
      icon: TrendingUp,
      title: "Track progress",
      description: "Monitor your learning journey with points and levels",
    },
  ]

  const phrases = [
    { uzbek: "Salom", english: "Hello" },
    { uzbek: "Rahmat", english: "Thank you" },
    { uzbek: "Kechirasiz", english: "Excuse me / Sorry" },
    { uzbek: "Qancha turadi?", english: "How much does it cost?" },
    { uzbek: "Menga yordam bering", english: "Help me please" },
    { uzbek: "Men tushunmayapman", english: "I don't understand" },
    { uzbek: "Xayr", english: "Goodbye" },
    { uzbek: "Ha / Yo'q", english: "Yes / No" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img src="/samarkand-registan-square-at-sunset--majestic-isla.jpg" alt="Samarkand Registan" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
            Learn Uzbek. Explore Uzbekistan.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 text-balance">
            Play, Learn & Travel – Master Uzbek language through fun games.
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
            <Link href="/games">Start Learning</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-balance">Why Choose UzLearn?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-balance">See It In Action</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
              <img src="/mobile-app-screenshot-showing-vocabulary-matching-.jpg" alt="Vocabulary Game" className="w-full h-auto" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
              <img src="/mobile-app-screenshot-showing-grammar-quiz-with-mu.jpg" alt="Grammar Challenge" className="w-full h-auto" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
              <img src="/mobile-app-screenshot-showing-progress-tracking-wi.jpg" alt="Progress Tracking" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Why for Tourists Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-balance">Perfect for Tourists</h2>
          <p className="text-center text-muted-foreground mb-12 text-lg text-pretty">
            Learn essential phrases to make your trip to Uzbekistan unforgettable
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {phrases.map((phrase) => (
              <div
                key={phrase.uzbek}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <p className="text-2xl font-semibold text-primary mb-2">{phrase.uzbek}</p>
                <p className="text-muted-foreground">{phrase.english}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Links */}
            <nav className="flex gap-6 text-sm">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/games" className="text-muted-foreground hover:text-foreground transition-colors">
                Games
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </nav>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Copyright © 2025 UzLearn. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
