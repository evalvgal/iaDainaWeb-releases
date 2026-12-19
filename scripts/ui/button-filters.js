/** Filtre d'activitats de la pestanya «Botons d'iaDaina» (files amb data-etapa i data-activitat). */

import { initMultiSelectFilter } from './multi-select-filter.js';

export function initButtonFilters() {
  initMultiSelectFilter({
    prefix: 'button-activity',
    tableId: 'buttons-table',
    allLabel: 'Totes les activitats',
    selectedLabel: 'activitats',
    valueOf: (row) => row.dataset.activitat,
    groupOf: (row) => row.dataset.etapa,
  });
}
