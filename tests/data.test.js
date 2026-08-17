import { describe, it, expect } from 'vitest';
import { elementsData } from '../js/data/elements.js';
import { allTests, easyTests, mediumTests, hardTests } from '../js/data/tests.js';
import { translations } from '../js/i18n.js';
import { reactionsData } from '../js/data/reactions.js';
import { formulasData } from '../js/data/formulas.js';
import { mountAppMarkup } from './helpers/dom.js';

describe('elements data', () => {
  it('covers all 118 elements with unique atomic numbers and symbols', () => {
    expect(elementsData).toHaveLength(118);
    expect(new Set(elementsData.map(e => e.number)).size).toBe(118);
    expect(new Set(elementsData.map(e => e.symbol)).size).toBe(118);
    expect(elementsData.map(e => e.number)).toEqual(Array.from({ length: 118 }, (_, i) => i + 1));
  });

  it('is sorted by atomic number', () => {
    const numbers = elementsData.map(e => e.number);
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
  });

  it('has complete localized fields on every element', () => {
    const required = [
      'symbol', 'nameUz', 'nameRu', 'group', 'period',
      'type', 'config', 'valency', 'density', 'melt', 'descUz', 'descRu'
    ];

    elementsData.forEach(elem => {
      required.forEach(field => {
        expect(elem[field], `${elem.symbol}.${field}`).toBeTruthy();
      });
      expect(typeof elem.mass, `${elem.symbol}.mass`).toBe('number');
      expect(elem.mass).toBeGreaterThan(0);
    });
  });

  it('only uses known category types', () => {
    const knownTypes = new Set(['metal', 'nonmetal', 'gas', 'metalloid']);
    elementsData.forEach(elem => {
      expect(knownTypes.has(elem.type), `${elem.symbol} has type ${elem.type}`).toBe(true);
    });
  });
});

describe('test bank', () => {
  it('holds 30 questions per difficulty', () => {
    expect(easyTests).toHaveLength(30);
    expect(mediumTests).toHaveLength(30);
    expect(hardTests).toHaveLength(30);
    expect(allTests).toHaveLength(90);
  });

  it('uses unique question ids', () => {
    expect(new Set(allTests.map(q => q.id)).size).toBe(allTests.length);
  });

  it('gives every question 4 localized options and a valid answer index', () => {
    allTests.forEach(q => {
      expect(q.optionsUz, `question ${q.id}`).toHaveLength(4);
      expect(q.optionsRu, `question ${q.id}`).toHaveLength(4);
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThan(4);
      expect(new Set(q.optionsUz).size, `question ${q.id} has duplicate options`).toBe(4);
    });
  });

  it('provides localized text and explanations', () => {
    allTests.forEach(q => {
      ['questionUz', 'questionRu', 'explanationUz', 'explanationRu'].forEach(field => {
        expect(q[field], `question ${q.id}.${field}`).toBeTruthy();
      });
    });
  });
});

describe('i18n', () => {
  it('defines the same keys for both languages', () => {
    expect(Object.keys(translations.ru).sort()).toEqual(Object.keys(translations.uz).sort());
  });

  it('has a non-empty string for every key', () => {
    Object.entries(translations).forEach(([lang, dict]) => {
      Object.entries(dict).forEach(([key, value]) => {
        expect(typeof value, `${lang}.${key}`).toBe('string');
        expect(value.trim(), `${lang}.${key}`).not.toBe('');
      });
    });
  });

  it('translates every key used in the markup', () => {
    mountAppMarkup();
    const keys = [
      ...document.querySelectorAll('[data-i18n]'),
      ...document.querySelectorAll('[data-i18n-placeholder]')
    ];
    keys.forEach(el => {
      const key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-placeholder');
      expect(translations.uz[key], `missing uz translation for ${key}`).toBeTruthy();
    });
  });
});

describe('reactions and formulas data', () => {
  it('describes every reaction in both languages', () => {
    expect(reactionsData.length).toBeGreaterThan(0);
    reactionsData.forEach((r, i) => {
      ['category', 'equation', 'nameUz', 'nameRu', 'descUz', 'descRu'].forEach(field => {
        expect(r[field], `reaction ${i}.${field}`).toBeTruthy();
      });
    });
  });

  it('describes every formula in both languages', () => {
    expect(formulasData.length).toBeGreaterThan(0);
    formulasData.forEach((f, i) => {
      ['titleUz', 'titleRu', 'formula', 'descUz', 'descRu'].forEach(field => {
        expect(f[field], `formula ${i}.${field}`).toBeTruthy();
      });
    });
  });
});
