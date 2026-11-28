(() => {
    function barberoInitHeader() {
        const header = document.querySelector('.barbero-header');
        const menuButton = document.querySelector('#menu-btn');
        const mobile = window.matchMedia('(max-width: 992px)');
        let menuOpen = false;

        function barberoSetMenu(open) {
            menuOpen = open;
            menuButton.classList.toggle('barbero-menu-open', open);
            menuButton.setAttribute('aria-expanded', String(open));
            header.style.height = open ? window.innerHeight + 'px' : '';
        }

        function barberoResizeHeader() {
            header.classList.toggle('barbero-header-mobile', mobile.matches);
            header.classList.toggle('barbero-smaller', !mobile.matches && window.scrollY > 0);
            barberoSetMenu(mobile.matches && menuOpen);
        }

        menuButton.addEventListener('click', () => barberoSetMenu(!menuOpen));
        menuButton.addEventListener('keydown', event => {
            if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                menuButton.click();
            }
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && menuOpen) {
                barberoSetMenu(false);
                menuButton.focus();
            }
        });
        window.addEventListener('resize', barberoResizeHeader);
        barberoResizeHeader();

        const indicators = document.querySelectorAll('.barbero-show-on-scroll');
        const scrollbar = document.querySelector('.barbero-scrollbar-v');
        let previousScroll = window.scrollY;
        let indicatorsShown = false;
        function barberoUpdateScroll() {
            const scroll = window.scrollY;
            header.classList.toggle('barbero-smaller', !mobile.matches && scroll > 0);
            if (scroll !== previousScroll) {
                if (scroll < previousScroll) header.classList.remove('barbero-scroll-down');
                if (scroll > previousScroll && scroll > 80 && !menuOpen) {
                    header.classList.add('barbero-scroll-down');
                }
                previousScroll = scroll;
            }
            if (scroll > 100) indicatorsShown = true;
            indicators.forEach(indicator => {
                indicator.classList.toggle('barbero-is-visible', scroll > 100);
                indicator.classList.toggle('barbero-is-hidden', indicatorsShown && scroll <= 100);
                indicator.classList.toggle('barbero-dark', document.body.classList.contains('barbero-dark-scheme'));
            });
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            scrollbar.style.height = (scrollable > 0 ? 100 * scroll / scrollable : 0) + 'px';
        }
        window.addEventListener('scroll', barberoUpdateScroll, { passive: true });
        barberoUpdateScroll();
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
        document.querySelectorAll('a[href^="#"]:not([aria-disabled])').forEach(link => {
            const hash = link.getAttribute('href');
            const target = document.getElementById(hash.slice(1));
            if (!target) return;

            link.addEventListener('click', event => {
                if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                if (window.location.hash !== hash) window.history.pushState(null, '', hash);
                lenis.scrollTo(hash === '#top' ? 0 : target, {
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
        const spinner = document.createElement('div');
        spinner.className = 'barbero-lds-roller';
        spinner.append(...Array.from({ length: 8 }, () => document.createElement('div')));
        loader.append(spinner);
        function barberoHideLoader() {
            window.jQuery(loader).fadeOut(500);
        }
        if (document.readyState === 'complete') barberoHideLoader();
        else window.addEventListener('load', barberoHideLoader, { once: true });

        document.querySelectorAll('[data-bgimage]').forEach(element => {
            element.classList.add('barbero-bgcustom');
            element.style.background = element.dataset.bgimage;
        });
        document.querySelectorAll('body, div, section').forEach(element => {
            element.style.backgroundSize = 'cover';
            element.style.backgroundRepeat = 'no-repeat';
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
