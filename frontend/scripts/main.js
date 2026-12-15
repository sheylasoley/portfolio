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
    // -> Reihenfolge für das gestaffelte Einblenden der Menüpunkte
    header.querySelectorAll('.nav-item').forEach((item, index) => {
        item.style.setProperty('--i', index);
    });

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
    // -> Während die Karten ausgeteilt werden, sind Klicks gesperrt
    const isBusy = () => animating || section.classList.contains('is-revealing');
    let moved = false;
    let startX = 0;
    let dragX = 0;

    // -> Punkte erzeugen
    cards.forEach((card, index) => {
        const dot = document.createElement('button');
        dot.className = 'dot';
        dot.setAttribute('aria-label', 'Projekt ' + (index + 1));
        dot.addEventListener('click', () => {
            if (isBusy()) {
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
        if (total < 2 || isBusy()) {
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

    // -> Vorherige Karte von der Seite zurück auf den Stapel fliegen lassen
    const flyIn = (direction) => {
        if (total < 2 || isBusy()) {
            return;
        }
        animating = true;
        const index = (active - 1 + total) % total;
        const card = cards[index];
        card.style.transition = 'none';
        card.style.transform = 'translateX(' + direction * 600 + 'px) rotate(' + direction * 25 + 'deg)';
        card.style.opacity = '0';
        active = index;
        render();
        card.getBoundingClientRect();
        card.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
        card.style.transform = '';
        card.style.opacity = '';

        setTimeout(() => {
            card.style.transition = '';
            animating = false;
        }, 350);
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
        if (total < 2 || isBusy() || (event.pointerType === 'mouse' && event.button !== 0)) {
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
        prev.addEventListener('click', () => flyIn(-1));
    }
    if (next) {
        next.addEventListener('click', () => flyAway(-1));
    }

    render();
});

// -> Hero: Titel Buchstabe für Buchstabe aufbauen
const heroTitle = document.querySelector('[data-module="hero-front"] > .title');

if (heroTitle) {
    const text = heroTitle.textContent.trim();
    let index = 0;
    heroTitle.setAttribute('aria-label', text);
    heroTitle.textContent = '';

    text.split(/\s+/).forEach((word, wordIndex) => {
        if (wordIndex > 0) {
            heroTitle.append(' ');
        }
        const wordSpan = document.createElement('span');
        wordSpan.className = 'word';
        wordSpan.setAttribute('aria-hidden', 'true');
        Array.from(word).forEach((letter) => {
            const letterSpan = document.createElement('span');
            letterSpan.className = 'char';
            letterSpan.textContent = letter;
            letterSpan.style.setProperty('--i', index++);
            wordSpan.append(letterSpan);
        });
        heroTitle.append(wordSpan);
    });

    heroTitle.classList.add('is-split');
}

// -> Pfeil im Hero: zum nächsten Abschnitt scrollen, egal welches Modul folgt
document.querySelectorAll('[data-scroll-down]').forEach((arrow) => {
    const next = arrow.closest('[data-module]').nextElementSibling;
    if (!next) {
        arrow.remove();
        return;
    }
    if (next.id) {
        arrow.setAttribute('href', '#' + next.id);
    }
    arrow.addEventListener('click', (event) => {
        event.preventDefault();
        next.scrollIntoView();
    });
});

// -> Abschnitte einblenden, sobald sie ins Bild kommen
const revealSections = document.querySelectorAll(
    '[data-module]:not([data-module="hero-front"]), [data-page="project"] > section'
);

revealSections.forEach((section) => {
    // -> Titel in eine Maske packen, damit er von unten hereingleiten kann
    const title = section.querySelector(':scope > .title');
    if (title) {
        const mask = document.createElement('span');
        const inner = document.createElement('span');
        mask.className = 'mask';
        inner.className = 'mask-inner';
        inner.append(...title.childNodes);
        mask.append(inner);
        title.append(mask);
    }

    // -> Restliche Inhalte nacheinander einblenden (Bilder, Slider und Socials haben eigene Animationen)
    Array.from(section.children).forEach((child, index) => {
        child.style.setProperty('--i', index);
        if (!child.matches('.title, .image, .slider-wrap, .socials')) {
            child.classList.add('reveal-item');
        }
    });

    section.querySelectorAll('.socials a').forEach((link, index) => {
        link.style.setProperty('--i', index);
    });
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }
        const section = entry.target;
        section.classList.add('is-visible', 'is-revealing');
        setTimeout(() => section.classList.remove('is-revealing'), 1200);
        revealObserver.unobserve(section);
    });
}, { rootMargin: '0px 0px -25% 0px' });

revealSections.forEach((section) => revealObserver.observe(section));

// -> Eigener Cursor: kleiner Punkt, der der Maus weich folgt (nur mit Maus, nicht auf Touch-Geräten)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cursor = document.createElement('div');
    const dot = document.createElement('div');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    dot.className = 'cursor-dot';
    cursor.append(dot);
    document.body.append(cursor);
    document.documentElement.classList.add('has-cursor');

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let visible = false;

    // -> Sucht die erste sichtbare Hintergrundfarbe unter der Maus und prüft, ob sie dunkel ist
    const isDark = (element) => {
        while (element && element.nodeType === 1) {
            const color = getComputedStyle(element).backgroundColor.match(/[\d.]+/g);
            if (color && (color[3] === undefined || Number(color[3]) > 0.5)) {
                const [r, g, b] = color.map(Number);
                return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
            }
            element = element.parentElement;
        }
        return false;
    };

    window.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') {
            return;
        }
        mouseX = event.clientX;
        mouseY = event.clientY;
        if (!visible) {
            // -> Beim Hereinkommen direkt an die Maus springen
            cursorX = mouseX;
            cursorY = mouseY;
            visible = true;
            cursor.classList.add('is-visible');
        }
        // -> Über Links, Buttons und dem Kartenstapel wird der Punkt etwas größer
        cursor.classList.toggle('is-hover', Boolean(event.target.closest('a, button, [data-slider]')));
        // -> Über dunklen Flächen wird der Punkt weiß
        cursor.classList.toggle('is-on-dark', isDark(event.target));
    });

    document.documentElement.addEventListener('mouseleave', () => {
        visible = false;
        cursor.classList.remove('is-visible');
    });

    window.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
    window.addEventListener('pointerup', () => cursor.classList.remove('is-down'));

    // -> Punkt läuft der Maus minimal hinterher
    const follow = () => {
        const ease = reduceMotion.matches ? 1 : 0.35;
        cursorX += (mouseX - cursorX) * ease;
        cursorY += (mouseY - cursorY) * ease;
        cursor.style.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px)';
        requestAnimationFrame(follow);
    };
    follow();
}
