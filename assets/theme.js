try {
  const savedTheme = localStorage.getItem('eathealthy-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {
  // The system preference still works when browser storage is unavailable.
}
