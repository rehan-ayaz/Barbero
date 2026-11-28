import { Fragment } from 'react';
import { barberoMarqueeItems } from '../../../data/home';

export function BarberoMarqueeSection() {
    return (
        <section className="barbero-section-dark" aria-label="section">
            <div className="d-flex py-0 lh-1">
                <div className="barbero-marquee">
                    {barberoMarqueeItems.map((item, index) => (
                        <Fragment key={item}>
                            {index > 0 ? ' ' : null}
                            <span className="barbero-hs-1 barbero-fs-84 mx-3">{item}</span>{' '}
                            <span className="barbero-hs-1 barbero-fs-84 barbero-id-color mx-3">/</span>
                        </Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
}
