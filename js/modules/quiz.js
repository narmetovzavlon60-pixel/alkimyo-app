import { allTests, easyTests, mediumTests, hardTests } from '../data/tests/index.js';
import { getRequiredElement, getRequiredElements } from '../utils/dom.js';

export class QuizModule {
  constructor(app) {
    this.app = app;
    this.introCard = getRequiredElement('quizIntro', 'QuizModule');
    this.playArea = getRequiredElement('quizPlay', 'QuizModule');
    this.resultCard = getRequiredElement('quizResult', 'QuizModule');
    this.quizError = getRequiredElement('quizError', 'QuizModule');

    this.startBtn = getRequiredElement('startQuizBtn', 'QuizModule');
    this.nextBtn = getRequiredElement('nextQuestionBtn', 'QuizModule');
    this.retryBtn = getRequiredElement('retryQuizBtn', 'QuizModule');

    this.timerEl = getRequiredElement('quizTimer', 'QuizModule');
    this.counterEl = getRequiredElement('quizCounter', 'QuizModule');
    this.progressFill = getRequiredElement('progressFill', 'QuizModule');
    this.questionContainer = getRequiredElement('questionContainer', 'QuizModule');
    this.optionsContainer = getRequiredElement('optionsContainer', 'QuizModule');

    this.resultScore = getRequiredElement('resultScore', 'QuizModule');
    this.resultPercentage = getRequiredElement('resultPercentage', 'QuizModule');
    this.resultFeedback = getRequiredElement('resultFeedback', 'QuizModule');
    this.resultIcon = getRequiredElement('resultIcon', 'QuizModule');
    this.levelButtons = getRequiredElements('.level-btn', 'QuizModule');

    this.selectedLevel = 'all';
    this.sessionQuestions = [];
    this.currentIndex = 0;
    this.score = 0;
    this.selectedOption = null;
    this.timer = null;
    this.timeLeft = 1800;

    this.initEvents();
  }

