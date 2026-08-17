import { elementsData } from '../data/elements.js';
import { getRequiredElement } from '../utils/dom.js';

export class FormulaError extends Error {
  constructor(messageKey, detail) {
    super(detail ? `${messageKey} (${detail})` : messageKey);
    this.name = 'FormulaError';
    this.messageKey = messageKey;
    this.detail = detail;
  }
}

export class CalculatorModule {
  constructor(app) {
    this.app = app;
    this.formulaInput = getRequiredElement('formulaInput', 'CalculatorModule');
    this.calcFormulaBtn = getRequiredElement('calcFormulaBtn', 'CalculatorModule');
    this.formulaResult = getRequiredElement('formulaResult', 'CalculatorModule');
    this.formulaError = getRequiredElement('formulaError', 'CalculatorModule');
    this.resFormula = getRequiredElement('resFormula', 'CalculatorModule');
    this.resMass = getRequiredElement('resMass', 'CalculatorModule');
    this.compositionBreakdown = getRequiredElement('compositionBreakdown', 'CalculatorModule');

    this.gasMolesInput = getRequiredElement('gasMolesInput', 'CalculatorModule');
    this.calcGasBtn = getRequiredElement('calcGasBtn', 'CalculatorModule');
    this.gasResult = getRequiredElement('gasResult', 'CalculatorModule');
    this.gasError = getRequiredElement('gasError', 'CalculatorModule');
    this.resVolume = getRequiredElement('resVolume', 'CalculatorModule');

    this.atomicMassMap = {};
    elementsData.forEach(e => {
      if (typeof e.mass !== 'number' || !Number.isFinite(e.mass) || e.mass <= 0) {
        console.warn(`Element "${e.symbol}" has an unusable atomic mass, skipping it in the calculator:`, e.mass);
        return;
      }
      this.atomicMassMap[e.symbol] = e.mass;
    });

    this.initEvents();
  }

