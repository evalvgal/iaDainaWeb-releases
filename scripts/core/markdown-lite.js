import { escapeHtml } from './html.js';

/**
 * Convertidor mínim de text de release a HTML segur.
 * Admet: títols (#), llistes (- o *), **negreta**, `codi`, [text](https://enllaç),
 * subcomentaris (línies indentades sota un element de llista, com el cos d'un commit)
 * i els rètols en text pla del tipus
 *     ======
 *     Títol
 *     ======
 * Tot el text s'escapa abans de convertir-lo (no s'executa mai HTML de la release).
 */

const SEPARATOR = /^\s*[=\-_*]{4,}\s*$/;

function inline(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

export function renderReleaseBody(raw) {
  const lines = String(raw || '').replace(/\r\n?/g, '\n').split('\n');
  const html = [];
  let inList = false;

  const closeList = () => {
    if (inList) { html.push('</ul>'); inList = false; }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Rètol en text pla: separador / títol / separador
    if (SEPARATOR.test(line) && lines[i + 1] && lines[i + 1].trim() && !SEPARATOR.test(lines[i + 1])
        && lines[i + 2] && SEPARATOR.test(lines[i + 2])) {
      closeList();
      html.push(`<h4>${inline(lines[i + 1].trim())}</h4>`);
      i += 2;
      continue;
    }
    if (SEPARATOR.test(line)) { closeList(); continue; }
    if (!trimmed) { closeList(); continue; }

    // Subcomentari: línia indentada sota un element de llista (cos del commit).
    // Se li treu l'eventual "- " inicial i s'afegeix dins del mateix <li>.
    if (inList && /^\s{2,}\S/.test(line)) {
      const detail = trimmed.replace(/^[-*•]\s+/, '');
      html[html.length - 1] = html[html.length - 1]
        .replace(/<\/li>$/, `<span class="commit-detail">${inline(detail)}</span></li>`);
      continue;
    }

    const heading = trimmed.match(/^#{1,6}\s+(.*)$/);
    if (heading) {
      closeList();
      html.push(`<h4>${inline(heading[1])}</h4>`);
      continue;
    }

    const item = trimmed.match(/^[-*•]\s+(.*)$/);
    if (item) {
      if (!inList) { html.push('<ul>'); inList = true; }
      html.push(`<li>${inline(item[1])}</li>`);
      continue;
    }

    closeList();
    html.push(`<p>${inline(trimmed)}</p>`);
  }

  closeList();
  return html.join('');
}
