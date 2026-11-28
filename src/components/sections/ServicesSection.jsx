import { barberoServices, barberoServicesHeading } from '../../data/services';
import { BarberoSectionHeading } from '../common/SectionHeading';

function BarberoServiceCard({ delay, number, title, price, description, image }) {
    return (
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={delay}>
            <div className="barbero-hover rounded-1 barbero-relative overflow-hidden text-light">
                <div className="barbero-abs barbero-p-40 pb-4 bottom-0 barbero-z-3">
                    <div className="barbero-hs-2 mb-0 barbero-id-color">{number}</div>
                    <h3 className="mb-0">{title}</h3>
                    <p className="mb-0">{price}</p>
                    <p className="barbero-hover-mh-100">{description}</p>
                </div>
                <div className="barbero-hover-op-05 bg-dark barbero-abs w-100 h-100 top-0 start-0 barbero-z-2" />
                <img
                    src={image}
                    className="w-100 barbero-hover-scale-1-2"
                    alt={title}
                    width={1080}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                />
                <div className="barbero-gradient-edge-bottom barbero-op-8 h-50" />
            </div>
        </div>
    );
}

export function BarberoServicesSection({ home = false }) {
    return (
        <section id="section-services">
            <div className="container">
                {home && (
                    <>
                        <BarberoSectionHeading {...barberoServicesHeading} />
                        <div className="barbero-spacer-20" />
                    </>
                )}
                <div className="row g-4">
                    {barberoServices.map((service) => (
                        <BarberoServiceCard key={service.id} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
