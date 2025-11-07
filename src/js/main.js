// main.js
import '../styles/styles.scss';

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 200);
    }
});

document.addEventListener('DOMContentLoaded', async () => {

    // Инициализация библиотек
    try {
        await import('./utils/_slider');
        await import('./utils/_tippy');
    } catch (err) {
        console.error('Ошибка при инициализации:', err);
    }

    // Подставляем текущий год
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Тема
    const themeToggle = document.getElementById('themeToggle');
    const moonIcon = document.getElementById('themeMoon');
    const sunIcon = document.getElementById('themeSun');

    const setTheme = isDark => {
        document.documentElement.classList.toggle('theme--dark', !!isDark);
        localStorage.setItem('sf_theme', isDark ? 'dark' : 'light');
        if (themeToggle) themeToggle.setAttribute('aria-pressed', String(!!isDark));
        if (moonIcon) moonIcon.classList.toggle('active', !isDark);
        if (sunIcon) sunIcon.classList.toggle('active', !!isDark);
    };

    const savedTheme = localStorage.getItem('sf_theme');
    setTheme(savedTheme === 'dark' || document.documentElement.classList.contains('theme--dark'));

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            setTheme(!document.documentElement.classList.contains('theme--dark'));
        });
    }

    // Бургер-меню
    const burger = document.querySelector('.nav__burger');
    const navList = document.querySelector('.nav__list');

    if (burger && navList) {
        burger.addEventListener('click', () => {
            const isOpen = navList.classList.toggle('open');
            burger.setAttribute('aria-expanded', String(!!isOpen));
            burger.classList.toggle('open', isOpen);

            // Закрыть подменю при закрытии меню
            if (!isOpen) {
                document.querySelectorAll('.nav__item--has-submenu.nav__item--open')
                    .forEach(item => {
                        item.classList.remove('nav__item--open');
                        const btn = item.querySelector('.nav__link--submenu-toggle');
                        if (btn) btn.setAttribute('aria-expanded', 'false');
                    });
            }
        });
    }

    // Подменю
    document.querySelectorAll('.nav__item--has-submenu > .nav__link--submenu-toggle')
        .forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                const parent = btn.parentElement;
                if (!parent) return;

                const isOpen = parent.classList.toggle('nav__item--open');
                btn.setAttribute('aria-expanded', String(!!isOpen));

                // Закрываем другие подменю на том же уровне
                Array.from(parent.parentElement.children)
                    .filter(li => li !== parent && li.classList.contains('nav__item--has-submenu'))
                    .forEach(sib => {
                        sib.classList.remove('nav__item--open');
                        const sibBtn = sib.querySelector('.nav__link--submenu-toggle');
                        if (sibBtn) sibBtn.setAttribute('aria-expanded', 'false');
                    });
            });
        });

    // Закрытие подменю при клике вне навигации
    document.addEventListener('click', e => {
        if (!e.target.closest('.header__nav')) {
            document.querySelectorAll('.nav__item--has-submenu.nav__item--open')
                .forEach(item => {
                    item.classList.remove('nav__item--open');
                    const btn = item.querySelector('.nav__link--submenu-toggle');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });
        }
    });
});
