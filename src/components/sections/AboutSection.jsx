import { barberoAboutContent } from '../../data/about';

export function BarberoAboutSection({ home = false }) {
    const { subtitle, title, description, image, circleText, logoIcon } = barberoAboutContent;
    const sectionClass = home ? 'pb-0 barbero-relative' : 'barbero-relative';

    return (
        <section id="section-about" className={sectionClass} aria-label="section">
            <div className="container">
                <div className="row g-4 gx-5 justify-content-between">
                    <div className="col-lg-6 wow fadeInUp" data-wow-duration="1.2s">
                        <div className="barbero-relative overflow-hidden wow zoomIn" data-wow-duration="1.2s">
                            <img
                                src={image}
                                className="barbero-relative barbero-z-2 rounded-1 w-100 wow barbero-scale-in"
                                data-wow-duration="1.2s"
                                alt="Barber styling a client inside the Barbero studio"
                                width={1000}
                                height={1350}
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="h-100 barbero-relative">
                            <div className="barbero-spacer-double barbero-sm-hide" />
                            <div className="barbero-subtitle wow fadeInUp" data-wow-delay=".2s" data-wow-duration=".7s">
                                {subtitle}
                            </div>
                            <h2 className="barbero-split" data-wow-delay=".35s" data-wow-duration=".7s">
                                {title}
                            </h2>
                            <p className="wow fadeInUp" data-wow-delay=".5s" data-wow-duration=".7s">
                                {description}
                            </p>
                            <div
                                className="barbero-abs bottom-0 end-0 wow zoomIn"
                                data-wow-delay=".7s"
                                data-wow-duration=".8s"
                            >
                                <div
                                    className="barbero-text-circle barbero-abs-middle ms-lg-5 barbero-sm-hide"
                                    data-text={circleText}
                                />
                                <div className="barbero-abs barbero-abs-centered ms-4 barbero-sm-hide">
                                    <img
                                        src={logoIcon}
                                        className="barbero-w-100px"
                                        alt=""
                                        width={100}
                                        height={100}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
