import { barberoNotFoundContent } from '../../data/notFound';
import './NotFoundPage.css';

export function BarberoNotFoundPage() {
    const { code, subtitle, title, description, background, primaryAction, secondaryAction, quickLinks } =
        barberoNotFoundContent;

    return (
        <section id="section-not-found" className="barbero-not-found p-0 text-light barbero-section-dark barbero-relative jarallax">
            <img
                src={background}
                className="jarallax-img"
                alt=""
                width={2000}
                height={1121}
                loading="eager"
                decoding="async"
                fetchPriority="high"
            />
            <div className="container barbero-relative barbero-z-2">
                <div className="barbero-not-found-card">
                    <div className="barbero-subtitle">{subtitle}</div>
                    <div className="barbero-not-found-code" aria-hidden="true">
                        {code}
                    </div>
                    <h1 className="barbero-fs-72 barbero-fs-xs-10vw barbero-lh-1-2 barbero-not-found-title">
                        {title}
                    </h1>
                    <p className="barbero-not-found-desc">{description}</p>
                    <div className="barbero-not-found-actions">
                        <a href={primaryAction.href} className="barbero-btn-main barbero-fx-slide">
                            <span>{primaryAction.label}</span>
                        </a>
                        <a href={secondaryAction.href} className="barbero-btn-outline">
                            {secondaryAction.label}
                        </a>
                    </div>
                    <nav className="barbero-not-found-links" aria-label="Popular pages">
                        {quickLinks.map(({ id, label, href }) => (
                            <a key={id} href={href}>
                                {label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
            <div className="barbero-sw-overlay barbero-op-8" />
            <div className="barbero-gradient-edge-top" />
            <div className="barbero-gradient-edge-bottom" />
        </section>
    );
}
