import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { App } from '../js/app.js';
import { translations } from '../js/i18n.js';
import { reactionsData } from '../js/data/reactions.js';
import { formulasData } from '../js/data/formulas.js';
import { mountAppMarkup } from './helpers/dom.js';

const createTelegramStub = (overrides = {}) => ({
  ready: vi.fn(),
  expand: vi.fn(),
  themeParams: { bg_color: '#101010', secondary_bg_color: '#202020' },
  HapticFeedback: {
    impactOccurred: vi.fn(),
    selectionChanged: vi.fn(),
    notificationOccurred: vi.fn()
  },
  ...overrides
});

describe('App', () => {
  beforeEach(() => {
    mountAppMarkup();
    localStorage.clear();
    delete window.Telegram;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.documentElement.style.removeProperty('--bg-color');
    document.documentElement.style.removeProperty('--secondary-bg-color');
  });

  it('boots without the Telegram SDK', () => {
    const app = new App();

    expect(app.tg).toBeNull();
    expect(app.currentLang).toBe('uz');
    expect(() => app.haptic('impact')).not.toThrow();
  });

  it('restores the persisted language', () => {
    localStorage.setItem('alkimyo_lang', 'ru');
    expect(new App().currentLang).toBe('ru');
  });

  describe('Telegram integration', () => {
    it('initializes the WebApp and applies theme colors', () => {
      const tg = createTelegramStub();
      window.Telegram = { WebApp: tg };

      new App();

      expect(tg.ready).toHaveBeenCalled();
      expect(tg.expand).toHaveBeenCalled();
      expect(document.documentElement.style.getPropertyValue('--bg-color')).toBe('#101010');
      expect(document.documentElement.style.getPropertyValue('--secondary-bg-color')).toBe('#202020');
    });

    it('survives a theme lookup that throws', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const tg = createTelegramStub();
      Object.defineProperty(tg, 'themeParams', {
        get() { throw new Error('no theme'); }
      });
      window.Telegram = { WebApp: tg };

      expect(() => new App()).not.toThrow();
      expect(warn).toHaveBeenCalled();
    });

    it.each([
      ['impact', 'impactOccurred'],
      ['selection', 'selectionChanged'],
      ['notification_success', 'notificationOccurred'],
      ['notification_error', 'notificationOccurred']
    ])('forwards haptic "%s" to the SDK', (type, method) => {
      const tg = createTelegramStub();
      window.Telegram = { WebApp: tg };
      const app = new App();
      tg.HapticFeedback[method].mockClear();

      app.haptic(type);

      expect(tg.HapticFeedback[method]).toHaveBeenCalled();
    });

    it('ignores haptics when the SDK does not provide them', () => {
      window.Telegram = { WebApp: createTelegramStub({ HapticFeedback: undefined }) };
      const app = new App();

      expect(() => app.haptic()).not.toThrow();
    });
  });

  describe('translations', () => {
    it('returns the translation for the active language', () => {
      const app = new App();
      expect(app.t('calcBtn')).toBe(translations.uz.calcBtn);

      app.currentLang = 'ru';
      expect(app.t('calcBtn')).toBe(translations.ru.calcBtn);
    });

    it('falls back to the key when it is missing', () => {
      expect(new App().t('doesNotExist')).toBe('doesNotExist');
    });

    it('applies text and placeholder translations to the DOM', () => {
      const app = new App();
      expect(document.querySelector('[data-i18n="calcBtn"]').textContent).toBe(translations.uz.calcBtn);
      expect(document.getElementById('elementSearch').placeholder).toBe(translations.uz.searchPlaceholder);

      app.currentLang = 'ru';
      app.updateLanguageUI();
      expect(document.querySelector('[data-i18n="calcBtn"]').textContent).toBe(translations.ru.calcBtn);
      expect(document.getElementById('elementSearch').placeholder).toBe(translations.ru.searchPlaceholder);
    });

    it('toggles the language, persists it and re-renders', () => {
      const app = new App();
      const renderSpy = vi.spyOn(app.tableModule, 'render');

      document.getElementById('langToggle').click();

      expect(app.currentLang).toBe('ru');
      expect(localStorage.getItem('alkimyo_lang')).toBe('ru');
      expect(renderSpy).toHaveBeenCalled();
      expect(document.getElementById('reactionsList').textContent).toContain(reactionsData[0].nameRu);

      document.getElementById('langToggle').click();
      expect(app.currentLang).toBe('uz');
    });
  });

  describe('navigation', () => {
    it('activates the clicked tab only', () => {
      new App();
      const quizNav = document.querySelector('[data-tab="tab-quiz"]');
      quizNav.click();

      expect(quizNav.classList.contains('active')).toBe(true);
      expect(document.querySelectorAll('.nav-item.active')).toHaveLength(1);
      expect(document.getElementById('tab-quiz').classList.contains('active')).toBe(true);
      expect(document.querySelectorAll('.tab-content.active')).toHaveLength(1);
    });
  });

  describe('reactions and formulas', () => {
    it('renders every reaction and formula card', () => {
      new App();

      expect(document.querySelectorAll('.reaction-card')).toHaveLength(reactionsData.length);
      expect(document.querySelectorAll('.formula-card')).toHaveLength(formulasData.length);
      expect(document.getElementById('reactionsList').textContent).toContain(reactionsData[0].equation);
      expect(document.getElementById('formulasList').textContent).toContain(formulasData[0].formula);
    });

    it('filters cards by the search query and restores them when cleared', () => {
      new App();
      const searchInput = document.getElementById('reactionSearch');
      const visible = (selector) =>
        [...document.querySelectorAll(selector)].filter(c => c.style.display !== 'none');

      searchInput.value = reactionsData[0].equation;
      searchInput.dispatchEvent(new window.Event('input'));

      expect(visible('.reaction-card')).toHaveLength(1);
      expect(visible('.formula-card')).toHaveLength(0);

      searchInput.value = '';
      searchInput.dispatchEvent(new window.Event('input'));

      expect(visible('.reaction-card')).toHaveLength(reactionsData.length);
      expect(visible('.formula-card')).toHaveLength(formulasData.length);
    });
  });
});
