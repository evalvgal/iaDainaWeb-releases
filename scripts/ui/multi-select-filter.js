/**
 * Filtre genèric de selecció múltiple (desplegable amb caselles) per a les taules de dades.
 *
 * Marcar una o diverses opcions fa que la taula només mostri les files d'aquests valors;
 * sense cap casella marcada es mostren totes. Les caselles es generen a partir de les files
 * de la taula (agrupades per etapa, en l'ordre de la taula), de manera que si s'afegeix una
 * fila nova el filtre s'actualitza sol.
 *
 * Marcatge HTML necessari (vegeu partials/buttons.html o partials/keyboard-shortcuts.html):
 *   <details id="{prefix}-filter"> amb un <summary> i un <div class="multi-select-panel">,
 *   un <span id="{prefix}-summary"> amb el text del resum i, al costat del desplegable,
 *   un <button id="{prefix}-clear" hidden> («Neteja (N)», només visible si hi ha res marcat).
 *
 * Opcions:
 *   prefix        prefix dels id del desplegable (p. ex. 'button-activity')
 *   tableId       id de la taula que es filtra
 *   allLabel      text del resum quan no hi ha res marcat (p. ex. 'Totes les activitats')
 *   selectedLabel nom en plural per al resum «N … seleccionades» (p. ex. 'activitats')
 *   valueOf(row)  valor de la fila que es filtra (p. ex. el nom de l'activitat)
 *   groupOf(row)  grup al qual pertany la fila (p. ex. l'etapa)
 */

function collectOptions(rows, valueOf, groupOf) {
  const byGroup = new Map();
  rows.forEach((row) => {
    const group = groupOf(row);
    const value = valueOf(row);
    if (!group || !value) return;
    if (!byGroup.has(group)) byGroup.set(group, new Set());
    byGroup.get(group).add(value);
  });
  return byGroup;
}

function buildGroups(panel, byGroup) {
  byGroup.forEach((values, groupName) => {
    const group = document.createElement('fieldset');
    group.className = 'multi-select-group';

    const legend = document.createElement('legend');
    legend.textContent = groupName;
    group.appendChild(legend);

    values.forEach((value) => {
      const label = document.createElement('label');
      label.className = 'multi-select-option';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = value;

      const text = document.createElement('span');
      text.textContent = value;

      label.append(checkbox, text);
      group.appendChild(label);
    });

    panel.appendChild(group);
  });
}

export function initMultiSelectFilter({ prefix, tableId, allLabel, selectedLabel, valueOf, groupOf }) {
  const dropdown = document.getElementById(`${prefix}-filter`);
  const summaryText = document.getElementById(`${prefix}-summary`);
  const clearButton = document.getElementById(`${prefix}-clear`);
  const table = document.getElementById(tableId);
  if (!dropdown || !summaryText || !clearButton || !table) return;

  const panel = dropdown.querySelector('.multi-select-panel');
  const rows = Array.from(table.querySelectorAll('tbody tr'));

  buildGroups(panel, collectOptions(rows, valueOf, groupOf));
  const checkboxes = Array.from(panel.querySelectorAll('input[type="checkbox"]'));

  function updateSummary(selected) {
    if (selected.length === 0) summaryText.textContent = allLabel;
    else if (selected.length === 1) summaryText.textContent = selected[0];
    else summaryText.textContent = `${selected.length} ${selectedLabel} seleccionades`;
  }

  function applyFilter() {
    const selected = checkboxes.filter((box) => box.checked).map((box) => box.value);
    const chosen = new Set(selected);

    rows.forEach((row) => {
      const matches = chosen.size === 0 || chosen.has(valueOf(row));
      row.style.display = matches ? '' : 'none';
    });
    updateSummary(selected);

    clearButton.hidden = selected.length === 0;
    clearButton.textContent = `Neteja (${selected.length})`;
  }

  function closeDropdown(returnFocus = false) {
    if (!dropdown.open) return;
    dropdown.open = false;
    if (returnFocus) dropdown.querySelector('summary').focus();
  }

  panel.addEventListener('change', applyFilter);

  // El botó s'amaga en netejar, així que el focus passa al desplegable per no perdre'l.
  clearButton.addEventListener('click', () => {
    checkboxes.forEach((box) => { box.checked = false; });
    applyFilter();
    dropdown.querySelector('summary').focus();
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
