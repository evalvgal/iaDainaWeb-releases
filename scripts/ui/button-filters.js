/**
 * Filtre d'activitats de la pestanya «Botons d'iaDaina».
 *
 * Desplegable amb caselles: es poden marcar una o diverses activitats i la taula
 * «Botons per activitat» només mostra les files de les activitats marcades.
 * Sense cap casella marcada es mostren totes. Les caselles es generen a partir de les files
 * de la taula (atributs data-etapa i data-activitat), de manera que si s'afegeix una fila
 * nova a partials/buttons.html el filtre s'actualitza sol. La taula de botons generals no es filtra.
 */

const ALL_LABEL = 'Totes les activitats';

/** Activitats úniques agrupades per etapa, en l'ordre de la taula. */
function collectActivities(rows) {
  const byStage = new Map();
  rows.forEach((row) => {
    const { etapa, activitat } = row.dataset;
    if (!etapa || !activitat) return;
    if (!byStage.has(etapa)) byStage.set(etapa, new Set());
    byStage.get(etapa).add(activitat);
  });
  return byStage;
}

function buildGroups(panel, byStage) {
  byStage.forEach((activities, stage) => {
    const group = document.createElement('fieldset');
    group.className = 'multi-select-group';

    const legend = document.createElement('legend');
    legend.textContent = stage;
    group.appendChild(legend);

    activities.forEach((activity) => {
      const label = document.createElement('label');
      label.className = 'multi-select-option';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = activity;

      const text = document.createElement('span');
      text.textContent = activity;

      label.append(checkbox, text);
      group.appendChild(label);
    });

    panel.appendChild(group);
  });
}

export function initButtonFilters() {
  const dropdown = document.getElementById('button-activity-filter');
  const summaryText = document.getElementById('button-activity-summary');
  const clearButton = document.getElementById('button-activity-clear');
  const table = document.getElementById('buttons-table');
  if (!dropdown || !summaryText || !clearButton || !table) return;

  const panel = dropdown.querySelector('.multi-select-panel');
  const rows = Array.from(table.querySelectorAll('tbody tr'));

  buildGroups(panel, collectActivities(rows));
  const checkboxes = Array.from(panel.querySelectorAll('input[type="checkbox"]'));

  function selectedActivities() {
    return checkboxes.filter((box) => box.checked).map((box) => box.value);
  }

  function updateSummary(selected) {
    if (selected.length === 0) summaryText.textContent = ALL_LABEL;
    else if (selected.length === 1) summaryText.textContent = selected[0];
    else summaryText.textContent = `${selected.length} activitats seleccionades`;
  }

  function applyFilter() {
    const selected = selectedActivities();
    const chosen = new Set(selected);

    rows.forEach((row) => {
      const matches = chosen.size === 0 || chosen.has(row.dataset.activitat);
      row.style.display = matches ? '' : 'none';
    });
    updateSummary(selected);
  }

  function closeDropdown(returnFocus = false) {
    if (!dropdown.open) return;
    dropdown.open = false;
    if (returnFocus) dropdown.querySelector('summary').focus();
  }

  panel.addEventListener('change', applyFilter);

  clearButton.addEventListener('click', () => {
    checkboxes.forEach((box) => { box.checked = false; });
    applyFilter();
  });

  // Es tanca en fer clic fora, en prémer Escape o en sortir-ne amb el teclat.
  document.addEventListener('click', (event) => {
    if (!dropdown.contains(event.target)) closeDropdown();
  });
  dropdown.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      closeDropdown(true);
    }
  });
  dropdown.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) closeDropdown();
  });

  applyFilter();
}
