/** Filtre d'activitats de la pestanya «Dreceres de teclat» (columnes «Etapa» i «Activitat» de la taula). */

import { initMultiSelectFilter } from './multi-select-filter.js';

const cellText = (row, label) =>
  row.querySelector(`td[data-label="${label}"]`)?.textContent.trim() ?? '';

export function initShortcutFilters() {
  initMultiSelectFilter({
    prefix: 'shortcut-activity',
    tableId: 'apps-shortcut-table',
    allLabel: 'Totes les activitats',
    selectedLabel: 'activitats',
    valueOf: (row) => cellText(row, 'Activitat'),
    groupOf: (row) => cellText(row, 'Etapa'),
  });
}
