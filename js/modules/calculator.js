import { elementsData } from '../data/elements.js';

export class CalculatorModule {
  constructor(app) {
    this.app = app;
    this.formulaInput = document.getElementById('formulaInput');
    this.calcFormulaBtn = document.getElementById('calcFormulaBtn');
    this.formulaResult = document.getElementById('formulaResult');
    this.resFormula = document.getElementById('resFormula');
    this.resMass = document.getElementById('resMass');
    this.compositionBreakdown = document.getElementById('compositionBreakdown');

    this.gasMolesInput = document.getElementById('gasMolesInput');
    this.calcGasBtn = document.getElementById('calcGasBtn');
    this.gasResult = document.getElementById('gasResult');
    this.resVolume = document.getElementById('resVolume');

    this.atomicMassMap = {};
    elementsData.forEach(e => {
      this.atomicMassMap[e.symbol] = e.mass;
    });

    this.initEvents();
  }

  initEvents() {
    this.calcFormulaBtn.addEventListener('click', () => this.calculateFormula());
    this.formulaInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.calculateFormula();
    });

    this.calcGasBtn.addEventListener('click', () => this.calculateGas());
    this.gasMolesInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.calculateGas();
    });
  }

  parseFormula(formula) {
    const parseGroup = (str) => {
      const counts = {};
      const regex = /([A-Z][a-z]*)(\d*)/g;
      let match;
      while ((match = regex.exec(str)) !== null) {
        const elem = match[1];
        const count = parseInt(match[2] || "1", 10);
        counts[elem] = (counts[elem] || 0) + count;
      }
      return counts;
    };

    let f = formula.trim().replace(/\s+/g, '');
    const bracketRegex = /\(([A-Za-z0-9]+)\)(\d*)/g;
    
    let resolved = f;

    while (bracketRegex.test(resolved)) {
      resolved = resolved.replace(bracketRegex, (match, inner, mult) => {
        const multiplier = parseInt(mult || "1", 10);
        const innerCounts = parseGroup(inner);
        let expanded = '';
        for (const [el, num] of Object.entries(innerCounts)) {
          expanded += `${el}${num * multiplier}`;
        }
        return expanded;
      });
    }

    return parseGroup(resolved);
  }

  calculateFormula() {
    const formula = this.formulaInput.value.trim();
    if (!formula) return;

    this.app.haptic('impact');

    try {
      const counts = this.parseFormula(formula);
      let totalMolarMass = 0;
      let valid = true;
      const breakdown = [];

      for (const [elem, count] of Object.entries(counts)) {
        if (!this.atomicMassMap[elem]) {
          valid = false;
          break;
        }
        const mass = this.atomicMassMap[elem] * count;
        totalMolarMass += mass;
      }

      if (!valid || totalMolarMass === 0) {
        alert(this.app.t('invalidFormula'));
        return;
      }

      for (const [elem, count] of Object.entries(counts)) {
        const elemMass = this.atomicMassMap[elem] * count;
        const percent = ((elemMass / totalMolarMass) * 100).toFixed(2);
        breakdown.push({ elem, count, mass: elemMass.toFixed(2), percent });
      }

      this.resFormula.textContent = formula;
      this.resMass.textContent = `${totalMolarMass.toFixed(3)} g/mol`;

      this.compositionBreakdown.innerHTML = breakdown.map(item => `
        <div class="comp-item">
          <span>${item.elem} (x${item.count}): ${item.mass} g/mol</span>
          <strong>${item.percent}%</strong>
        </div>
      `).join('');

      this.formulaResult.classList.remove('hidden');
    } catch (e) {
      alert(this.app.t('invalidFormula'));
    }
  }

  calculateGas() {
    const moles = parseFloat(this.gasMolesInput.value);
    if (isNaN(moles) || moles <= 0) return;

    this.app.haptic('impact');
    const volume = (moles * 22.4).toFixed(3);
    this.resVolume.textContent = `${volume} Litr (dm³)`;
    this.gasResult.classList.remove('hidden');
  }
}