  initEvents() {
    this.calcFormulaBtn.addEventListener('click', () => this.calculateFormula());
    this.formulaInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.calculateFormula();
    });

    this.calcGasBtn.addEventListener('click', () => this.calculateGas());
    this.gasMolesInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.calculateGas();
    });
  }

  parseFormula(formula) {
    const parseSimple = (str) => {
      const counts = {};
      const reg = /([A-Z][a-z]*)(\d*)/g;
      let m;
      let matchedLength = 0;
      while ((m = reg.exec(str)) !== null) {
        matchedLength += m[0].length;
        const elem = m[1];
        const count = m[2] ? parseInt(m[2], 10) : 1;
        counts[elem] = (counts[elem] || 0) + count;
      }
      if (matchedLength !== str.length) {
        throw new FormulaError('errInvalidCharacters', str);
      }
      return counts;
    };

    let f = formula.trim().replace(/\s+/g, '');
    if (!f) throw new FormulaError('errEmptyFormula');

    // Handle crystal hydrates like CuSO4*5H2O or FeSO4.7H2O or CuSO4·5H2O
    const hydrateParts = f.split(/[*·•.]/);
    if (hydrateParts.length > 1) {
      const mainCounts = this.parseFormula(hydrateParts[0]);
      for (let i = 1; i < hydrateParts.length; i++) {
        const part = hydrateParts[i];
        const multMatch = part.match(/^(\d+)(.*)$/);
        const multiplier = multMatch ? parseInt(multMatch[1], 10) : 1;
        const subStr = multMatch ? multMatch[2] : part;
        const subCounts = this.parseFormula(subStr || "H2O");
        for (const [el, cnt] of Object.entries(subCounts)) {
          mainCounts[el] = (mainCounts[el] || 0) + cnt * multiplier;
        }
      }
      return mainCounts;
    }

    // Expand nested parentheses: (...), [...], {...}
    let resolved = f.replace(/\[/g, '(').replace(/\]/g, ')').replace(/\{/g, '(').replace(/\}/g, ')');

    while (resolved.includes('(')) {
      const openIdx = resolved.lastIndexOf('(');
      const closeIdx = resolved.indexOf(')', openIdx);
      if (closeIdx === -1) throw new FormulaError('errMismatchedParens', formula);

      const inner = resolved.substring(openIdx + 1, closeIdx);
      const after = resolved.substring(closeIdx + 1);
      const multMatch = after.match(/^(\d+)/);
      const multiplier = multMatch ? parseInt(multMatch[1], 10) : 1;
      const multLen = multMatch ? multMatch[1].length : 0;

      const innerCounts = parseSimple(inner);
      let expanded = '';
      for (const [el, num] of Object.entries(innerCounts)) {
        expanded += `${el}${num * multiplier}`;
      }

      resolved = resolved.substring(0, openIdx) + expanded + resolved.substring(closeIdx + 1 + multLen);
    }

    if (resolved.includes(')')) throw new FormulaError('errMismatchedParens', formula);

    return parseSimple(resolved);
  }

  computeMolarMass(counts) {
    let totalMolarMass = 0;
    for (const [elem, count] of Object.entries(counts)) {
      const atomicMass = this.atomicMassMap[elem];
      if (atomicMass === undefined) throw new FormulaError('errUnknownElement', elem);
      totalMolarMass += atomicMass * count;
    }
    if (totalMolarMass <= 0) throw new FormulaError('errZeroMass');
    return totalMolarMass;
  }

  calculateFormula() {
    const rawFormula = this.formulaInput.value.trim();
    this.app.haptic('impact');

    try {
      const counts = this.parseFormula(rawFormula);
      const totalMolarMass = this.computeMolarMass(counts);

      const breakdown = Object.entries(counts).map(([elem, count]) => {
        const elemMass = this.atomicMassMap[elem] * count;
        return {
          elem,
          count,
          mass: elemMass.toFixed(3),
          percent: ((elemMass / totalMolarMass) * 100).toFixed(2)
        };
      });

      this.resFormula.textContent = rawFormula;
      this.resMass.textContent = `${totalMolarMass.toFixed(3)} g/mol`;

      this.compositionBreakdown.innerHTML = breakdown.map(item => `
        <div class="comp-item">
          <span>${item.elem} (×${item.count}): ${item.mass} g/mol</span>
          <strong>${item.percent}%</strong>
        </div>
      `).join('');

      this.hideError(this.formulaError);
      this.formulaResult.classList.remove('hidden');
    } catch (error) {
      this.formulaResult.classList.add('hidden');

      if (error instanceof FormulaError) {
        const detail = error.detail ? `: ${error.detail}` : '';
        this.showError(this.formulaError, `${this.app.t(error.messageKey)}${detail}`);
        this.app.haptic('notification_error');
        return;
      }

      // Unexpected failure: report it to the user, then let it propagate so it is not lost.
      console.error(`Molar mass calculation failed for "${rawFormula}":`, error);
      this.showError(this.formulaError, this.app.t('errCalcFailed'));
      this.app.haptic('notification_error');
      throw error;
    }
  }

  calculateGas() {
    const raw = this.gasMolesInput.value.trim();
    this.app.haptic('impact');

    if (!raw) {
      this.gasResult.classList.add('hidden');
      this.showError(this.gasError, this.app.t('errEmptyMoles'));
      return;
    }

    const moles = Number(raw);
    if (!Number.isFinite(moles) || moles <= 0) {
      this.gasResult.classList.add('hidden');
      this.showError(this.gasError, this.app.t('errInvalidMoles'));
      this.app.haptic('notification_error');
      return;
    }

    const volume = (moles * 22.4).toFixed(3);
    this.resVolume.textContent = `${volume} Litr (dm³)`;
    this.hideError(this.gasError);
    this.gasResult.classList.remove('hidden');
  }

  showError(el, message) {
    el.textContent = message;
    el.classList.remove('hidden');
  }

  hideError(el) {
    el.textContent = '';
    el.classList.add('hidden');
  }
}
