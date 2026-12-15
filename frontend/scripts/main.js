// -> Exakte Höhe des klebenden Headers messen (für bündiges Einrasten der Abschnitte)
const stickyHeader = document.querySelector('[data-layout="header"]');

if (stickyHeader) {
    const setStickyOffset = () => {
        const top = parseFloat(getComputedStyle(stickyHeader).top) || 0;
        document.documentElement.style.setProperty(
            '--sticky-offset',
            (top + stickyHeader.offsetHeight) + 'px'
        );
    };

    setStickyOffset();
    window.addEventListener('load', setStickyOffset);
    new ResizeObserver(setStickyOffset).observe(stickyHeader);
}

// -> Menü (Hamburger) auf dem Handy
const header = document.querySelector('[data-layout="header"]');
const menuToggle = document.querySelector('[data-menu-toggle]');

if (header && menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isOpen = header.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    header.querySelectorAll('.nav a').forEach((link) => {
        link.addEventListener('click', () => {
            header.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// -> Slider als Kartenstapel (wegwischen, Punkte und Pfeile)
document.querySelectorAll('[data-slider]').forEach((slider) => {
    const section = slider.closest('[data-module]');
    const dotsContainer = section.querySelector('[data-slider-dots]');
    const prev = section.querySelector('[data-slider-prev]');
    const next = section.querySelector('[data-slider-next]');
    const cards = Array.from(slider.children);
    const total = cards.length;

    if (total === 0) {
        return;
    }

    let active = 0;
    let animating = false;
    let moved = false;
    let startX = 0;
    let dragX = 0;

    // -> Punkte erzeugen
    cards.forEach((card, index) => {
        const dot = document.createElement('button');
        dot.className = 'dot';
        dot.setAttribute('aria-label', 'Projekt ' + (index + 1));
        dot.addEventListener('click', () => {
            if (animating) {
                return;
            }
            active = index;
            render();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    // -> Position jeder Karte im Stapel setzen (0 = oben)
    const render = () => {
        cards.forEach((card, index) => {
            const position = (index - active + total) % total;
            card.dataset.pos = Math.min(position, 3);
        });
        dots.forEach((dot, index) => dot.classList.toggle('active', index === active));
    };

    // -> Oberste Karte wegfliegen lassen, danach kommt sie nach hinten
    const flyAway = (direction) => {
        if (total < 2 || animating) {
            return;
        }
        animating = true;
        const card = cards[active];
        card.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        card.style.transform = 'translateX(' + direction * 600 + 'px) rotate(' + direction * 25 + 'deg)';
        card.style.opacity = '0';

        setTimeout(() => {
            card.style.transition = 'none';
            card.style.transform = '';
            card.style.opacity = '';
            active = (active + 1) % total;
            render();
            card.getBoundingClientRect();
            card.style.transition = '';
            animating = false;
        }, 300);
    };

    // -> Wischen mit Maus oder Finger
    const onMove = (event) => {
        dragX = event.clientX - startX;
        if (Math.abs(dragX) > 5) {
            moved = true;
        }
        const card = cards[active];
        card.style.transition = 'none';
        card.style.transform = 'translateX(' + dragX + 'px) rotate(' + (-2 + dragX * 0.05) + 'deg)';
    };

    const onEnd = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onEnd);
        window.removeEventListener('pointercancel', onEnd);

        if (Math.abs(dragX) > 80) {
            flyAway(dragX > 0 ? 1 : -1);
        } else {
            const card = cards[active];
            card.style.transition = '';
            card.style.transform = '';
        }
    };

    slider.addEventListener('pointerdown', (event) => {
        if (total < 2 || animating || (event.pointerType === 'mouse' && event.button !== 0)) {
            return;
        }
        moved = false;
        dragX = 0;
        startX = event.clientX;
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onEnd);
        window.addEventListener('pointercancel', onEnd);
    });

    // -> Nach dem Wischen soll kein Klick auf den Projekt-Link ausgelöst werden
    slider.addEventListener('click', (event) => {
        if (moved) {
            event.preventDefault();
            moved = false;
        }
    }, true);

    slider.addEventListener('dragstart', (event) => event.preventDefault());

    // -> Pfeile
    if (prev) {
        prev.addEventListener('click', () => {
            if (animating) {
                return;
            }
            active = (active - 1 + total) % total;
            render();
        });
    }
    if (next) {
        next.addEventListener('click', () => flyAway(-1));
    }

    render();
});