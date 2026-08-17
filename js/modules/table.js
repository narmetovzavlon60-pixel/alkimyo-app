import { elementsData } from '../data/elements.js';
import { byId, queryAll, show, hide, initToggleGroup } from '../utils/dom.js';
import { localized } from '../utils/lang.js';

export class TableModule {
  constructor(app) {
    this.app = app;
    this.container = byId('elementsGrid');
    this.searchInput = byId('elementSearch');
    this.filterChips = queryAll('.chip');
    this.modal = byId('elementModal');
    this.modalOverlay = byId('modalOverlay');
    this.modalClose = byId('modalClose');
    this.modalContent = byId('modalContent');
    this.currentFilter = 'all';
    this.searchQuery = '';

    this.initEvents();
    this.render();
  }

  initEvents() {
    this.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.toLowerCase().trim();
      this.render();
    });

    initToggleGroup(this.filterChips, (chip) => {
      this.currentFilter = chip.dataset.filter;
      this.app.haptic('selection');
      this.render();
    });

    this.modalOverlay.addEventListener('click', () => this.closeModal());
    this.modalClose.addEventListener('click', () => this.closeModal());
  }

  render() {
    const lang = this.app.currentLang;
    const filtered = elementsData.filter(elem => {
      const name = localized(elem, 'name', lang).toLowerCase();
      const matchSearch = elem.symbol.toLowerCase().includes(this.searchQuery) ||
                          elem.number.toString() === this.searchQuery ||
                          name.includes(this.searchQuery);
      const matchFilter = this.currentFilter === 'all' || elem.type === this.currentFilter;
      return matchSearch && matchFilter;
    });

    this.container.innerHTML = filtered.map(elem => `
      <div class="element-card ${elem.type}" data-num="${elem.number}">
        <span class="element-number">${elem.number}</span>
        <span class="element-mass">${elem.mass.toFixed(1)}</span>
        <span class="element-symbol">${elem.symbol}</span>
        <span class="element-name">${localized(elem, 'name', lang)}</span>
      </div>
    `).join('');

    queryAll('.element-card', this.container).forEach(card => {
      card.addEventListener('click', () => {
        const num = parseInt(card.dataset.num);
        this.openModal(num);
      });
    });
  }

  openModal(atomicNumber) {
    const elem = elementsData.find(e => e.number === atomicNumber);
    if (!elem) return;

    this.app.haptic('impact');
    const t = this.app.t.bind(this.app);
    const lang = this.app.currentLang;

    this.modalContent.innerHTML = `
      <div class="elem-detail-header">
        <div class="elem-large-badge">
          <div class="elem-large-symbol">${elem.symbol}</div>
          <div class="elem-large-num">№ ${elem.number}</div>
        </div>
        <div>
          <h2 style="font-size: 20px; font-weight: 700;">${localized(elem, 'name', lang)}</h2>
          <span style="color: var(--hint-color); font-size: 13px;">${t('molarMassLabel')} ${elem.mass} g/mol</span>
        </div>
      </div>
      <table class="detail-table">
        <tr>
          <td>${t('valency')}</td>
          <td>${elem.valency}</td>
        </tr>
        <tr>
          <td>${t('group')} / ${t('period')}</td>
          <td>${elem.group} / ${elem.period}</td>
        </tr>
        <tr>
          <td>${t('electronConfig')}</td>
          <td><code>${elem.config}</code></td>
        </tr>
        <tr>
          <td>${t('density')}</td>
          <td>${elem.density}</td>
        </tr>
        <tr>
          <td>${t('meltingPoint')}</td>
          <td>${elem.melt}</td>
        </tr>
      </table>
      <div style="margin-top: 16px; font-size: 13px; line-height: 1.4; color: var(--text-color);">
        <strong style="color: var(--accent-color);">${t('description')}:</strong>
        <p style="margin-top: 4px;">${localized(elem, 'desc', lang)}</p>
      </div>
    `;

    show(this.modal);
  }

  closeModal() {
    hide(this.modal);
  }
}
