import { allTests, easyTests, mediumTests, hardTests } from '../data/tests/index.js';
import { byId, queryAll, show, hide, initToggleGroup } from '../utils/dom.js';
import { localized } from '../utils/lang.js';

export class QuizModule {
  constructor(app) {
    this.app = app;
    this.introCard = byId('quizIntro');
    this.playArea = byId('quizPlay');
    this.resultCard = byId('quizResult');

    this.startBtn = byId('startQuizBtn');
    this.nextBtn = byId('nextQuestionBtn');
    this.retryBtn = byId('retryQuizBtn');

    this.timerEl = byId('quizTimer');
    this.counterEl = byId('quizCounter');
    this.progressFill = byId('progressFill');
    this.questionContainer = byId('questionContainer');
    this.optionsContainer = byId('optionsContainer');

    this.resultScore = byId('resultScore');
    this.resultPercentage = byId('resultPercentage');
    this.resultFeedback = byId('resultFeedback');
    this.resultIcon = byId('resultIcon');
    this.levelButtons = queryAll('.level-btn');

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
    initToggleGroup(this.levelButtons, (btn) => {
      this.selectedLevel = btn.dataset.level;
      this.app.haptic('selection');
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

  prepareQuestions() {
    let pool = allTests;
    if (this.selectedLevel === 'easy') pool = easyTests;
    else if (this.selectedLevel === 'medium') pool = mediumTests;
    else if (this.selectedLevel === 'hard') pool = hardTests;

    const randomizedPool = this.shuffleArray(pool);
    const selected = randomizedPool.slice(0, 30);

    this.sessionQuestions = selected.map(q => {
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
    this.prepareQuestions();
    hide(this.introCard);
    hide(this.resultCard);
    show(this.playArea);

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
    const lang = this.app.currentLang;
    this.selectedOption = null;
    this.nextBtn.disabled = true;

    this.counterEl.textContent = `${this.currentIndex + 1} / ${this.sessionQuestions.length}`;
    this.progressFill.style.width = `${((this.currentIndex + 1) / this.sessionQuestions.length) * 100}%`;
    this.nextBtn.textContent = (this.currentIndex === this.sessionQuestions.length - 1) ? this.app.t('finishBtn') : this.app.t('nextBtn');

    this.questionContainer.textContent = `${this.currentIndex + 1}. ${localized(q, 'question', lang)}`;
    const options = localized(q, 'options', lang);

    this.optionsContainer.innerHTML = options.map((opt, i) => `
      <button class="option-btn" data-index="${i}">
        ${String.fromCharCode(65 + i)}) ${opt}
      </button>
    `).join('');

    queryAll('.option-btn', this.optionsContainer).forEach(btn => {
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
    hide(this.playArea);
    show(this.resultCard);

    const total = this.sessionQuestions.length;
    const percent = Math.round((this.score / total) * 100);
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
    hide(this.resultCard);
    show(this.introCard);
  }
}
