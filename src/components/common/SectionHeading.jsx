/**
 * Shared centered section heading block used across multi-section pages.
 */
export function BarberoSectionHeading({
    subtitle,
    title,
    description,
    rowClassName = 'row g-4 gx-5 align-items-center justify-content-center text-center',
    colClassName = 'col-lg-6',
    subtitleClassName = 'barbero-subtitle wow fadeInUp',
    subtitleDelay = '.0s',
    titleDelay = '.15s',
    descriptionClassName = 'wow fadeInUp',
    descriptionDelay = '.3s',
    afterContent = null,
}) {
    return (
        <div className={rowClassName}>
            <div className={colClassName}>
                <div className={subtitleClassName} data-wow-delay={subtitleDelay}>
                    {subtitle}
                </div>
                <h2 className="barbero-split" data-wow-delay={titleDelay}>
                    {title}
                </h2>
                <p className={descriptionClassName} data-wow-delay={descriptionDelay}>
                    {description}
                </p>
                {afterContent}
            </div>
        </div>
    );
}
