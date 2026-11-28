import { barberoLocationData } from '../../../data/home';
import { BarberoContactDetails } from '../../../components/common/ContactDetails';

export function BarberoLocationSection() {
    const { pinImage, pinAlt, title, background } = barberoLocationData;

    return (
        <section className="jarallax barbero-mh-1000 p-0 barbero-relative overflow-hidden" data-speed="-0.2">
            <div className="barbero-sw-overlay barbero-op-4" />
            <div className="barbero-gradient-edge-top" />
            <div className="barbero-gradient-edge-bottom" />
            <div className="barbero-fixed-content-wrapper">
                <div className="barbero-fixed-content">
                    <div className="container">
                        <div className="row g-4 justify-content-center">
                            <div className="col-lg-4 col-md-6">
                                <div className="text-center">
                                    <div className="barbero-fs-20">
                                        <img
                                            src={pinImage}
                                            className="barbero-w-200px mb-4"
                                            alt={pinAlt}
                                            width={200}
                                            height={200}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        <h2 className="mb-3">{title}</h2>
                                        <BarberoContactDetails variant="location" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <img src={background} className="jarallax-img" alt="" width={2000} height={1121} loading="lazy" decoding="async" />
        </section>
    );
}
