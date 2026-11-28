import { Fragment } from 'react';
import {
    barberoBrand,
    barberoContact,
    barberoFooterContent,
    barberoFooterSocials,
} from '../../data/site';
import { getBarberoRoute } from '../../routes/routes';
import { barberoClearFieldError, barberoSubmitForm } from '../../utils/forms';
import { BarberoSocialLinks } from '../common/SocialLinks';
import './Footer.css';

function BarberoFooterOrnament() {
    return (
        <div className="barbero-footer-ornament" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
        </div>
    );
}

export function BarberoFooter() {
    const {
        tagline,
        aboutLabel,
        aboutHref,
        servicesHeading,
        servicesLinks,
        galleryHeading,
        galleryHref,
        galleryPhotos,
        offersHeading,
        offersDescription,
        newsletterLabel,
        newsletterPlaceholder,
        subscribeLabel,
        newsletterSuccess,
        newsletterError,
    } = barberoFooterContent;

    return (
        <footer className="barbero-footer">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-3 col-md-6">
                        <div className="barbero-footer-brand">
                            <a href={getBarberoRoute('home').path} className="barbero-footer-logo-link">
                                <img
                                    src={barberoBrand.logoWhite}
                                    className="barbero-logo-footer"
                                    alt={barberoBrand.logoAlt}
                                    width={250}
                                    height={80}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>
                            <p className="barbero-footer-text">{tagline}</p>
                            <div className="barbero-footer-contact">
                                <a href={barberoContact.emailHref} className="barbero-footer-highlight">
                                    {barberoContact.email}
                                </a>
                                <p className="barbero-footer-address">
                                    {barberoContact.addressLines.map((line, index) => (
                                        <Fragment key={line}>
                                            {index > 0 && <br />}
                                            {line}
                                        </Fragment>
                                    ))}
                                </p>
                            </div>
                            <a href={aboutHref} className="barbero-footer-readmore">
                                {aboutLabel} <span aria-hidden="true">&raquo;</span>
                            </a>
                            <BarberoSocialLinks
                                items={barberoFooterSocials}
                                className="barbero-social-icons barbero-footer-socials"
                            />
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <h4 className="barbero-footer-heading">{servicesHeading}</h4>
                        <BarberoFooterOrnament />
                        <ul className="barbero-footer-links">
                            {servicesLinks.map(({ label, href }) => (
                                <li key={label}>
                                    <a href={href}>
                                        <span className="barbero-footer-chevron" aria-hidden="true">
                                            &raquo;
                                        </span>{' '}
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <h4 className="barbero-footer-heading">{galleryHeading}</h4>
                        <BarberoFooterOrnament />
                        <div className="barbero-footer-gallery">
                            {galleryPhotos.map(({ src, alt, width, height }, index) => (
                                <a
                                    key={`${alt}-${index}`}
                                    href={galleryHref}
                                    className="barbero-footer-gallery-item"
                                    aria-label={alt}
                                >
                                    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <h4 className="barbero-footer-heading">{offersHeading}</h4>
                        <BarberoFooterOrnament />
                        <p className="barbero-footer-text">{offersDescription}</p>
                        <div className="barbero-footer-newsletter-title">{newsletterLabel}</div>
                        <form
                            className="barbero-footer-newsletter"
                            noValidate
                            data-barbero-newsletter
                            onSubmit={barberoSubmitForm}
                        >
                            <input
                                type="email"
                                name="email"
                                id="footer_newsletter_email"
                                aria-label="Email Address"
                                className="form-control barbero-footer-input"
                                placeholder={newsletterPlaceholder}
                                required
                                onInput={barberoClearFieldError}
                            />
                            <div
                                data-barbero-feedback="email"
                                role="alert"
                                className="barbero-error barbero-footer-feedback"
                            >
                                {newsletterError}
                            </div>
                            <button type="submit" className="barbero-btn-main barbero-footer-subscribe">
                                {subscribeLabel}
                            </button>
                            <div
                                data-barbero-feedback="success"
                                role="status"
                                className="barbero-success barbero-footer-feedback"
                            >
                                {newsletterSuccess}
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="barbero-subfooter">
                <button
                    type="button"
                    className="barbero-footer-top-btn"
                    data-barbero-scroll-top
                    aria-label="Back to top"
                >
                    <i className="fa-solid fa-chevron-up" aria-hidden="true" />
                </button>
                <div className="container">
                    <div className="barbero-subfooter-inner">
                        <div className="barbero-footer-copyright">{barberoContact.copyright}</div>
                        <div className="barbero-footer-credit">
                            {barberoContact.credit.prefix}{' '}
                            <a
                                href={barberoContact.credit.href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {barberoContact.credit.name}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
