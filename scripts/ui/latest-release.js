import { RELEASES_PAGE } from '../config.js';
import { escapeHtml } from '../core/html.js';
import { formatReleaseDate } from '../services/release-assets.js';

/** Última versió: omple l'etiqueta de la capçalera (número de versió i data). */

function getLabel() {
  return document.getElementById('version-label');
}

export function renderLatestRelease(release) {
  const tag = escapeHtml(release.tag_name || release.name || '');
  const date = formatReleaseDate(release);
  const dateHtml = date ? `<span class="version-date">Publicada el ${escapeHtml(date)}</span>` : '';

  getLabel().innerHTML =
    `<span class="version-text"><span class="version-main">Última versió disponible: ${tag}</span>${dateHtml}</span>`;
}

/** Encara no hi ha cap release publicada. */
export function renderNoReleases() {
  getLabel().textContent = 'Encara no hi ha cap versió publicada';
}

/** No s'ha pogut consultar GitHub: s'ofereix l'enllaç directe a les releases. */
export function renderReleasesUnavailable() {
  getLabel().innerHTML =
    `Consulta les versions disponibles a <a href="${RELEASES_PAGE}" target="_blank" rel="noopener">GitHub Releases</a>`;
}
