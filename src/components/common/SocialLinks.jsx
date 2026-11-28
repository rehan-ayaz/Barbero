import { Fragment } from 'react';

/**
 * Reusable social icon links list rendered inside footer and team cards.
 */
export function BarberoSocialLinks({ items, className = 'barbero-social-icons', iconClassName = '' }) {
    return (
        <div className={className}>
            {items.map(({ label, icon, href }, index) => {
                const isExternal = Boolean(href && href !== '#');
                return (
                    <Fragment key={label}>
                        {index > 0 ? ' ' : null}
                        <a
                            href={href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            aria-disabled={isExternal ? undefined : 'true'}
                            aria-label={label}
                        >
                            <i className={iconClassName ? `${iconClassName} ${icon}` : icon} aria-hidden="true" />
                        </a>
                    </Fragment>
                );
            })}
        </div>
    );
}
