(() => {
    function barberoInitHeader() {
        const header = document.querySelector('.barbero-header');
        const trigger = document.querySelector('.barbero-mobile-nav-trigger');
        const dialog = document.querySelector('.barbero-mobile-nav');
        const mobile = window.matchMedia('(max-width: 991.98px)');

        function barberoIsMobileMenuOpen() {
            return Boolean(dialog?.open);
        }

        function barberoSyncMobileHeaderHeight() {
            if (!header) return;
            const height = Math.round(header.getBoundingClientRect().height);
            if (height > 0) {
                header.style.setProperty('--barbero-mobile-header-height', `${height}px`);
            }
        }

        function barberoSetMenu(open) {
            if (!dialog || !trigger) return;
            trigger.setAttribute('aria-expanded', String(open));
            trigger.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
            if (open && !dialog.open) {
                header?.classList.remove('barbero-scroll-down');
                barberoSyncMobileHeaderHeight();
                dialog.show();
            } else if (!open && dialog.open) {
                dialog.close();
            }
        }

        function barberoResizeHeader() {
            header.classList.toggle('barbero-header-mobile', mobile.matches);
            header.classList.toggle('barbero-smaller', !mobile.matches && window.scrollY > 0);
            barberoSyncMobileHeaderHeight();
            if (!mobile.matches && barberoIsMobileMenuOpen()) barberoSetMenu(false);
        }

        trigger?.addEventListener('click', () => barberoSetMenu(!barberoIsMobileMenuOpen()));
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && barberoIsMobileMenuOpen()) {
                barberoSetMenu(false);
                trigger?.focus();
            }
        });
        dialog?.addEventListener('close', () => {
            trigger?.setAttribute('aria-expanded', 'false');
            trigger?.setAttribute('aria-label', 'Open navigation');
        });
        dialog?.addEventListener('click', event => {
            if (event.target.closest('a')) barberoSetMenu(false);
        });
        window.addEventListener('resize', barberoResizeHeader);
        barberoResizeHeader();

        const indicators = document.querySelectorAll('.barbero-show-on-scroll');
        const scrollbar = document.querySelector('.barbero-scrollbar-v');
        let previousScroll = window.scrollY;
        let indicatorsShown = false;
        let scrollableHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        let scrollRaf = 0;

        function barberoRefreshScrollBounds() {
            barberoResizeHeader();
            scrollableHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        }

        function barberoApplyScroll() {
            scrollRaf = 0;
            const scroll = window.scrollY;
            header.classList.toggle('barbero-smaller', !mobile.matches && scroll > 0);
            if (scroll !== previousScroll) {
                if (scroll < previousScroll) header.classList.remove('barbero-scroll-down');
                if (scroll > previousScroll && scroll > 80 && !barberoIsMobileMenuOpen()) {
                    header.classList.add('barbero-scroll-down');
                }
                previousScroll = scroll;
            }
            if (scroll > 100) indicatorsShown = true;
            const isDark = document.body.classList.contains('barbero-dark-scheme');
            indicators.forEach(indicator => {
                indicator.classList.toggle('barbero-is-visible', scroll > 100);
                indicator.classList.toggle('barbero-is-hidden', indicatorsShown && scroll <= 100);
                indicator.classList.toggle('barbero-dark', isDark);
            });
            if (scrollbar) {
                scrollbar.style.height = (scrollableHeight > 0 ? 100 * scroll / scrollableHeight : 0) + 'px';
            }
        }

        function barberoUpdateScroll() {
            if (!scrollRaf) {
                scrollRaf = window.requestAnimationFrame(barberoApplyScroll);
            }
        }

        window.removeEventListener('resize', barberoResizeHeader);
        window.addEventListener('resize', barberoRefreshScrollBounds, { passive: true });
        window.addEventListener('load', barberoRefreshScrollBounds, { once: true });
        window.addEventListener('scroll', barberoUpdateScroll, { passive: true });
        barberoRefreshScrollBounds();
        barberoApplyScroll();
    }

    function barberoInitMotion() {
        const $ = window.jQuery;
        const lenis = new window.Lenis();
        function barberoAnimateFrame(time) {
            lenis.raf(time);
            window.requestAnimationFrame(barberoAnimateFrame);
        }
        window.requestAnimationFrame(barberoAnimateFrame);
        const initialHash = window.location.hash;
        const initialAnchor = document.getElementById(initialHash.slice(1));
        const navigation = performance.getEntriesByType('navigation')[0];
        if (initialAnchor && navigation?.type !== 'back_forward') {
            function barberoRestoreAnchor() {
                document.fonts.ready.then(() => window.requestAnimationFrame(() => {
                    if (window.location.hash !== initialHash) return;
                    lenis.resize();
                    lenis.scrollTo(initialHash === '#top' ? 0 : initialAnchor, { immediate: true, force: true });
                }));
            }

            if (document.readyState === 'complete') barberoRestoreAnchor();
            else window.addEventListener('load', barberoRestoreAnchor, { once: true });
        }
        function barberoScrollToTop() {
            if (window.location.hash === '#top') {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
            lenis.scrollTo(0, {
                immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            });
        }
        document.querySelectorAll('[data-barbero-scroll-top]').forEach(button => {
            button.addEventListener('click', barberoScrollToTop);
        });
        document.querySelectorAll('a[href^="#"]:not([aria-disabled])').forEach(link => {
            const hash = link.getAttribute('href');
            const target = document.getElementById(hash.slice(1));
            if (!target) return;

            link.addEventListener('click', event => {
                if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                if (hash === '#top') {
                    barberoScrollToTop();
                    return;
                }
                if (window.location.hash !== hash) window.history.pushState(null, '', hash);
                lenis.scrollTo(target, {
                    immediate: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
                });
            });
        });

        document.querySelectorAll('.barbero-split').forEach(heading => {
            const text = heading.innerText;
            heading.replaceChildren(...Array.from(text, (letter, index) => {
                if (letter === ' ') return document.createTextNode(letter);
                const character = document.createElement('span');
                character.textContent = letter;
                character.className = 'barbero-char wow fadeInUp';
                character.dataset.wowDelay = index * 0.025 + 's';
                return character;
            }));
        });
        document.querySelectorAll('.barbero-text-circle').forEach(circle => {
            const characters = Array.from(circle.dataset.text);
            circle.replaceChildren(...characters.map((letter, index) => {
                const character = document.createElement('span');
                character.textContent = letter;
                const angle = 360 * index / characters.length;
                character.style.transform = 'rotate(' + angle + 'deg) translateY(-50%)';
                return character;
            }));
        });
        new window.WOW().init();

        $('.barbero-hero-headlines').owlCarousel({
            loop: true, items: 1, nav: false, dots: false,
            autoplay: true, autoplayTimeout: 3000, autoplayHoverPause: true,
            smartSpeed: 800, animateIn: 'fadeInUp', animateOut: 'fadeOutDown',
            mouseDrag: false, touchDrag: false, pullDrag: false, freeDrag: false,
        });
        $('.barbero-marquee').marquee({
            direction: 'right', duration: 60000, gap: 0,
            delayBeforeStart: 0, duplicated: true, startVisible: true,
        });
        $('.jarallax').jarallax({
            onVideoInsert() {
                const video = this.$video;
                if (!(video instanceof HTMLVideoElement)) return;
                const play = video.play.bind(video);
                video.play = () => play().catch(error => {
                    // Scrolling away can pause the video before playback starts.
                    if (error.name !== 'AbortError') throw error;
                });
            },
        });
        $('.barbero-image-popup').magnificPopup({
            type: 'image',
            mainClass: 'mfp-with-zoom',
            zoom: {
                enabled: true, duration: 300, easing: 'ease-in-out',
                opener: trigger => trigger.find('img'),
            },
        });
        const gallery = $('#gallery');
        if (gallery.length) {
            function barberoLayoutGallery() {
                gallery.isotope({ itemSelector: '.barbero-item' });
            }
            if (document.readyState === 'complete') barberoLayoutGallery();
            else window.addEventListener('load', barberoLayoutGallery, { once: true });
        }
    }

    function barberoInitSite() {
        const loader = document.querySelector('#de-loader');
        if (loader) loader.remove();

        document.querySelectorAll('[data-bgimage]').forEach(element => {
            element.classList.add('barbero-bgcustom');
            element.style.background = element.dataset.bgimage;
        });
        document.querySelectorAll('.barbero-fx-slide').forEach(link => {
            link.dataset.hover = link.textContent.trim();
        });
        document.querySelectorAll('a[aria-disabled="true"]').forEach(link => {
            link.addEventListener('click', event => event.preventDefault());
        });
        barberoInitHeader();
        barberoInitMotion();
        window.barberoInitScrollAnimations?.();
    }

    window.barberoInitSite = barberoInitSite;
})();
