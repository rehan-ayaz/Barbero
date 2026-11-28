import { barberoTimelineData } from '../../../data/about';

export function BarberoTimelineSection() {
    const { background, watermark, milestones } = barberoTimelineData;

    return (
        <section
            id="section-reviews"
            className="barbero-section-testimonials barbero-v-center p-0 barbero-relative"
            data-speed="0.2"
            aria-label="section"
            data-bgimage={`url(${background}) center`}
        >
            <div className="barbero-sw-overlay barbero-op-7" />
            <div className="barbero-gradient-edge-top" />
            <div className="barbero-gradient-edge-bottom" />
            <div className="container-fluid barbero-relative barbero-z-2">
                <div className="barbero-testimonials-horizontal">
                    <div className="row g-4 barbero-testimonials-track">
                        {milestones.map(({ year, title, description, image }) => (
                            <div key={year} className="col-lg-12 px-5">
                                <div className="row g-3 gx-5 align-items-center justify-content-center">
                                    <div className="col-lg-5">
                                        <div className="barbero-fs-24 barbero-id-color">{year}</div>
                                        <h2>{title}</h2>
                                        <p>{description}</p>
                                    </div>
                                    <div className="col-lg-5">
                                        <img
                                            src={image}
                                            className="w-100"
                                            alt={`${year} - ${title}`}
                                            width={1000}
                                            height={1000}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="barbero-wm barbero-abs-center">{watermark}</div>
        </section>
    );
}