  initEvents() {
    this.levelButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.levelButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedLevel = btn.dataset.level;
        this.app.haptic('selection');
      });
    });

    this.startBtn.addEventListener('click', () => this.startQuiz());
    this.nextBtn.addEventListener('click', () => this.handleNext());
    this.retryBtn.addEventListener('click', () => this.resetQuiz());
  }

  shuffleArray(arr) {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  poolForLevel(level) {
    const pools = {
      all: allTests,
      easy: easyTests,
      medium: mediumTests,
      hard: hardTests
    };
    const pool = pools[level];
    if (!Array.isArray(pool) || pool.length === 0) {
      throw new Error(`[QuizModule] No questions available for level "${level}"`);
    }
    return pool;
  }

  prepareQuestions() {
    const pool = this.poolForLevel(this.selectedLevel);
    const randomizedPool = this.shuffleArray(pool);
    const selected = randomizedPool.slice(0, 30);

    this.sessionQuestions = selected.map((q, i) => {
      if (!Array.isArray(q.optionsUz) || !Array.isArray(q.optionsRu) ||
          q.optionsUz.length !== 4 || q.optionsRu.length !== 4 ||
          !Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) {
        throw new Error(`[QuizModule] Malformed question at index ${i} of level "${this.selectedLevel}"`);
      }

      const permutation = this.shuffleArray([0, 1, 2, 3]);
      const newOptionsUz = permutation.map(idx => q.optionsUz[idx]);
      const newOptionsRu = permutation.map(idx => q.optionsRu[idx]);
      const newCorrect = permutation.indexOf(q.correct);

      return {
        ...q,
        optionsUz: newOptionsUz,
        optionsRu: newOptionsRu,
        correct: newCorrect
      };
    });
  }

  startQuiz() {
    this.app.haptic('impact');

    try {
      this.prepareQuestions();
    } catch (error) {
      console.error('Unable to start the quiz:', error);
      this.quizError.textContent = this.app.t('errQuizStart');
      this.quizError.classList.remove('hidden');
      this.app.haptic('notification_error');
      return;
    }

    this.quizError.classList.add('hidden');
    this.introCard.classList.add('hidden');
    this.resultCard.classList.add('hidden');
    this.playArea.classList.remove('hidden');

    this.currentIndex = 0;
    this.score = 0;
    this.timeLeft = 1800;
    this.startTimer();
    this.renderQuestion();
  }

  startTimer() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.timeLeft--;
      const min = Math.floor(this.timeLeft / 60);
      const sec = this.timeLeft % 60;
      this.timerEl.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;

      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.finishQuiz();
      }
    }, 1000);
  }

  renderQuestion() {
    const q = this.sessionQuestions[this.currentIndex];
    if (!q) {
      console.error(`No question at index ${this.currentIndex} of ${this.sessionQuestions.length}, finishing the quiz`);
      this.finishQuiz();
      return;
    }
    const lang = this.app.currentLang;
    this.selectedOption = null;
    this.nextBtn.disabled = true;

    this.counterEl.textContent = `${this.currentIndex + 1} / ${this.sessionQuestions.length}`;
    this.progressFill.style.width = `${((this.currentIndex + 1) / this.sessionQuestions.length) * 100}%`;
    this.nextBtn.textContent = (this.currentIndex === this.sessionQuestions.length - 1) ? this.app.t('finishBtn') : this.app.t('nextBtn');

    this.questionContainer.textContent = `${this.currentIndex + 1}. ${lang === 'uz' ? q.questionUz : q.questionRu}`;
    const options = lang === 'uz' ? q.optionsUz : q.optionsRu;

    this.optionsContainer.innerHTML = options.map((opt, i) => `
      <button class="option-btn" data-index="${i}">
        ${String.fromCharCode(65 + i)}) ${opt}
      </button>
    `).join('');

    this.optionsContainer.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.selectedOption !== null) return;
        this.selectedOption = parseInt(btn.dataset.index);
        this.app.haptic('selection');

        const isCorrect = this.selectedOption === q.correct;
        if (isCorrect) {
          btn.classList.add('correct');
          this.score++;
          this.app.haptic('notification_success');
        } else {
          btn.classList.add('incorrect');
          const correctBtn = this.optionsContainer.querySelector(`[data-index="${q.correct}"]`);
          if (correctBtn) correctBtn.classList.add('correct');
          this.app.haptic('notification_error');
        }

        this.nextBtn.disabled = false;
      });
    });
  }

  handleNext() {
    this.app.haptic('impact');
    if (this.currentIndex < this.sessionQuestions.length - 1) {
      this.currentIndex++;
      this.renderQuestion();
    } else {
      this.finishQuiz();
    }
  }

  finishQuiz() {
    clearInterval(this.timer);
    this.playArea.classList.add('hidden');
    this.resultCard.classList.remove('hidden');

    const total = this.sessionQuestions.length;
    const percent = total > 0 ? Math.round((this.score / total) * 100) : 0;
    const dtmScore = (this.score * 3.1).toFixed(1);

    this.resultScore.textContent = `${this.score} / ${total} (${dtmScore} Ball)`;
    this.resultPercentage.textContent = `${percent}%`;

    if (percent >= 85) {
      this.resultIcon.textContent = '🥇';
      this.resultFeedback.textContent = this.app.t('resExcellent');
    } else if (percent >= 55) {
      this.resultIcon.textContent = '🥈';
      this.resultFeedback.textContent = this.app.t('resGood');
    } else {
      this.resultIcon.textContent = '📚';
      this.resultFeedback.textContent = this.app.t('resLow');
    }
  }

  resetQuiz() {
    clearInterval(this.timer);
    this.quizError.classList.add('hidden');
    this.resultCard.classList.add('hidden');
    this.introCard.classList.remove('hidden');
  }
}
