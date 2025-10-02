// Mock data for all games

export interface UserProgress {
  points: number
  level: number
  gamesCompleted: number
}

export interface VocabularyWord {
  id: string
  uzbek: string
  english: string
  category: string
}

export interface GrammarQuestion {
  id: string
  sentence: string
  blanks: number[]
  options: string[]
  correctAnswers: string[]
  explanation: string
}

export interface ListeningQuestion {
  id: string
  audioText: string
  question: string
  options: string[]
  correctAnswer: string
}

export interface AdventureScene {
  id: string
  story: string
  question: string
  options: Array<{
    text: string
    isCorrect: boolean
    feedback: string
  }>
}

// Vocabulary data
export const vocabularyWords: VocabularyWord[] = [
  { id: "1", uzbek: "Salom", english: "Hello", category: "greetings" },
  { id: "2", uzbek: "Rahmat", english: "Thank you", category: "greetings" },
  { id: "3", uzbek: "Iltimos", english: "Please", category: "greetings" },
  { id: "4", uzbek: "Ha", english: "Yes", category: "basic" },
  { id: "5", uzbek: "Yo'q", english: "No", category: "basic" },
  { id: "6", uzbek: "Suv", english: "Water", category: "food" },
  { id: "7", uzbek: "Non", english: "Bread", category: "food" },
  { id: "8", uzbek: "Uy", english: "House", category: "places" },
]

// Grammar questions
export const grammarQuestions: GrammarQuestion[] = [
  {
    id: "1",
    sentence: "Men ___ boraman.",
    blanks: [1],
    options: ["maktabga", "maktab", "maktabdan"],
    correctAnswers: ["maktabga"],
    explanation: '"ga" suffix indicates direction (to school)',
  },
  {
    id: "2",
    sentence: "Bu ___ kitob.",
    blanks: [1],
    options: ["mening", "men", "menga"],
    correctAnswers: ["mening"],
    explanation: '"mening" means "my" in Uzbek',
  },
  {
    id: "3",
    sentence: "Biz ___ o'qiymiz.",
    blanks: [1],
    options: ["kitob", "kitobni", "kitoblar"],
    correctAnswers: ["kitobni"],
    explanation: '"ni" suffix marks the direct object',
  },
]

// Listening questions
export const listeningQuestions: ListeningQuestion[] = [
  {
    id: "1",
    audioText: "Salom! Mening ismim Aziza.",
    question: "What is the speaker's name?",
    options: ["Aziza", "Malika", "Dilnoza", "Nodira"],
    correctAnswer: "Aziza",
  },
  {
    id: "2",
    audioText: "Men maktabga boraman.",
    question: "Where is the speaker going?",
    options: ["School", "Home", "Market", "Park"],
    correctAnswer: "School",
  },
  {
    id: "3",
    audioText: "Bu mening kitobim.",
    question: "What does the speaker have?",
    options: ["A book", "A pen", "A bag", "A phone"],
    correctAnswer: "A book",
  },
]

// Adventure scenes
export const adventureScenes: AdventureScene[] = [
  {
    id: "1",
    story: "You arrive at a bustling bazaar in Tashkent. A friendly vendor greets you.",
    question: 'How do you respond to the greeting "Salom"?',
    options: [
      { text: "Salom!", isCorrect: true, feedback: "Perfect! You greeted back politely." },
      { text: "Goodbye", isCorrect: false, feedback: 'Not quite. "Salom" means hello!' },
      { text: "Ignore them", isCorrect: false, feedback: "It's polite to respond to greetings." },
    ],
  },
  {
    id: "2",
    story: "The vendor offers you fresh bread. You want to say thank you.",
    question: "What do you say?",
    options: [
      { text: "Rahmat", isCorrect: true, feedback: "Excellent! You said thank you correctly." },
      { text: "Iltimos", isCorrect: false, feedback: 'That means "please", not "thank you".' },
      { text: "Ha", isCorrect: false, feedback: 'That means "yes", not "thank you".' },
    ],
  },
  {
    id: "3",
    story: "You want to buy some water. How do you ask for it?",
    question: 'What word means "water" in Uzbek?',
    options: [
      { text: "Suv", isCorrect: true, feedback: "Great! You asked for water correctly." },
      { text: "Non", isCorrect: false, feedback: 'That means "bread", not "water".' },
      { text: "Uy", isCorrect: false, feedback: 'That means "house", not "water".' },
    ],
  },
]

// Initial user progress
export const initialProgress: UserProgress = {
  points: 0,
  level: 1,
  gamesCompleted: 0,
}
