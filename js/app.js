import { translations } from './i18n.js';
import { TableModule } from './modules/table.js';
import { CalculatorModule } from './modules/calculator.js';
import { QuizModule } from './modules/quiz.js';
import { reactionsData } from './data/reactions.js';
import { formulasData } from './data/formulas.js';

export class App {
  constructor() {
    this.tg = window.Telegram?.WebApp || null;
    this.currentLang = localStorage.getItem('alkimyo_lang') || 'uz';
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
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetTab = item.dataset.tab;
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        document.querySelectorAll('.tab-content').forEach(tab => {
          tab.classList.remove('active');
        });
        document.getElementById(targetTab).classList.add('active');
        this.haptic('selection');
      });
    });
  }

  initI18n() {
    const langBtn = document.getElementById('langToggle');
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
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[this.currentLang][key]) {
        el.textContent = translations[this.currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[this.currentLang][key]) {
        el.placeholder = translations[this.currentLang][key];
      }
    });
  }

  renderFormulasAndReactions() {
    const rList = document.getElementById('reactionsList');
    const fList = document.getElementById('formulasList');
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

    const rSearch = document.getElementById('reactionSearch');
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

window.addEventListener('DOMContentLoaded', () => {
  new App();
});
