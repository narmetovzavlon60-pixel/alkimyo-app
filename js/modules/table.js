import { elementsData } from '../data/elements.js';
import { getRequiredElement, getRequiredElements } from '../utils/dom.js';

export class TableModule {
  constructor(app) {
    this.app = app;
    this.container = getRequiredElement('elementsGrid', 'TableModule');
    this.searchInput = getRequiredElement('elementSearch', 'TableModule');
    this.filterChips = getRequiredElements('.chip', 'TableModule');
    this.modal = getRequiredElement('elementModal', 'TableModule');
    this.modalOverlay = getRequiredElement('modalOverlay', 'TableModule');
    this.modalClose = getRequiredElement('modalClose', 'TableModule');
    this.modalContent = getRequiredElement('modalContent', 'TableModule');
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

    this.filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        this.filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.currentFilter = chip.dataset.filter;
        this.app.haptic('selection');
        this.render();
      });
    });

    this.modalOverlay.addEventListener('click', () => this.closeModal());
    this.modalClose.addEventListener('click', () => this.closeModal());
  }

  render() {
    const lang = this.app.currentLang;
    const filtered = elementsData.filter(elem => {
      const name = lang === 'uz' ? elem.nameUz.toLowerCase() : elem.nameRu.toLowerCase();
      const matchSearch = elem.symbol.toLowerCase().includes(this.searchQuery) ||
                          elem.number.toString() === this.searchQuery ||
                          name.includes(this.searchQuery);
      const matchFilter = this.currentFilter === 'all' || elem.type === this.currentFilter;
      return matchSearch && matchFilter;
    });

    this.container.innerHTML = filtered.map(elem => `
      <div class="element-card ${elem.type}" data-num="${elem.number}">
        <span class="element-number">${elem.number}</span>
        <span class="element-mass">${this.formatMass(elem)}</span>
        <span class="element-symbol">${elem.symbol}</span>
        <span class="element-name">${lang === 'uz' ? elem.nameUz : elem.nameRu}</span>
      </div>
    `).join('');

    this.container.querySelectorAll('.element-card').forEach(card => {
      card.addEventListener('click', () => {
        const num = parseInt(card.dataset.num, 10);
        if (Number.isNaN(num)) {
          console.error(`Element card has an invalid atomic number: "${card.dataset.num}"`);
          return;
        }
        this.openModal(num);
      });
    });
  }

  formatMass(elem) {
    if (typeof elem.mass !== 'number' || !Number.isFinite(elem.mass)) {
      console.warn(`Element "${elem.symbol}" has no usable atomic mass:`, elem.mass);
      return '—';
    }
    return elem.mass.toFixed(1);
  }

  openModal(atomicNumber) {
    const elem = elementsData.find(e => e.number === atomicNumber);
    if (!elem) {
      console.error(`No element found with atomic number ${atomicNumber}`);
      return;
    }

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
          <h2 style="font-size: 20px; font-weight: 700;">${lang === 'uz' ? elem.nameUz : elem.nameRu}</h2>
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
        <p style="margin-top: 4px;">${lang === 'uz' ? elem.descUz : elem.descRu}</p>
      </div>
    `;

    this.modal.classList.remove('hidden');
  }

  closeModal() {
    this.modal.classList.add('hidden');
  }
}
