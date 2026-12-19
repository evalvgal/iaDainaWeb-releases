/** Cercadors de les taules de la pestanya «Dreceres de teclat» i de la pestanya «Botons d'iaDaina». */

function bindTableSearch(inputId, tableId) {
  const input = document.getElementById(inputId);
  if (!input) return;

  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();
    document.querySelectorAll(`#${tableId} tbody tr`).forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

export function initShortcutSearch() {
  bindTableSearch('shortcut-search', 'apps-shortcut-table');
  bindTableSearch('button-search', 'buttons-table');
}
