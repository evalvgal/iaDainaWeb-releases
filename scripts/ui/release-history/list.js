import { OLD_RELEASES_PER_PAGE } from '../../config.js';
import { escapeHtml } from '../../core/html.js';
import { formatReleaseDate } from '../../services/release-assets.js';
import { buildChangelogButton } from '../changelog.js';
import { buildSourceCodeButton } from '../source-code.js';
import { getFilteredReleases, getState, setPage } from './state.js';

/** Llistat de versions antigues amb paginació. */

function buildReleaseItem(release) {
  const title = release.name || release.tag_name || 'Versió';
  const tag = release.tag_name ? `<span class="old-release-tag">${escapeHtml(release.tag_name)}</span>` : '';
  const date = formatReleaseDate(release);
  const dateBadge = date ? `<span class="old-release-date">Publicada el ${escapeHtml(date)}</span>` : '';

  return `
    <div class="old-release-item">
      <div class="old-release-info">
        <div class="old-release-title">${escapeHtml(title)} ${tag}</div>
        ${dateBadge}
      </div>
      <div class="old-release-links">
        ${buildSourceCodeButton(release)}
        ${buildChangelogButton(release)}
      </div>
    </div>
  `;
}

function buildPagination(currentPage, totalPages) {
  let html = `
    <button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>&laquo; Anterior</button>
  `;

  for (let page = 1; page <= totalPages; page++) {
    const isCurrent = page === currentPage;
    html += `
      <button type="button" class="page-btn ${isCurrent ? 'active' : ''}" data-page="${page}" ${isCurrent ? 'aria-current="page"' : ''}>${page}</button>
    `;
  }

  html += `
    <button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Següent &raquo;</button>
  `;
  return html;
}

export function renderList() {
  const listContainer = document.getElementById('old-releases-list');
  const paginationContainer = document.getElementById('old-releases-pagination');
  if (!listContainer || !paginationContainer) return;

  const { releases, page } = getState();

  if (releases.length === 0) {
    listContainer.innerHTML = '<p class="old-releases-empty">Encara no hi ha versions antigues publicades.</p>';
    paginationContainer.innerHTML = '';
    return;
  }

  const filtered = getFilteredReleases();
  if (filtered.length === 0) {
    listContainer.innerHTML = '<p class="old-releases-empty">No hi ha versions que coincideixin amb el filtre seleccionat.</p>';
    paginationContainer.innerHTML = '';
    return;
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / OLD_RELEASES_PER_PAGE));
  if (page > totalPages) setPage(totalPages);

  const currentPage = getState().page;
  const start = (currentPage - 1) * OLD_RELEASES_PER_PAGE;

  listContainer.innerHTML = filtered
    .slice(start, start + OLD_RELEASES_PER_PAGE)
    .map(buildReleaseItem)
    .join('');

  paginationContainer.innerHTML = totalPages > 1 ? buildPagination(currentPage, totalPages) : '';
}
