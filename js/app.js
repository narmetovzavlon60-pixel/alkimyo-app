import { translations } from './i18n.js';
import { TableModule } from './modules/table.js';
import { CalculatorModule } from './modules/calculator.js';
import { QuizModule } from './modules/quiz.js';
import { reactionsData } from './data/reactions.js';
import { formulasData } from './data/formulas.js';
import { getRequiredElement } from './utils/dom.js';
import { readStoredValue, writeStoredValue } from './utils/storage.js';

const DEFAULT_LANG = 'uz';
const LANG_STORAGE_KEY = 'alkimyo_lang';

class App {
  constructor() {
    this.tg = window.Telegram?.WebApp || null;
    this.currentLang = this.resolveLang(readStoredValue(LANG_STORAGE_KEY));
    this.initTelegram();
    this.initNav();
    this.initI18n();

    this.tableModule = new TableModule(this);
    this.calcModule = new CalculatorModule(this);
    this.quizModule = new QuizModule(this);

    this.renderFormulasAndReactions();
    this.updateLanguageUI();
  }

  resolveLang(lang) {
    if (lang && Object.prototype.hasOwnProperty.call(translations, lang)) return lang;
    if (lang) console.warn(`Unsupported language "${lang}", falling back to "${DEFAULT_LANG}"`);
    return DEFAULT_LANG;
  }

  initTelegram() {
    if (!this.tg) return;
    this.tg.ready();
    this.tg.expand();
    try {
      if (this.tg.themeParams && this.tg.themeParams.bg_color) {
        document.documentElement.style.setProperty('--bg-color', this.tg.themeParams.bg_color);
        document.documentElement.style.setProperty('--secondary-bg-color', this.tg.themeParams.secondary_bg_color || '#1e293b');
      }
    } catch (error) {
      console.warn('Telegram theme params unavailable, using fallback theme:', error);
    }
  }

  haptic(type = 'impact') {
    if (!this.tg?.HapticFeedback) return;
    try {
      if (type === 'impact') this.tg.HapticFeedback.impactOccurred('light');
      else if (type === 'selection') this.tg.HapticFeedback.selectionChanged();
      else if (type === 'notification_success') this.tg.HapticFeedback.notificationOccurred('success');
      else if (type === 'notification_error') this.tg.HapticFeedback.notificationOccurred('error');
      else console.warn(`Unknown haptic feedback type "${type}"`);
    } catch (error) {
      console.debug(`Haptic feedback "${type}" failed:`, error);
    }
  }

  initNav() {
    const navItems = document.querySelectorAll('.nav-item');
    if (navItems.length === 0) throw new Error('[App] Bottom navigation items are missing from the DOM');

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetTab = item.dataset.tab;
        const targetSection = targetTab ? document.getElementById(targetTab) : null;
        if (!targetSection) {
          console.error(`Navigation target "${targetTab}" does not exist, ignoring click`);
          return;
        }

        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        document.querySelectorAll('.tab-content').forEach(tab => {
          tab.classList.remove('active');
        });
        targetSection.classList.add('active');
        this.haptic('selection');
      });
    });
  }

  initI18n() {
    const langBtn = getRequiredElement('langToggle', 'App');
    langBtn.addEventListener('click', () => {
      this.currentLang = this.currentLang === 'uz' ? 'ru' : 'uz';
      writeStoredValue(LANG_STORAGE_KEY, this.currentLang);
      this.haptic('impact');
      this.updateLanguageUI();
      this.tableModule.render();
      this.renderFormulasAndReactions();
    });
  }

  t(key) {
    return translations[this.currentLang]?.[key] || translations[DEFAULT_LANG][key] || key;
  }

  updateLanguageUI() {
    const dictionary = translations[this.currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dictionary[key]) {
        el.textContent = dictionary[key];
      } else {
        console.warn(`Missing "${this.currentLang}" translation for key "${key}"`);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dictionary[key]) {
        el.placeholder = dictionary[key];
      } else {
        console.warn(`Missing "${this.currentLang}" placeholder translation for key "${key}"`);
      }
    });
  }

  renderFormulasAndReactions() {
    const rList = getRequiredElement('reactionsList', 'App');
    const fList = getRequiredElement('formulasList', 'App');
    const lang = this.currentLang;

    rList.innerHTML = reactionsData.map(r => `
      <div class="reaction-card">
        <div class="reaction-eq">${r.equation}</div>
        <div style="font-weight: 600; font-size: 13px; margin: 2px 0;">${lang === 'uz' ? r.nameUz : r.nameRu}</div>
        <div class="reaction-desc">${lang === 'uz' ? r.descUz : r.descRu}</div>
      </div>
    `).join('');

    fList.innerHTML = formulasData.map(f => `
      <div class="formula-card">
        <div style="font-weight: 600; font-size: 13px; margin-bottom: 2px;">${lang === 'uz' ? f.titleUz : f.titleRu}</div>
        <div class="formula-eq">${f.formula}</div>
        <div class="formula-desc">${lang === 'uz' ? f.descUz : f.descRu}</div>
      </div>
    `).join('');

    const rSearch = getRequiredElement('reactionSearch', 'App');
    rSearch.oninput = (e) => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll('.reaction-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? 'block' : 'none';
      });
      document.querySelectorAll('.formula-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? 'block' : 'none';
      });
    };
  }
}

function showStartupError(error) {
  const banner = document.getElementById('appError');
  const message = translations[DEFAULT_LANG].startupError;
  if (banner) {
    banner.textContent = `${message} (${error?.message || error})`;
    banner.classList.remove('hidden');
  } else {
    alert(message);
  }
}

window.addEventListener('error', (event) => {
  console.error('Uncaught error:', event.error || event.message);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

window.addEventListener('DOMContentLoaded', () => {
  try {
    new App();
  } catch (error) {
    console.error('Al-Kimyo failed to start:', error);
    showStartupError(error);
  }
});
