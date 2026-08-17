import { translations } from './i18n.js';
import { TableModule } from './modules/table.js';
import { CalculatorModule } from './modules/calculator.js';
import { QuizModule } from './modules/quiz.js';
import { reactionsData } from './data/reactions.js';
import { formulasData } from './data/formulas.js';
import { byId, queryAll, filterByText, initToggleGroup } from './utils/dom.js';
import { DEFAULT_LANG, localized } from './utils/lang.js';
import { infoCardHtml } from './utils/templates.js';

class App {
  constructor() {
    this.tg = window.Telegram?.WebApp || null;
    this.currentLang = localStorage.getItem('alkimyo_lang') || DEFAULT_LANG;
    this.initTelegram();
    this.initNav();
    this.initI18n();

    this.tableModule = new TableModule(this);
    this.calcModule = new CalculatorModule(this);
    this.quizModule = new QuizModule(this);

    this.renderFormulasAndReactions();
    this.updateLanguageUI();
  }

  initTelegram() {
    if (this.tg) {
      this.tg.ready();
      this.tg.expand();
      try {
        if (this.tg.themeParams && this.tg.themeParams.bg_color) {
          document.documentElement.style.setProperty('--bg-color', this.tg.themeParams.bg_color);
          document.documentElement.style.setProperty('--secondary-bg-color', this.tg.themeParams.secondary_bg_color || '#1e293b');
        }
      } catch (e) {
        console.warn('Telegram WebApp themes fallback active');
      }
    }
  }

  haptic(type = 'impact') {
    if (!this.tg?.HapticFeedback) return;
    try {
      if (type === 'impact') this.tg.HapticFeedback.impactOccurred('light');
      if (type === 'selection') this.tg.HapticFeedback.selectionChanged();
      if (type === 'notification_success') this.tg.HapticFeedback.notificationOccurred('success');
      if (type === 'notification_error') this.tg.HapticFeedback.notificationOccurred('error');
    } catch (e) {}
  }

  initNav() {
    initToggleGroup(queryAll('.nav-item'), (item) => {
      queryAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
      });
      byId(item.dataset.tab).classList.add('active');
      this.haptic('selection');
    });
  }

  initI18n() {
    const langBtn = byId('langToggle');
    langBtn.addEventListener('click', () => {
      this.currentLang = this.currentLang === 'uz' ? 'ru' : 'uz';
      localStorage.setItem('alkimyo_lang', this.currentLang);
      this.haptic('impact');
      this.updateLanguageUI();
      this.tableModule.render();
      this.renderFormulasAndReactions();
    });
  }

  t(key) {
    return translations[this.currentLang][key] || key;
  }

  updateLanguageUI() {
    this.applyTranslations('data-i18n', (el, text) => { el.textContent = text; });
    this.applyTranslations('data-i18n-placeholder', (el, text) => { el.placeholder = text; });
  }

  applyTranslations(attribute, assign) {
    queryAll(`[${attribute}]`).forEach(el => {
      const text = translations[this.currentLang][el.getAttribute(attribute)];
      if (text) assign(el, text);
    });
  }

  renderFormulasAndReactions() {
    const lang = this.currentLang;

    byId('reactionsList').innerHTML = reactionsData.map(r => infoCardHtml({
      cls: 'reaction',
      title: localized(r, 'name', lang),
      code: r.equation,
      desc: localized(r, 'desc', lang),
      codeFirst: true
    })).join('');

    byId('formulasList').innerHTML = formulasData.map(f => infoCardHtml({
      cls: 'formula',
      title: localized(f, 'title', lang),
      code: f.formula,
      desc: localized(f, 'desc', lang)
    })).join('');

    byId('reactionSearch').oninput = (e) => {
      const q = e.target.value.toLowerCase().trim();
      filterByText('.reaction-card', q);
      filterByText('.formula-card', q);
    };
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new App();
});
