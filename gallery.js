function initNavigation() {
    const header = document.querySelector('.site-header');
    const menuToggle = header.querySelector('.menu-toggle');
    const nav = document.getElementById('site-navigation');
    const dropdownToggle = header.querySelector('.dropdown-toggle');
    const dropdown = header.querySelector('.dropdown');
    const links = document.getElementById('partnership-links');
    const mobile = window.matchMedia('(max-width: 67rem)');

    function setPartnerships(open) {
        dropdownToggle.setAttribute('aria-expanded', String(open));
        links.hidden = !open;
    }

    function setMenu(open) {
        menuToggle.setAttribute('aria-expanded', String(open));
        nav.classList.toggle('nav-open', open);
        if (!open) setPartnerships(false);
    }

    menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('nav-open')));
    dropdownToggle.addEventListener('click', () => setPartnerships(links.hidden));

    document.addEventListener('click', (event) => {
        if (!header.contains(event.target)) {
            setMenu(false);
        } else if (!dropdown.contains(event.target)) {
            setPartnerships(false);
        }
    });

    document.addEventListener('focusin', (event) => {
        if (!header.contains(event.target)) setMenu(false);
        if (!dropdown.contains(event.target)) setPartnerships(false);
    });

    header.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (!links.hidden) {
            setPartnerships(false);
            dropdownToggle.focus();
        } else if (mobile.matches && nav.classList.contains('nav-open')) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    mobile.addEventListener('change', () => {
        const focusWasInNav = nav.contains(document.activeElement);
        const focusWasInPartnerships = links.contains(document.activeElement);
        setMenu(false);
        if (mobile.matches && focusWasInNav) {
            menuToggle.focus();
        } else if (focusWasInPartnerships) {
            dropdownToggle.focus();
        }
    });

    setMenu(false);
    header.classList.add('navigation-ready');
}

function initGallery() {
    const images = [...document.querySelectorAll('.media-card img, img.image')];
    if (!images.length || typeof HTMLDialogElement === 'undefined') return;

    const modal = document.createElement('dialog');
    modal.className = 'lightbox-modal';
    modal.setAttribute('aria-label', 'Image gallery');
    modal.innerHTML = `
        <div class="lightbox-controls">
            <button type="button" class="lightbox-btn prev">Previous</button>
            <button type="button" class="lightbox-btn next">Next</button>
            <span class="lightbox-counter"></span>
            <button type="button" class="lightbox-btn close" autofocus>Close</button>
        </div>
        <figure class="lightbox-figure">
            <img class="lightbox-image" alt="">
            <figcaption class="lightbox-caption" aria-live="polite"></figcaption>
        </figure>
    `;
    document.body.append(modal);

    const image = modal.querySelector('.lightbox-image');
    const caption = modal.querySelector('.lightbox-caption');
    const counter = modal.querySelector('.lightbox-counter');
    const previous = modal.querySelector('.prev');
    const next = modal.querySelector('.next');
    const close = modal.querySelector('.close');
    const groups = new Map();

    let activeGroup;
    let activeIndex;
    let opener;
    let touchStart;

    function showImage(index) {
        activeIndex = (index + activeGroup.length) % activeGroup.length;
        const item = activeGroup[activeIndex];
        image.src = item.image.currentSrc || item.image.src;
        image.alt = item.image.alt;
        caption.textContent = item.caption;
        const singleImage = activeGroup.length === 1;
        previous.hidden = next.hidden = counter.hidden = singleImage;
        counter.textContent = `${activeIndex + 1} / ${activeGroup.length}`;
    }

    for (const thumbnail of images) {
        const card = thumbnail.closest('.media-card');
        const text = card?.querySelector('.caption')?.textContent.trim() || thumbnail.alt;
        const key = thumbnail.closest('.media-grid, .reading-sections') || thumbnail;
        if (!groups.has(key)) groups.set(key, []);
        const group = groups.get(key);
        const index = group.length;
        group.push({ image: thumbnail, caption: text });

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'gallery-trigger';
        trigger.setAttribute('aria-label', `View image: ${text}`);
        thumbnail.before(trigger);
        trigger.append(thumbnail);
        trigger.addEventListener('click', () => {
            opener = trigger;
            activeGroup = group;
            showImage(index);
            modal.showModal();
            document.body.classList.add('gallery-open');
        });
    }

    previous.addEventListener('click', () => showImage(activeIndex - 1));
    next.addEventListener('click', () => showImage(activeIndex + 1));
    close.addEventListener('click', () => modal.close());

    modal.addEventListener('close', () => {
        document.body.classList.remove('gallery-open');
        image.removeAttribute('src');
        touchStart = undefined;
        opener?.focus();
    });

    modal.addEventListener('click', (event) => {
        if (event.target !== modal) return;
        const rect = modal.getBoundingClientRect();
        const outside = event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom;
        if (outside) modal.close();
    });

    modal.addEventListener('keydown', (event) => {
        if (activeGroup.length < 2) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            showImage(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
        }
    });

    modal.addEventListener('touchstart', (event) => {
        touchStart = event.changedTouches[0];
    }, { passive: true });

    modal.addEventListener('touchend', (event) => {
        if (!touchStart || activeGroup.length < 2) return;
        const touchEnd = event.changedTouches[0];
        const dx = touchEnd.clientX - touchStart.clientX;
        const dy = touchEnd.clientY - touchStart.clientY;
        touchStart = undefined;
        if (Math.abs(dx) > Math.max(Math.abs(dy), 40)) {
            showImage(activeIndex + (dx < 0 ? 1 : -1));
        }
    }, { passive: true });

    modal.addEventListener('touchcancel', () => {
        touchStart = undefined;
    });
}

initNavigation();
initGallery();
