import { testsData } from '../data/tests.js';

export class QuizModule {
  constructor(app) {
    this.app = app;
    this.introCard = document.getElementById('quizIntro');
    this.playArea = document.getElementById('quizPlay');
    this.resultCard = document.getElementById('quizResult');

    this.startBtn = document.getElementById('startQuizBtn');
    this.nextBtn = document.getElementById('nextQuestionBtn');
    this.retryBtn = document.getElementById('retryQuizBtn');

    this.timerEl = document.getElementById('quizTimer');
    this.counterEl = document.getElementById('quizCounter');
    this.progressFill = document.getElementById('progressFill');
    this.questionContainer = document.getElementById('questionContainer');
    this.optionsContainer = document.getElementById('optionsContainer');

    this.resultScore = document.getElementById('resultScore');
    this.resultPercentage = document.getElementById('resultPercentage');
    this.resultFeedback = document.getElementById('resultFeedback');
    this.resultIcon = document.getElementById('resultIcon');

    this.currentIndex = 0;
    this.score = 0;
    this.selectedOption = null;
    this.timer = null;
    this.timeLeft = 1800;

    this.initEvents();
  }

  initEvents() {
    this.startBtn.addEventListener('click', () => this.startQuiz());
    this.nextBtn.addEventListener('click', () => this.handleNext());
    this.retryBtn.addEventListener('click', () => this.resetQuiz());
  }

  startQuiz() {
    this.app.haptic('impact');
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
    const q = testsData[this.currentIndex];
    const lang = this.app.currentLang;
    this.selectedOption = null;
    this.nextBtn.disabled = true;

    this.counterEl.textContent = `${this.currentIndex + 1} / ${testsData.length}`;
    this.progressFill.style.width = `${((this.currentIndex + 1) / testsData.length) * 100}%`;
    this.nextBtn.textContent = (this.currentIndex === testsData.length - 1) ? this.app.t('finishBtn') : this.app.t('nextBtn');

    this.questionContainer.textContent = lang === 'uz' ? q.questionUz : q.questionRu;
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
    if (this.currentIndex < testsData.length - 1) {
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

    const total = testsData.length;
    const percent = Math.round((this.score / total) * 100);
    const dtmScore = (this.score * 3.1).toFixed(1);

    this.resultScore.textContent = `${this.score} / ${total} (${dtmScore} Ball)`;
    this.resultPercentage.textContent = `${percent}%`;

    if (percent >= 80) {
      this.resultIcon.textContent = '🥇';
      this.resultFeedback.textContent = this.app.t('resExcellent');
    } else if (percent >= 50) {
      this.resultIcon.textContent = '🥈';
      this.resultFeedback.textContent = this.app.t('resGood');
    } else {
      this.resultIcon.textContent = '📚';
      this.resultFeedback.textContent = this.app.t('resLow');
    }
  }

  resetQuiz() {
    this.resultCard.classList.add('hidden');
    this.introCard.classList.remove('hidden');
  }
}
