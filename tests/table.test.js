import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TableModule } from '../js/modules/table.js';
import { elementsData } from '../js/data/elements.js';
import { mountAppMarkup, createAppStub } from './helpers/dom.js';

describe('TableModule', () => {
  let table;
  let app;

  beforeEach(() => {
    mountAppMarkup();
    app = createAppStub();
    table = new TableModule(app);
  });

  const cards = () => [...table.container.querySelectorAll('.element-card')];
  const search = (value) => {
    table.searchInput.value = value;
    table.searchInput.dispatchEvent(new window.Event('input'));
  };

  it('renders every element on construction', () => {
    expect(cards()).toHaveLength(elementsData.length);

    const hydrogen = cards()[0];
    expect(hydrogen.dataset.num).toBe('1');
    expect(hydrogen.textContent).toContain('H');
    expect(hydrogen.textContent).toContain('Vodorod');
  });

  it('renders names in the active language', () => {
    app.currentLang = 'ru';
    table.render();
    expect(cards()[0].textContent).toContain('Водород');
  });

  describe('search', () => {
    it('matches by symbol, case-insensitively', () => {
      search('FE');
      expect(cards().map(c => c.dataset.num)).toContain('26');
      expect(cards().every(c => c.textContent.toLowerCase().includes('fe'))).toBe(true);
    });

    it('matches an exact atomic number', () => {
      search('26');
      expect(cards()).toHaveLength(1);
      expect(cards()[0].dataset.num).toBe('26');
    });

    it('matches by localized name', () => {
      search('kaliy');
      expect(cards().map(c => c.dataset.num)).toContain('19');
    });

    it('renders nothing for an unknown query', () => {
      search('zzz');
      expect(cards()).toHaveLength(0);
    });
  });

  describe('type filter', () => {
    it('keeps only elements of the chosen type', () => {
      const gasChip = [...table.filterChips].find(c => c.dataset.filter === 'gas');
      gasChip.click();

      expect(table.currentFilter).toBe('gas');
      expect(gasChip.classList.contains('active')).toBe(true);
      expect([...table.filterChips].filter(c => c.classList.contains('active'))).toHaveLength(1);

      const expected = elementsData.filter(e => e.type === 'gas').length;
      expect(cards()).toHaveLength(expected);
      expect(expected).toBeGreaterThan(0);
    });

    it('combines with the search query', () => {
      [...table.filterChips].find(c => c.dataset.filter === 'metal').click();
      search('o');

      const expected = elementsData.filter(e =>
        e.type === 'metal' &&
        (e.symbol.toLowerCase().includes('o') || e.nameUz.toLowerCase().includes('o'))
      ).length;
      expect(cards()).toHaveLength(expected);
    });
  });

  describe('modal', () => {
    it('shows the details of the clicked element', () => {
      cards().find(c => c.dataset.num === '26').click();
      const iron = elementsData.find(e => e.number === 26);

      expect(table.modal.classList.contains('hidden')).toBe(false);
      expect(table.modalContent.textContent).toContain(iron.nameUz);
      expect(table.modalContent.textContent).toContain(iron.valency);
      expect(table.modalContent.textContent).toContain(iron.density);
      expect(table.modalContent.querySelector('code').textContent).toBe(iron.config);
    });

    it('uses the active language for name and description', () => {
      app.currentLang = 'ru';
      table.openModal(26);
      const iron = elementsData.find(e => e.number === 26);

      expect(table.modalContent.textContent).toContain(iron.nameRu);
      expect(table.modalContent.textContent).toContain(iron.descRu);
    });

    it('ignores an unknown atomic number', () => {
      table.openModal(999);
      expect(table.modal.classList.contains('hidden')).toBe(true);
      expect(table.modalContent.innerHTML).toBe('');
    });

    it.each(['modalOverlay', 'modalClose'])('closes when %s is clicked', (id) => {
      table.openModal(1);
      document.getElementById(id).click();
      expect(table.modal.classList.contains('hidden')).toBe(true);
    });
  });

  it('gives haptic feedback on filter and modal interactions', () => {
    const haptic = vi.spyOn(app, 'haptic');

    [...table.filterChips][1].click();
    table.openModal(1);

    expect(haptic).toHaveBeenCalledWith('selection');
    expect(haptic).toHaveBeenCalledWith('impact');
  });
});
