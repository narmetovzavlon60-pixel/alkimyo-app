import { elementsData } from '../data/elements.js';
import { byId, onSubmit, show } from '../utils/dom.js';

export class CalculatorModule {
  constructor(app) {
    this.app = app;
    this.formulaInput = byId('formulaInput');
    this.calcFormulaBtn = byId('calcFormulaBtn');
    this.formulaResult = byId('formulaResult');
    this.resFormula = byId('resFormula');
    this.resMass = byId('resMass');
    this.compositionBreakdown = byId('compositionBreakdown');

    this.gasMolesInput = byId('gasMolesInput');
    this.calcGasBtn = byId('calcGasBtn');
    this.gasResult = byId('gasResult');
    this.resVolume = byId('resVolume');

    this.atomicMassMap = {};
    elementsData.forEach(e => {
      this.atomicMassMap[e.symbol] = e.mass;
    });

    this.initEvents();
  }

  initEvents() {
    onSubmit(this.calcFormulaBtn, this.formulaInput, () => this.calculateFormula());
    onSubmit(this.calcGasBtn, this.gasMolesInput, () => this.calculateGas());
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
      if (matchedLength !== str.length) throw new Error("Invalid characters in subformula");
      return counts;
    };

    let f = formula.trim().replace(/\s+/g, '');
    if (!f) throw new Error("Empty formula");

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
      if (closeIdx === -1) throw new Error("Mismatched parentheses");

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

    return parseSimple(resolved);
  }

  calculateFormula() {
    const rawFormula = this.formulaInput.value.trim();
    if (!rawFormula) return;

    this.app.haptic('impact');

    try {
      const counts = this.parseFormula(rawFormula);
      let totalMolarMass = 0;
      const breakdown = [];

      for (const [elem, count] of Object.entries(counts)) {
        if (!this.atomicMassMap[elem]) {
          throw new Error(`Unknown element: ${elem}`);
        }
        const mass = this.atomicMassMap[elem] * count;
        totalMolarMass += mass;
      }

      if (totalMolarMass <= 0) throw new Error("Zero mass");

      for (const [elem, count] of Object.entries(counts)) {
        const elemMass = this.atomicMassMap[elem] * count;
        const percent = ((elemMass / totalMolarMass) * 100).toFixed(2);
        breakdown.push({
          elem,
          count,
          mass: elemMass.toFixed(3),
          percent
        });
      }

      this.resFormula.textContent = rawFormula;
      this.resMass.textContent = `${totalMolarMass.toFixed(3)} g/mol`;

      this.compositionBreakdown.innerHTML = breakdown.map(item => `
        <div class="comp-item">
          <span>${item.elem} (×${item.count}): ${item.mass} g/mol</span>
          <strong>${item.percent}%</strong>
        </div>
      `).join('');

      show(this.formulaResult);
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
    show(this.gasResult);
  }
}
