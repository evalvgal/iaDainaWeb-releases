import { escapeHtml } from '../core/html.js';
import { pickSourceCodeAsset } from '../services/release-assets.js';
import { SOURCE_ZIP_ICON } from './icons.js';

/**
 * Botó per descarregar el codi font (.zip) d'una versió.
 * Es comparteix entre «Què hi ha de nou?» i «Versions antigues»
 * perquè es vegi i funcioni igual a tots dos llocs.
 *
 * Si la release no porta cap .zip, s'ofereix l'enllaç a la pàgina de GitHub.
 */
export function buildSourceCodeButton(release, className = 'old-release-link') {
  const source = pickSourceCodeAsset(release);

  if (source) {
    return `<a class="${className}" href="${escapeHtml(source.browser_download_url)}">${SOURCE_ZIP_ICON}<span>Codi font</span></a>`;
  }

  if (release.html_url) {
    return `<a class="${className}" href="${escapeHtml(release.html_url)}" target="_blank" rel="noopener">Veure release ↗</a>`;
  }
  return '';
}
