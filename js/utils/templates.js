export function infoCardHtml({ cls, title, code, desc, codeFirst = false }) {
  const titleHtml = `<div style="font-weight: 600; font-size: 13px; margin: ${codeFirst ? '2px 0' : '0 0 2px'};">${title}</div>`;
  const codeHtml = `<div class="${cls}-eq">${code}</div>`;

  return `
      <div class="${cls}-card">
        ${codeFirst ? codeHtml + titleHtml : titleHtml + codeHtml}
        <div class="${cls}-desc">${desc}</div>
      </div>
    `;
}
