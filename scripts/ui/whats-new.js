import { RELEASES_PAGE } from '../config.js';
import { escapeHtml } from '../core/html.js';
import { renderReleaseBody } from '../core/markdown-lite.js';
import { formatReleaseDate } from '../services/release-assets.js';
import { buildChangelogButton } from './changelog.js';
import { buildSourceCodeButton } from './source-code.js';

/** Pestanya «Què hi ha de nou?»: descripció de l'última versió publicada. */

function getHost() {
  return document.getElementById('whats-new');
}

export function renderWhatsNew(release) {
  const host = getHost();
  if (!host) return;

  const tag = escapeHtml(release.tag_name || release.name || 'Última versió');
  const date = formatReleaseDate(release);
  const dateHtml = date ? `<span class="whats-new-date">Publicada el ${escapeHtml(date)}</span>` : '';
  const hasBody = release.body && release.body.trim();

  const bodyHtml = hasBody
    ? `<div class="whats-new-body" tabindex="0" role="region" aria-label="Novetats de la versió ${tag}">${renderReleaseBody(release.body)}</div>`
    : '<p class="old-releases-empty">Aquesta versió no inclou cap descripció de novetats.</p>';

  host.innerHTML = `
    <div class="whats-new-head">
      <div class="whats-new-title">
        <h3>Novetats de la versió <span class="old-release-tag">${tag}</span></h3>
        ${dateHtml}
      </div>
      <div class="old-release-links">
        ${buildChangelogButton(release)}
        ${buildSourceCodeButton(release)}
      </div>
    </div>
    ${bodyHtml}
  `;
}

export function renderWhatsNewEmpty() {
  const host = getHost();
  if (host) host.innerHTML = '<p class="old-releases-empty">Encara no hi ha cap versió publicada.</p>';
}

export function renderWhatsNewUnavailable() {
  const host = getHost();
  if (host) {
    host.innerHTML = `<p class="old-releases-empty">No s'han pogut carregar les novetats. Les trobareu a <a href="${escapeHtml(RELEASES_PAGE)}" target="_blank" rel="noopener">GitHub Releases</a>.</p>`;
  }
}
