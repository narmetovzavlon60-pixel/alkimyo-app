import { allTests, easyTests, mediumTests, hardTests } from '../data/tests/index.js';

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
    this.levelButtons = document.querySelectorAll('.level-btn');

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
    const lang = this.app.currentLang;
    this.selectedOption = null;
    this.nextBtn.disabled = true;

    this.counterEl.textContent = `${this.currentIndex + 1} / ${this.sessionQuestions.length}`;
    this.progressFill.style.width = `${((this.currentIndex + 1) / this.sessionQuestions.length) * 100}%`;
    this.nextBtn.textContent = (this.currentIndex === this.sessionQuestions.length - 1) ? this.app.t('finishBtn') : this.app.t('nextBtn');

    this.questionContainer.textContent = `${this.currentIndex + 1}. ${lang === 'uz' ? q.questionUz : q.questionRu}`;
    const options = lang === 'uz' ? q.optionsUz : q.optionsRu;

    this.optionsContainer.replaceChildren(...options.map((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.dataset.index = String(i);
      btn.textContent = `${String.fromCharCode(65 + i)}) ${opt}`;
      return btn;
    }));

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
    this.resultCard.classList.add('hidden');
    this.introCard.classList.remove('hidden');
  }
}
