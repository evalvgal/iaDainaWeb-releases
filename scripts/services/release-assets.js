/**
 * Funcions pures per interpretar les dades d'una release de GitHub:
 * fitxers descarregables, dates i identificadors de versió.
 */

/**
 * Troba el .zip amb el codi font de la versió dins dels fitxers de la release.
 * Retorna `undefined` si la release no en porta cap.
 */
export function pickSourceCodeAsset(release) {
  const list = Array.isArray(release.assets) ? release.assets : [];
  return list.find((asset) => String(asset.name || '').toLowerCase().endsWith('.zip'));
}

/** Troba el .txt amb els canvis de la versió (si la release en porta). */
export function pickChangelogAsset(release) {
  const list = Array.isArray(release.assets) ? release.assets : [];
  const txts = list.filter((a) => String(a.name || '').toLowerCase().endsWith('.txt'));
  return txts.find((a) => /contingut|canvis|changelog|novetats/i.test(a.name)) || txts[0];
}

export function formatReleaseDate(release) {
  const rawDate = release.published_at || release.created_at;
  return rawDate
    ? new Date(rawDate).toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
    : '';
}

export function getReleaseTimestamp(release) {
  const rawDate = release.published_at || release.created_at;
  const timestamp = rawDate ? Date.parse(rawDate) : 0;
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

/** Identificador estable d'una versió (s'usa al filtre de versions antigues). */
export function getReleaseVersionKey(release) {
  return String(release.tag_name || release.name || release.id || '');
}
