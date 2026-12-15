// Boutons « copier » : data-copy (texte) et data-copied (libellé de confirmation).
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  const label = button.textContent;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy!);
      button.textContent = button.dataset.copied!;
      setTimeout(() => { button.textContent = label; }, 1800);
    } catch { /* presse-papiers refusé : le texte reste sélectionnable */ }
  });
});
