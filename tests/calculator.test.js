import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CalculatorModule } from '../js/modules/calculator.js';
import { elementsData } from '../js/data/elements.js';
import { mountAppMarkup, createAppStub } from './helpers/dom.js';

const massOf = (symbol) => elementsData.find(e => e.symbol === symbol).mass;

describe('CalculatorModule', () => {
  let calc;
  let app;

  beforeEach(() => {
    mountAppMarkup();
    app = createAppStub();
    calc = new CalculatorModule(app);
  });

  describe('parseFormula', () => {
    it('counts atoms of a simple formula', () => {
      expect(calc.parseFormula('H2SO4')).toEqual({ H: 2, S: 1, O: 4 });
    });

    it('trims and strips whitespace', () => {
      expect(calc.parseFormula('  Na Cl ')).toEqual({ Na: 1, Cl: 1 });
    });

    it('sums repeated elements written apart', () => {
      expect(calc.parseFormula('CH3COOH')).toEqual({ C: 2, H: 4, O: 2 });
    });

    it('expands parentheses with a multiplier', () => {
      expect(calc.parseFormula('Fe2(SO4)3')).toEqual({ Fe: 2, S: 3, O: 12 });
    });

    it('treats a group without a multiplier as ×1', () => {
      expect(calc.parseFormula('Ca(OH)')).toEqual({ Ca: 1, O: 1, H: 1 });
    });

    it('expands nested groups', () => {
      expect(calc.parseFormula('Al2(SO4)3')).toEqual({ Al: 2, S: 3, O: 12 });
      expect(calc.parseFormula('K4[Fe(CN)6]')).toEqual({ K: 4, Fe: 1, C: 6, N: 6 });
    });

    it('accepts square and curly brackets as groups', () => {
      expect(calc.parseFormula('{NH4}2SO4')).toEqual(calc.parseFormula('(NH4)2SO4'));
    });

    it.each(['*', '·', '.'])('parses crystal hydrates joined by "%s"', (sep) => {
      expect(calc.parseFormula(`CuSO4${sep}5H2O`)).toEqual({ Cu: 1, S: 1, O: 9, H: 10 });
    });

    it('defaults a hydrate part without a formula to water', () => {
      expect(calc.parseFormula('CuSO4*5')).toEqual({ Cu: 1, S: 1, O: 9, H: 10 });
    });

    it('rejects an empty formula', () => {
      expect(() => calc.parseFormula('   ')).toThrow(/Empty formula/);
    });

    it('rejects unparseable characters', () => {
      expect(() => calc.parseFormula('H2$O')).toThrow(/Invalid characters/);
    });

    it('rejects mismatched parentheses', () => {
      expect(() => calc.parseFormula('Ca(OH2')).toThrow(/Mismatched parentheses/);
    });
  });

  describe('calculateFormula', () => {
    const run = (formula) => {
      calc.formulaInput.value = formula;
      calc.calculateFormula();
    };

    it('renders molar mass and the mass composition', () => {
      run('H2O');
      const expected = 2 * massOf('H') + massOf('O');

      expect(calc.resFormula.textContent).toBe('H2O');
      expect(calc.resMass.textContent).toBe(`${expected.toFixed(3)} g/mol`);
      expect(calc.formulaResult.classList.contains('hidden')).toBe(false);

      const rows = calc.compositionBreakdown.querySelectorAll('.comp-item');
      expect(rows).toHaveLength(2);
      expect(rows[0].textContent).toContain('H (×2)');

      const percents = [...rows].map(r => parseFloat(r.querySelector('strong').textContent));
      expect(percents.reduce((a, b) => a + b, 0)).toBeCloseTo(100, 1);
    });

    it('is triggered by the button and by Enter in the input', () => {
      const spy = vi.spyOn(calc, 'calculateFormula');

      calc.formulaInput.value = 'NaCl';
      calc.calcFormulaBtn.click();
      calc.formulaInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter' }));
      calc.formulaInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'a' }));

      expect(spy).toHaveBeenCalledTimes(2);
    });

    it('does nothing for empty input', () => {
      run('   ');
      expect(calc.formulaResult.classList.contains('hidden')).toBe(true);
    });

    it('alerts on an unknown element instead of rendering', () => {
      const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
      run('Xx2O');

      expect(alertSpy).toHaveBeenCalledWith('invalidFormula');
      expect(calc.formulaResult.classList.contains('hidden')).toBe(true);
    });

    it('alerts on an invalid formula', () => {
      const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
      run('H2(O');

      expect(alertSpy).toHaveBeenCalledWith('invalidFormula');
    });
  });

  describe('calculateGas', () => {
    const run = (value) => {
      calc.gasMolesInput.value = value;
      calc.calculateGas();
    };

    it('converts moles to volume at standard conditions', () => {
      run('2');
      expect(calc.resVolume.textContent).toBe('44.800 Litr (dm³)');
      expect(calc.gasResult.classList.contains('hidden')).toBe(false);
    });

    it.each(['', '0', '-1', 'abc'])('ignores invalid amount "%s"', (value) => {
      run(value);
      expect(calc.gasResult.classList.contains('hidden')).toBe(true);
    });

    it('is triggered by the button and by Enter in the input', () => {
      const spy = vi.spyOn(calc, 'calculateGas');

      calc.gasMolesInput.value = '1';
      calc.calcGasBtn.click();
      calc.gasMolesInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter' }));
      calc.gasMolesInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape' }));

      expect(spy).toHaveBeenCalledTimes(2);
    });
  });

  it('maps every element symbol to its atomic mass', () => {
    expect(Object.keys(calc.atomicMassMap)).toHaveLength(elementsData.length);
    expect(calc.atomicMassMap.Fe).toBe(massOf('Fe'));
  });
});
