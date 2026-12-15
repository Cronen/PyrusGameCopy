// Quiz rules (the "earn money" action). The rules are described in DECISIONS.md.

import { questions } from '../data/questions.js'

// The order of a quiz round: 3 easy, 3 medium, 3 hard and 1 very hard.
const ROUND = [
  { level: 'easy', count: 3 },
  { level: 'medium', count: 3 },
  { level: 'hard', count: 3 },
  { level: 'veryHard', count: 1 },
]

// Placeholder values. The real numbers are decided in Phase 6.
// Every question pays the same, whatever its difficulty.
export const QUESTION_REWARD = 50
export const ALL_CORRECT_BONUS = 100

export const LEVEL_NAMES = { easy: 'Let', medium: 'Mellem', hard: 'Svær', veryHard: 'Meget svær' }

function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Picks questions the player hasn't seen yet. When a level runs out, its questions can be used again.
// `used` is the list of question texts already asked in this game.
function pickQuestions(level, count, used) {
  let available = questions[level].filter((q) => !used.includes(q.question))
  if (available.length < count) {
    const levelTexts = questions[level].map((q) => q.question)
    used.splice(0, used.length, ...used.filter((text) => !levelTexts.includes(text)))
    available = questions[level]
  }
  const picked = shuffle(available).slice(0, count)
  used.push(...picked.map((q) => q.question))
  return picked
}

// Creates a new quiz round. The money earned is added straight to the player.
export function createQuizRound(usedQuestions) {
  const roundQuestions = ROUND.flatMap(({ level, count }) =>
    pickQuestions(level, count, usedQuestions).map((q) => ({
      level,
      question: q.question,
      answer: q.answer,
      options: shuffle([q.answer, ...q.wrong]),
    })),
  )

  return {
    questions: roundQuestions,
    index: 0,
    selected: null, // the option the player picked for the current question
    earned: 0,
    over: false,
    allCorrect: false,
  }
}

export function answerQuestion(quiz, player, option) {
  if (quiz.over || quiz.selected !== null) return

  const current = quiz.questions[quiz.index]
  quiz.selected = option

  // A wrong answer ends the round, but the player keeps what they have earned.
  if (option !== current.answer) {
    quiz.over = true
    return
  }

  player.money += QUESTION_REWARD
  quiz.earned += QUESTION_REWARD

  if (quiz.index === quiz.questions.length - 1) {
    player.money += ALL_CORRECT_BONUS
    quiz.earned += ALL_CORRECT_BONUS
    quiz.allCorrect = true
    quiz.over = true
  }
}

export function nextQuestion(quiz) {
  if (quiz.over || quiz.selected === null) return
  quiz.index++
  quiz.selected = null
}
