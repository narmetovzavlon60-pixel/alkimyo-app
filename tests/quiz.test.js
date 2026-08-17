import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { QuizModule } from '../js/modules/quiz.js';
import { allTests, easyTests, mediumTests, hardTests } from '../js/data/tests/index.js';
import { mountAppMarkup, createAppStub } from './helpers/dom.js';

describe('QuizModule', () => {
  let quiz;
  let app;

  beforeEach(() => {
    mountAppMarkup();
    app = createAppStub();
    quiz = new QuizModule(app);
  });

  afterEach(() => {
    clearInterval(quiz.timer);
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  const answer = (index) => quiz.optionsContainer.querySelector(`[data-index="${index}"]`).click();
  const answerCurrent = (correctly) => {
    const correct = quiz.sessionQuestions[quiz.currentIndex].correct;
    answer(correctly ? correct : (correct + 1) % 4);
  };

  describe('shuffleArray', () => {
    it('returns a new array with the same members', () => {
      const input = [1, 2, 3, 4, 5];
      const result = quiz.shuffleArray(input);

      expect(result).not.toBe(input);
      expect(input).toEqual([1, 2, 3, 4, 5]);
      expect([...result].sort()).toEqual(input);
    });

    it('eventually produces a different order', () => {
      const input = Array.from({ length: 20 }, (_, i) => i);
      const shuffles = Array.from({ length: 5 }, () => quiz.shuffleArray(input).join(','));
      expect(shuffles.some(s => s !== input.join(','))).toBe(true);
    });
  });

  describe('level selection', () => {
    it.each([
      ['easy', easyTests],
      ['medium', mediumTests],
      ['hard', hardTests],
      ['all', allTests]
    ])('draws %s questions from the matching pool', (level, pool) => {
      quiz.selectedLevel = level;
      quiz.prepareQuestions();

      const poolIds = new Set(pool.map(q => q.id));
      expect(quiz.sessionQuestions.every(q => poolIds.has(q.id))).toBe(true);
    });

    it('activates the clicked level button and stores its level', () => {
      const hardBtn = [...quiz.levelButtons].find(b => b.dataset.level === 'hard');
      hardBtn.click();

      expect(quiz.selectedLevel).toBe('hard');
      expect(hardBtn.classList.contains('active')).toBe(true);
      expect([...quiz.levelButtons].filter(b => b.classList.contains('active'))).toHaveLength(1);
    });
  });

  describe('prepareQuestions', () => {
    it('selects at most 30 unique questions', () => {
      quiz.prepareQuestions();

      expect(quiz.sessionQuestions).toHaveLength(30);
      expect(new Set(quiz.sessionQuestions.map(q => q.id)).size).toBe(30);
    });

    it('shuffles options while keeping the correct answer pointed at the right text', () => {
      quiz.prepareQuestions();

      quiz.sessionQuestions.forEach(q => {
        const original = allTests.find(o => o.id === q.id);
        expect(q.optionsUz).toHaveLength(4);
        expect([...q.optionsUz].sort()).toEqual([...original.optionsUz].sort());
        expect(q.optionsUz[q.correct]).toBe(original.optionsUz[original.correct]);
        expect(q.optionsRu[q.correct]).toBe(original.optionsRu[original.correct]);
      });
    });

    it('does not always place the correct answer at the same position', () => {
      quiz.prepareQuestions();
      const positions = new Set(quiz.sessionQuestions.map(q => q.correct));
      expect(positions.size).toBeGreaterThan(1);
    });
  });

  describe('startQuiz', () => {
    it('resets state and reveals the play area', () => {
      quiz.score = 7;
      quiz.currentIndex = 5;
      quiz.startQuiz();

      expect(quiz.score).toBe(0);
      expect(quiz.currentIndex).toBe(0);
      expect(quiz.timeLeft).toBe(1800);
      expect(quiz.introCard.classList.contains('hidden')).toBe(true);
      expect(quiz.resultCard.classList.contains('hidden')).toBe(true);
      expect(quiz.playArea.classList.contains('hidden')).toBe(false);
    });

    it('is wired to the start button', () => {
      const spy = vi.spyOn(quiz, 'startQuiz');
      quiz.startBtn.click();
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('timer', () => {
    it('counts down and formats mm:ss', () => {
      vi.useFakeTimers();
      quiz.startQuiz();

      vi.advanceTimersByTime(65_000);

      expect(quiz.timeLeft).toBe(1735);
      expect(quiz.timerEl.textContent).toBe('28:55');
    });

    it('finishes the quiz when time runs out', () => {
      vi.useFakeTimers();
      quiz.startQuiz();
      quiz.timeLeft = 2;

      vi.advanceTimersByTime(3000);

      expect(quiz.resultCard.classList.contains('hidden')).toBe(false);
      expect(quiz.playArea.classList.contains('hidden')).toBe(true);
    });
  });

  describe('renderQuestion', () => {
    beforeEach(() => quiz.startQuiz());

    it('renders the counter, progress, options and disables next', () => {
      expect(quiz.counterEl.textContent).toBe('1 / 30');
      expect(quiz.progressFill.style.width).toBe(`${(1 / 30) * 100}%`);
      expect(quiz.nextBtn.disabled).toBe(true);
      expect(quiz.nextBtn.textContent).toBe('nextBtn');

      const buttons = quiz.optionsContainer.querySelectorAll('.option-btn');
      expect(buttons).toHaveLength(4);
      expect([...buttons].map(b => b.textContent.trim()[0])).toEqual(['A', 'B', 'C', 'D']);
    });

    it('shows the question in the active language', () => {
      const q = quiz.sessionQuestions[0];
      expect(quiz.questionContainer.textContent).toBe(`1. ${q.questionUz}`);

      app.currentLang = 'ru';
      quiz.renderQuestion();
      expect(quiz.questionContainer.textContent).toBe(`1. ${q.questionRu}`);
      expect(quiz.optionsContainer.textContent).toContain(q.optionsRu[0]);
    });

    it('labels the last question button as finish', () => {
      quiz.currentIndex = quiz.sessionQuestions.length - 1;
      quiz.renderQuestion();
      expect(quiz.nextBtn.textContent).toBe('finishBtn');
    });

    it('scores a correct answer and enables next', () => {
      answerCurrent(true);
      const correct = quiz.sessionQuestions[0].correct;

      expect(quiz.score).toBe(1);
      expect(quiz.selectedOption).toBe(correct);
      expect(quiz.optionsContainer.querySelector(`[data-index="${correct}"]`).classList.contains('correct')).toBe(true);
      expect(quiz.nextBtn.disabled).toBe(false);
    });

    it('marks a wrong answer and reveals the correct one', () => {
      const correct = quiz.sessionQuestions[0].correct;
      const wrong = (correct + 1) % 4;
      answer(wrong);

      expect(quiz.score).toBe(0);
      expect(quiz.optionsContainer.querySelector(`[data-index="${wrong}"]`).classList.contains('incorrect')).toBe(true);
      expect(quiz.optionsContainer.querySelector(`[data-index="${correct}"]`).classList.contains('correct')).toBe(true);
    });

    it('ignores further clicks once answered', () => {
      const correct = quiz.sessionQuestions[0].correct;
      answer(correct);
      answer(correct);

      expect(quiz.score).toBe(1);
    });
  });

  describe('handleNext', () => {
    beforeEach(() => quiz.startQuiz());

    it('advances to the next question', () => {
      answerCurrent(true);
      quiz.nextBtn.click();

      expect(quiz.currentIndex).toBe(1);
      expect(quiz.counterEl.textContent).toBe('2 / 30');
      expect(quiz.selectedOption).toBeNull();
    });

    it('finishes on the last question', () => {
      quiz.currentIndex = quiz.sessionQuestions.length - 1;
      quiz.renderQuestion();
      answerCurrent(true);
      quiz.nextBtn.click();

      expect(quiz.resultCard.classList.contains('hidden')).toBe(false);
    });
  });

  describe('finishQuiz', () => {
    const finishWith = (correctCount) => {
      quiz.startQuiz();
      for (let i = 0; i < quiz.sessionQuestions.length; i++) {
        answerCurrent(i < correctCount);
        quiz.handleNext();
      }
    };

    it('reports the DTM score, percentage and stops the timer', () => {
      finishWith(30);

      expect(quiz.resultScore.textContent).toBe('30 / 30 (93.0 Ball)');
      expect(quiz.resultPercentage.textContent).toBe('100%');
      expect(quiz.resultIcon.textContent).toBe('🥇');
      expect(quiz.resultFeedback.textContent).toBe('resExcellent');
      expect(quiz.playArea.classList.contains('hidden')).toBe(true);
    });

    it.each([
      [26, '🥇', 'resExcellent'],
      [20, '🥈', 'resGood'],
      [5, '📚', 'resLow']
    ])('grades %i correct answers as %s', (correctCount, icon, feedback) => {
      finishWith(correctCount);

      expect(quiz.resultIcon.textContent).toBe(icon);
      expect(quiz.resultFeedback.textContent).toBe(feedback);
      expect(quiz.resultScore.textContent).toContain(`${correctCount} / 30`);
    });
  });

  describe('resetQuiz', () => {
    it('returns to the intro card', () => {
      quiz.startQuiz();
      quiz.finishQuiz();
      quiz.retryBtn.click();

      expect(quiz.resultCard.classList.contains('hidden')).toBe(true);
      expect(quiz.introCard.classList.contains('hidden')).toBe(false);
    });
  });
});
