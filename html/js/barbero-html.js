function barberoInitReviewsCarousel() {
    document.querySelectorAll('.barbero-reviews-carousel').forEach(carousel => {
        const track = carousel.querySelector('.barbero-reviews-track');
        const slides = Array.from(carousel.querySelectorAll('.barbero-reviews-slide'));
        const dots = Array.from(carousel.querySelectorAll('.barbero-reviews-dot'));
        const prevBtn = carousel.querySelector('.barbero-reviews-nav--prev');
        const nextBtn = carousel.querySelector('.barbero-reviews-nav--next');
        const total = slides.length;
        if (!track || total === 0) return;

        let active = 0;
        let touchX = null;

        function setSlide(index) {
            active = ((index % total) + total) % total;
            track.style.transform = `translateX(-${active * 100}%)`;
            dots.forEach((dot, i) => {
                const isActive = i === active;
                dot.classList.toggle('barbero-reviews-dot--active', isActive);
                dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
        }

        prevBtn?.addEventListener('click', () => setSlide(active - 1));
        nextBtn?.addEventListener('click', () => setSlide(active + 1));
        dots.forEach((dot, i) => dot.addEventListener('click', () => setSlide(i)));
        carousel.addEventListener('keydown', event => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                setSlide(active - 1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                setSlide(active + 1);
            }
        });
        carousel.addEventListener('touchstart', event => {
            touchX = event.changedTouches[0]?.clientX ?? null;
        }, { passive: true });
        carousel.addEventListener('touchend', event => {
            if (touchX === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? 0) - touchX;
            touchX = null;
            if (delta > 45) setSlide(active - 1);
            else if (delta < -45) setSlide(active + 1);
        }, { passive: true });
        setSlide(0);
    });
}

function barberoBindPickerShell(root, input, toggle, onOpenRender, onResetState) {
    let popover = null;

    function elevateParents(open) {
        let el = root.parentElement;
        for (let i = 0; i < 8 && el && el.tagName !== 'MAIN'; i++) {
            if (
                el.classList.contains('row') ||
                el.classList.contains('col-md-6') ||
                el.classList.contains('col-lg-6') ||
                el.tagName === 'SECTION'
            ) {
                el.style.position = open ? 'relative' : '';
                el.style.zIndex = open ? '50' : '';
            }
            el = el.parentElement;
        }
    }

    function close() {
        if (!popover) return;
        popover.remove();
        popover = null;
        root.classList.remove('barbero-picker--open', 'barbero-datepicker--open');
        input.setAttribute('aria-expanded', 'false');
        elevateParents(false);
    }

    function open() {
        if (!popover) {
            popover = document.createElement('div');
            root.appendChild(popover);
        }
        root.classList.add('barbero-picker--open', 'barbero-datepicker--open');
        input.setAttribute('aria-expanded', 'true');
        elevateParents(true);
        onOpenRender(popover, close);
    }

    const toggleOpen = () => (popover ? close() : open());
    input.addEventListener('click', toggleOpen);
    toggle?.addEventListener('click', toggleOpen);
    document.addEventListener('mousedown', e => { if (popover && !root.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (popover && e.key === 'Escape') { close(); input.focus(); } });
    input.form?.addEventListener('reset', () => { onResetState(); close(); });
}

function barberoInitDatePickers() {
    const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const MONTHS = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
    ];
    const fmt = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
    const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    document.querySelectorAll('[data-barbero-datepicker]').forEach(root => {
        const input = root.querySelector('input');
        const toggle = root.querySelector('.barbero-datepicker-toggle');
        if (!input) return;

        const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
        const startOfMonth = d => new Date(d.getFullYear(), d.getMonth(), 1);
        let selected = null;
        let view = startOfMonth(new Date());

        barberoBindPickerShell(
            root,
            input,
            toggle,
            (popover, close) => {
                const today = startOfDay(new Date());
                const anchor = selected && startOfDay(selected) >= today ? selected : today;
                view = startOfMonth(anchor);

                function render() {
                    popover.className = 'barbero-picker-popover barbero-datepicker-popover';
                    popover.setAttribute('role', 'dialog');
                    popover.setAttribute('aria-label', 'Choose appointment date');
                    popover.innerHTML = '';

                    const nowToday = startOfDay(new Date());
                    const todayKey = keyOf(nowToday);
                    const minMonth = startOfMonth(nowToday);
                    const y = view.getFullYear();
                    const m = view.getMonth();
                    const canGoPrev = startOfMonth(view) > minMonth;
                    const start = new Date(y, m, 1 - new Date(y, m, 1).getDay());
                    const selKey = selected ? keyOf(selected) : '';

                    const header = document.createElement('div');
                    header.className = 'barbero-picker-header';
                    const title = document.createElement('div');
                    title.className = 'barbero-picker-title';
                    title.textContent = `${MONTHS[m]} ${y}`;
                    const navGrp = document.createElement('div');
                    navGrp.className = 'barbero-datepicker-nav-group';

                    const prevBtn = document.createElement('button');
                    prevBtn.type = 'button';
                    prevBtn.className = 'barbero-datepicker-nav';
                    prevBtn.setAttribute('aria-label', 'Previous month');
                    prevBtn.disabled = !canGoPrev;
                    prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>';
                    prevBtn.addEventListener('click', () => {
                        const next = new Date(y, m - 1, 1);
                        view = next < minMonth ? minMonth : next;
                        render();
                    });

                    const nextBtn = document.createElement('button');
                    nextBtn.type = 'button';
                    nextBtn.className = 'barbero-datepicker-nav';
                    nextBtn.setAttribute('aria-label', 'Next month');
                    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>';
                    nextBtn.addEventListener('click', () => { view = new Date(y, m + 1, 1); render(); });

                    navGrp.append(prevBtn, nextBtn);
                    header.append(title, navGrp);

                    const wk = document.createElement('div');
                    wk.className = 'barbero-datepicker-weekdays';
                    WEEKDAYS.forEach(d => {
                        const cell = document.createElement('div');
                        cell.className = 'barbero-datepicker-weekday';
                        cell.textContent = d;
                        wk.appendChild(cell);
                    });

                    const grid = document.createElement('div');
                    grid.className = 'barbero-datepicker-grid';
                    grid.setAttribute('role', 'grid');
                    for (let i = 0; i < 42; i++) {
                        const cellDate = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
                        const k = keyOf(cellDate);
                        const isDisabled = k < todayKey;
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'barbero-datepicker-day';
                        if (cellDate.getMonth() !== m) btn.classList.add('barbero-datepicker-day--muted');
                        if (isDisabled) btn.classList.add('barbero-datepicker-day--disabled');
                        if (k === todayKey) btn.classList.add('barbero-datepicker-day--today');
                        if (k === selKey) btn.classList.add('barbero-datepicker-day--selected');
                        btn.disabled = isDisabled;
                        btn.setAttribute('aria-disabled', String(isDisabled));
                        btn.setAttribute('aria-label', cellDate.toDateString());
                        btn.setAttribute('aria-pressed', String(k === selKey));
                        btn.textContent = String(cellDate.getDate());
                        btn.addEventListener('click', () => {
                            if (k < keyOf(new Date())) return;
                            selected = cellDate;
                            input.value = fmt(cellDate);
                            input.classList.remove('barbero-error-input');
                            close();
                        });
                        grid.appendChild(btn);
                    }

                    const footer = document.createElement('div');
                    footer.className = 'barbero-picker-footer';
                    const clearBtn = document.createElement('button');
                    clearBtn.type = 'button';
                    clearBtn.className = 'barbero-picker-action';
                    clearBtn.textContent = 'Clear';
                    clearBtn.addEventListener('click', () => { selected = null; input.value = ''; close(); });
                    const todayBtn = document.createElement('button');
                    todayBtn.type = 'button';
                    todayBtn.className = 'barbero-picker-action barbero-picker-action--primary barbero-datepicker-action--today';
                    todayBtn.textContent = 'Today';
                    todayBtn.addEventListener('click', () => {
                        const now = new Date();
                        selected = now;
                        input.value = fmt(now);
                        input.classList.remove('barbero-error-input');
                        close();
                    });
                    footer.append(clearBtn, todayBtn);

                    popover.append(header, wk, grid, footer);
                }

                render();
            },
            () => { selected = null; }
        );
    });
}

function barberoInitTimePickers() {
    const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
    const MINUTE_SLOTS = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'));
    const PERIODS = ['AM', 'PM'];
    const DEFAULT_TIME = { hour: '10', minute: '00', period: 'AM' };
    const stepMinuteValue = (minute, delta) => String((Number(minute) + delta + 60) % 60).padStart(2, '0');

    document.querySelectorAll('[data-barbero-timepicker]').forEach(root => {
        const input = root.querySelector('input');
        const toggle = root.querySelector('.barbero-timepicker-toggle');
        if (!input) return;

        let selected = null;
        const fmt = t => (t ? `${t.hour}:${t.minute} ${t.period}` : '');

        barberoBindPickerShell(
            root,
            input,
            toggle,
            (popover, close) => {
                function render() {
                    const active = selected ?? DEFAULT_TIME;
                    popover.className = 'barbero-picker-popover barbero-timepicker-popover';
                    popover.setAttribute('role', 'dialog');
                    popover.setAttribute('aria-label', 'Choose appointment time');
                    popover.innerHTML = '';

                    const header = document.createElement('div');
                    header.className = 'barbero-picker-header';
                    const title = document.createElement('div');
                    title.className = 'barbero-picker-title';
                    title.textContent = 'Select Time';
                    const preview = document.createElement('div');
                    preview.className = 'barbero-timepicker-preview';
                    preview.textContent = fmt(active);
                    header.append(title, preview);

                    const sections = document.createElement('div');
                    sections.className = 'barbero-timepicker-sections';
                    const groups = [
                        { part: 'hour', label: 'Hour', items: HOURS, cls: 'barbero-timepicker-grid' },
                        { part: 'minute', label: 'Minute', items: MINUTE_SLOTS, cls: 'barbero-timepicker-grid', stepper: true },
                        { part: 'period', label: 'Period', items: PERIODS, cls: 'barbero-timepicker-grid barbero-timepicker-grid--period' },
                    ];

                    groups.forEach(({ part, label, items, cls, stepper }) => {
                        const sec = document.createElement('div');
                        sec.className = 'barbero-timepicker-section';

                        const secHead = document.createElement('div');
                        secHead.className = 'barbero-timepicker-section-header';
                        const lbl = document.createElement('div');
                        lbl.className = 'barbero-timepicker-label';
                        lbl.textContent = label;
                        secHead.appendChild(lbl);

                        if (stepper) {
                            const stepperWrap = document.createElement('div');
                            stepperWrap.className = 'barbero-timepicker-stepper';
                            [
                                { delta: -1, text: '−', aria: 'Decrease minute' },
                                { delta: 1, text: '+', aria: 'Increase minute' },
                            ].forEach(({ delta, text, aria }) => {
                                const stepBtn = document.createElement('button');
                                stepBtn.type = 'button';
                                stepBtn.className = 'barbero-timepicker-step';
                                stepBtn.setAttribute('aria-label', aria);
                                stepBtn.textContent = text;
                                stepBtn.addEventListener('click', () => {
                                    const base = selected ?? DEFAULT_TIME;
                                    selected = { ...base, minute: stepMinuteValue(base.minute, delta) };
                                    input.value = fmt(selected);
                                    input.classList.remove('barbero-error-input');
                                    render();
                                });
                                stepperWrap.appendChild(stepBtn);
                            });
                            secHead.appendChild(stepperWrap);
                        }

                        const grid = document.createElement('div');
                        grid.className = cls;
                        grid.setAttribute('role', 'listbox');
                        grid.setAttribute('aria-label', label);
                        items.forEach(val => {
                            const btn = document.createElement('button');
                            btn.type = 'button';
                            btn.setAttribute('role', 'option');
                            btn.setAttribute('aria-selected', String(active[part] === val));
                            btn.className = 'barbero-timepicker-option';
                            if (active[part] === val) btn.classList.add('barbero-timepicker-option--selected');
                            btn.textContent = val;
                            btn.addEventListener('click', () => {
                                selected = { ...(selected ?? DEFAULT_TIME), [part]: val };
                                input.value = fmt(selected);
                                input.classList.remove('barbero-error-input');
                                render();
                            });
                            grid.appendChild(btn);
                        });

                        sec.append(secHead, grid);
                        sections.appendChild(sec);
                    });

                    const footer = document.createElement('div');
                    footer.className = 'barbero-picker-footer';
                    const clearBtn = document.createElement('button');
                    clearBtn.type = 'button';
                    clearBtn.className = 'barbero-picker-action';
                    clearBtn.textContent = 'Clear';
                    clearBtn.addEventListener('click', () => { selected = null; input.value = ''; close(); });
                    const doneBtn = document.createElement('button');
                    doneBtn.type = 'button';
                    doneBtn.className = 'barbero-picker-action barbero-picker-action--primary barbero-timepicker-action--done';
                    doneBtn.textContent = 'Done';
                    doneBtn.addEventListener('click', () => {
                        if (!selected) {
                            selected = { ...DEFAULT_TIME };
                            input.value = fmt(selected);
                        }
                        input.classList.remove('barbero-error-input');
                        close();
                    });
                    footer.append(clearBtn, doneBtn);

                    popover.append(header, sections, footer);
                }

                render();
            },
            () => { selected = null; }
        );
    });
}

document.addEventListener('DOMContentLoaded', () => {
    window.barberoInitSite();
    barberoInitReviewsCarousel();
    barberoInitDatePickers();
    barberoInitTimePickers();
    document.querySelectorAll('[data-barbero-form], [data-barbero-newsletter]').forEach(form => {
        form.setAttribute('novalidate', '');
        form.addEventListener('submit', window.barberoSubmitForm);
        form.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('input', window.barberoClearFieldError);
            field.addEventListener('change', window.barberoClearFieldError);
        });
    });
});
