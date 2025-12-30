document.addEventListener('DOMContentLoaded', function () {
    const btn = document.querySelector('.hamburger');
    const header = document.querySelector('header');
    const nav = document.getElementById('main-nav');

    if (!btn || !header || !nav) return;

    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        header.classList.toggle('nav-open');
    });

    // Fecha o menu ao clicar em qualquer link do nav (útil em mobile)
    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            if (header.classList.contains('nav-open')) {
                header.classList.remove('nav-open');
                btn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Fecha o menu ao clicar fora do header
    document.addEventListener('click', function (e) {
        if (!header.contains(e.target) && header.classList.contains('nav-open')) {
            header.classList.remove('nav-open');
            btn.setAttribute('aria-expanded', 'false');
        }
    });

    // Fecha com ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && header.classList.contains('nav-open')) {
            header.classList.remove('nav-open');
            btn.setAttribute('aria-expanded', 'false');
        }
    });
});
