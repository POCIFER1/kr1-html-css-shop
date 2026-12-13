try {
  const savedTheme = localStorage.getItem('golden-drill.theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {
  // The stylesheet follows the system theme when storage is unavailable.
}
