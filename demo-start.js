
(() => {
  'use strict';
  for (const input of document.querySelectorAll('input[type="file"]')) input.disabled = true;
  const originalButton = document.getElementById('demoButton');
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'button button-primary';
  reset.textContent = 'Reiniciar demonstração';
  reset.addEventListener('click', () => originalButton.click());
  // A local preview for this tab only. Administration is intentionally absent.
  const preview = document.createElement('label');
  preview.id = 'demoPreview';
  preview.textContent = 'Prévia';
  preview.title = 'Visualizar o tema apenas nesta aba';
  const themes = document.createElement('select');
  themes.setAttribute('aria-label', 'Prévia de temas nesta aba');
  const addChoice = (id, name) => {
    const option = document.createElement('option');
    option.value = id;
    option.textContent = name;
    themes.append(option);
  };
  addChoice('default', 'Tema padrão');
  for (const [id, entry] of Object.entries(window.ClaimsEventTheme.catalog)) {
    if (id !== 'default') addChoice(id, entry.name);
  }
  addChoice('birthday-example', 'Aniversário (exemplo)');
  themes.value = 'default';
  themes.addEventListener('change', () => {
    const id = themes.value;
    const awareness = id === 'pink' || id === 'blue' ? id : null;
    const birthday = id === 'birthday-example';
    window.ClaimsEventTheme.render(birthday ? 'default' : id, {awareness, names: birthday ? ['Equipe Exemplo'] : []});
  });
  preview.append(themes);
  document.querySelector('.topbar-actions').append(preview, reset);
  document.querySelector('.sidebar-status-heading > span').textContent = 'Ambiente demonstrativo';
  for (const id of ['sidebarUpdatedAt', 'sidebarControlUpdatedAt']) document.getElementById(id).textContent = 'Dados fictícios';
  document.getElementById('sidebarLoadLabel').textContent = 'Demonstração';
  document.getElementById('sidebarUpdatedBy').textContent = 'Exemplos ilustrativos';
  originalButton.click();
})();
