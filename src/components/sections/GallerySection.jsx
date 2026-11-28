import { barberoGalleryDimensions, barberoGalleryHeading, barberoGalleryImages } from '../../data/gallery';
import { BarberoSectionHeading } from '../common/SectionHeading';

function BarberoGalleryCard({ image, index }) {
    const label = `Barbero signature grooming style ${index + 1}`;
    const [width, height] = barberoGalleryDimensions[index] ?? [1920, 1280];
    return (
        <div className="col-md-4 col-sm-6 col-12 barbero-item">
            <a href={image} className="barbero-image-popup d-block barbero-hover" aria-label={`View ${label}`}>
                <div className="barbero-relative overflow-hidden rounded-1">
                    <div className="barbero-absolute start-0 w-100 barbero-hover-op-1 p-5 barbero-abs-middle barbero-z-2 text-center text-white barbero-z-3">
                        View
                    </div>
                    <div className="barbero-absolute start-0 w-100 h-100 barbero-overlay-black-5 barbero-hover-op-1 barbero-z-2" />
                    <div className="barbero-relative overflow-hidden wow zoomIn" data-wow-duration="1.2s">
                        <img
                            src={image}
                            className="w-100 wow barbero-scale-in"
                            data-wow-duration="1.2s"
                            alt={label}
                            width={width}
                            height={height}
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                </div>
            </a>
        </div>
    );
}

export function BarberoGallerySection({ home = false }) {
    const sectionClass = home ? 'pb-0' : undefined;

    return (
        <section id="section-gallery" className={sectionClass}>
            <div className="container">
                {home && (
                    <>
                        <BarberoSectionHeading
                            {...barberoGalleryHeading}
                            rowClassName="row g-4"
                            colClassName="col-lg-6 offset-lg-3 text-center"
                            subtitleClassName="barbero-subtitle wow fadeInUp mb-3"
                            subtitleDelay={undefined}
                            titleDelay=".2s"
                            descriptionDelay={undefined}
                        />
                        <div className="barbero-spacer-20" />
                    </>
                )}
                <div id="gallery" className="row g-4 wow fadeIn" data-wow-delay=".3s">
                    {barberoGalleryImages.map((image, index) => (
                        <BarberoGalleryCard key={image} image={image} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
