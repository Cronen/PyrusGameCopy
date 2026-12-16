<script setup>
import { computed } from 'vue'
import { answerQuestion, nextQuestion, QUESTION_REWARD, ALL_CORRECT_BONUS, LEVEL_NAMES } from '../game/quiz.js'

const props = defineProps({ quiz: Object, player: Object })
defineEmits(['finish'])

const current = computed(() => props.quiz.questions[props.quiz.index])
const answered = computed(() => props.quiz.selected !== null)

// Colours the options after the player has answered: the correct one green, a wrong pick red.
function optionClass(option) {
  if (!answered.value) return ''
  if (option === current.value.answer) return 'correct'
  if (option === props.quiz.selected) return 'wrong'
  return ''
}
</script>

<template>
  <section class="panel">
    <h2>Quiz</h2>
    <p class="quiz-info">
      Spørgsmål {{ quiz.index + 1 }} af {{ quiz.questions.length }} ·
      {{ LEVEL_NAMES[current.level] }} · {{ QUESTION_REWARD }} kr. ·
      Tjent indtil nu: {{ quiz.earned }} kr.
    </p>

    <p class="question">{{ current.question }}</p>

    <div class="options">
      <button
        v-for="option in current.options"
        :key="option"
        :class="optionClass(option)"
        :disabled="answered"
        @click="answerQuestion(quiz, player, option)"
      >
        {{ option }}
      </button>
    </div>

    <div v-if="answered" class="quiz-result">
      <template v-if="quiz.over">
        <p v-if="quiz.allCorrect">
          Alle rigtige! Du får en bonus på {{ ALL_CORRECT_BONUS }} kr.
        </p>
        <p v-else>Forkert. Det rigtige svar var: {{ current.answer }}.</p>
        <p>Du tjente {{ quiz.earned }} kr. i denne runde.</p>
        <button @click="$emit('finish')">Afslut runden</button>
      </template>

      <template v-else>
        <p>Rigtigt! +{{ QUESTION_REWARD }} kr.</p>
        <button @click="nextQuestion(quiz)">Næste spørgsmål</button>
      </template>
    </div>
  </section>
</template>

<style scoped>
.quiz-info {
  color: #666;
  font-size: 0.9rem;
}

.question {
  font-size: 1.15rem;
  font-weight: bold;
}

.options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.options button {
  padding: 0.8rem 1rem;
  background: var(--green);
}

.options button:disabled {
  background: #aaa;
}

.options button.correct {
  background: #2f9a5a;
}

.options button.wrong {
  background: var(--red);
}

.quiz-result {
  margin-top: 1rem;
}
</style>
