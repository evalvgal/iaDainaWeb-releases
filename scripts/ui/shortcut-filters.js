/** Filtre d'aplicacions de la pestanya «Dreceres de teclat» (columnes «Etapa» i «Aplicació» de la taula). */

import { initMultiSelectFilter } from './multi-select-filter.js';

const cellText = (row, label) =>
  row.querySelector(`td[data-label="${label}"]`)?.textContent.trim() ?? '';

export function initShortcutFilters() {
  initMultiSelectFilter({
    prefix: 'shortcut-app',
    tableId: 'apps-shortcut-table',
    allLabel: 'Totes les aplicacions',
    selectedLabel: 'aplicacions',
    valueOf: (row) => cellText(row, 'Aplicació'),
    groupOf: (row) => cellText(row, 'Etapa'),
  });
}
