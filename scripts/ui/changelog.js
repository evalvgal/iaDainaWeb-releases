import { escapeHtml } from '../core/html.js';
import { getReleaseVersionKey, pickChangelogAsset } from '../services/release-assets.js';

/**
 * Descàrrega del .txt amb els canvis d'una versió.
 *  - Si la release porta un .txt als seus fitxers, s'enllaça directament.
 *  - Si no, es genera un .txt al navegador a partir de la descripció de la release.
 *  - Si no hi ha ni l'un ni l'altre, no es mostra cap botó.
 */

const releasesByKey = new Map();

export function registerReleases(releases) {
  releases.forEach((release) => releasesByKey.set(getReleaseVersionKey(release), release));
}

function safeFileName(tag) {
  return String(tag || 'versio').replace(/[^\w.\-]+/g, '_');
}

export function buildChangelogButton(release, className = 'old-release-link') {
  const asset = pickChangelogAsset(release);
  if (asset) {
    return `<a class="${className}" href="${escapeHtml(asset.browser_download_url)}" download>📝 Canvis (.txt)</a>`;
  }
  if (release.body && release.body.trim()) {
    const key = encodeURIComponent(getReleaseVersionKey(release));
    return `<button type="button" class="${className}" data-changelog-key="${key}">📝 Canvis (.txt)</button>`;
  }
  return '';
}

function downloadGeneratedTxt(release) {
  const tag = release.tag_name || release.name || 'versio';
  const text = `iaDaina ${tag}\n\n${release.body}\n`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `iaDaina-${safeFileName(tag)}-canvis.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Un sol esdeveniment per a tots els botons de la pàgina. */
export function initChangelogDownloads() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-changelog-key]');
    if (!button) return;
    const release = releasesByKey.get(decodeURIComponent(button.dataset.changelogKey));
    if (release) downloadGeneratedTxt(release);
  });
}
