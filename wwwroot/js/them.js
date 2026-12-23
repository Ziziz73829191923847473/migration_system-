// Функция переключения темы
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeButtonText();

    // перерисовать график под новую тему
    if (typeof updateBoard === 'function') updateBoard();
}

// Обновление иконки на кнопке
function updateThemeButtonText() {
    const themeIcon = document.getElementById('theme-icon');
    if (!themeIcon) return;

    const isDark = document.body.classList.contains('dark-theme');
    // В тёмной теме показываем солнце, в светлой — луну
    themeIcon.src = isDark ? 'svg/sun.svg' : 'svg/moon.svg';
    themeIcon.alt = isDark ? 'Светлая тема' : 'Тёмная тема';
}

// Применение темы до загрузки DOM
(function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
})();

// После загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
    updateThemeButtonText();
});