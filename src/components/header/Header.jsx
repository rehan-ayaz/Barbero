import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { barberoBrand } from '../../data/site';
import { barberoNavigation, getBarberoRoute } from '../../routes/routes';
import './Header.css';

export function BarberoHeader({ activePage }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const mobileNavId = useId();
    const headerRef = useRef(null);
    const dialogRef = useRef(null);
    const triggerRef = useRef(null);

    const toggleMobileMenu = useCallback(() => setMobileOpen((prev) => !prev), []);
    const closeMobileMenu = useCallback(() => setMobileOpen(false), []);

    const syncHeaderHeight = useCallback(() => {
        const header = headerRef.current;
        if (!header) return;
        const height = Math.round(header.getBoundingClientRect().height);
        if (height > 0) {
            header.style.setProperty('--barbero-mobile-header-height', `${height}px`);
        }
    }, []);

    useEffect(() => {
        syncHeaderHeight();
        window.addEventListener('resize', syncHeaderHeight);
        return () => window.removeEventListener('resize', syncHeaderHeight);
    }, [syncHeaderHeight]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (mobileOpen && !dialog.open) {
            headerRef.current?.classList.remove('barbero-scroll-down');
            syncHeaderHeight();
            dialog.show();
        } else if (!mobileOpen && dialog.open) {
            dialog.close();
        }
    }, [mobileOpen, syncHeaderHeight]);

    useEffect(() => {
        if (!mobileOpen) return undefined;
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMobileOpen(false);
                triggerRef.current?.focus();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [mobileOpen]);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 991.98px)');
        const handleViewportChange = (event) => {
            if (!event.matches) setMobileOpen(false);
        };
        mediaQuery.addEventListener('change', handleViewportChange);
        return () => mediaQuery.removeEventListener('change', handleViewportChange);
    }, []);

    return (
        <header ref={headerRef} className="barbero-header barbero-transparent px-lg-5 px-4">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="barbero-flex">
                            <div className="barbero-flex-column">
                                <div id="logo">
                                    <a href={getBarberoRoute('home').path}>
                                        <img
                                            src={barberoBrand.logoWhite}
                                            className="barbero-logo-main"
                                            alt={barberoBrand.logoAlt}
                                            width={160}
                                            height={51}
                                            decoding="async"
                                        />
                                        <img
                                            src={barberoBrand.logoWhite}
                                            className="barbero-logo-scroll"
                                            alt={barberoBrand.logoAlt}
                                            width={160}
                                            height={51}
                                            decoding="async"
                                        />
                                        <img
                                            src={barberoBrand.logoWhite}
                                            className="barbero-logo-mobile"
                                            alt={barberoBrand.logoAlt}
                                            width={140}
                                            height={45}
                                            decoding="async"
                                        />
                                    </a>
                                </div>
                            </div>
                            <div className="barbero-flex-column barbero-header-col-mid">
                                <ul id="mainmenu" aria-label="Main navigation">
                                    {barberoNavigation.map(({ id, path, label }) => {
                                        const current = id === activePage;
                                        return (
                                            <li key={id}>
                                                <a
                                                    className={
                                                        current
                                                            ? 'barbero-menu-item barbero-menu-item--active'
                                                            : 'barbero-menu-item'
                                                    }
                                                    aria-current={current ? 'page' : undefined}
                                                    href={path}
                                                >
                                                    {label}
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                            <div className="barbero-flex-column d-lg-none">
                                <div className="barbero-menu-side-area">
                                    <button
                                        ref={triggerRef}
                                        type="button"
                                        className="barbero-mobile-nav-trigger"
                                        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                                        aria-haspopup="dialog"
                                        aria-controls={mobileNavId}
                                        aria-expanded={mobileOpen}
                                        onClick={toggleMobileMenu}
                                    >
                                        <span className="barbero-trigger-bars" aria-hidden="true">
                                            <span />
                                            <span />
                                            <span />
                                        </span>
                                        <span className="barbero-trigger-close" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <dialog
                ref={dialogRef}
                id={mobileNavId}
                className="barbero-mobile-nav"
                aria-label="Site navigation"
                onClose={closeMobileMenu}
                onClick={(event) => {
                    if (event.target === dialogRef.current) closeMobileMenu();
                }}
            >
                <div className="barbero-mobile-nav-content">
                    <nav aria-label="Mobile navigation">
                        <ul>
                            {barberoNavigation.map(({ id, path, label }, index) => {
                                const current = id === activePage;
                                return (
                                    <li key={id} style={{ '--nav-index': index }}>
                                        <a
                                            className={current ? 'barbero-mobile-nav-link barbero-menu-item--active' : 'barbero-mobile-nav-link'}
                                            aria-current={current ? 'page' : undefined}
                                            href={path}
                                            onClick={closeMobileMenu}
                                        >
                                            <span className="barbero-nav-label">{label}</span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                    <a
                        href={getBarberoRoute('booking').path}
                        className="barbero-btn-main barbero-mobile-nav-book"
                        onClick={closeMobileMenu}
                    >
                        Book Now
                    </a>
                </div>
            </dialog>
        </header>
    );
}
