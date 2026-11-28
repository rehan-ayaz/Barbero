import { barberoHeroData } from '../../../data/home';

export function BarberoHeroSection() {
    const { videoSrc, quote, signatureImage, founderName, founderRole, headlines, ctaLabel, ctaHref } =
        barberoHeroData;

    return (
        <section
            id="section-intro"
            className="barbero-hero p-0 jarallax"
            aria-label="section"
            data-video-src={videoSrc}
        >
            <div className="barbero-v-center">
                <div className="container barbero-relative barbero-z-2">
                    <div className="row g-4">
                        <div className="col-md-4 wow fadeInUp" data-wow-duration=".8s">
                            <div className="border-start barbero-color ps-5">
                                <p className="mb-4 wow fadeInUp" data-wow-delay=".1s">
                                    {quote}
                                </p>
                                <img
                                    src={signatureImage}
                                    className="w-100 wow fadeInUp"
                                    data-wow-delay=".2s"
                                    alt=""
                                    width={840}
                                    height={109}
                                    loading="eager"
                                    decoding="async"
                                    fetchPriority="high"
                                />
                                <h4 className="mb-0 wow fadeInUp" data-wow-delay=".3s">
                                    {founderName}
                                </h4>
                                <small className="barbero-op-6 wow fadeInUp" data-wow-delay=".4s">
                                    {founderRole}
                                </small>
                            </div>
                            <div className="barbero-spacer-double barbero-sm-hide" />
                        </div>
                    </div>
                </div>
                <div className="barbero-abs barbero-w-80 barbero-abs-center barbero-bottom-10 barbero-z-2 w-100">
                    <div className="container">
                        <div className="row g-4 align-items-end">
                            <div className="col-lg-10 wow fadeInUp" data-wow-delay=".2s" data-wow-duration="1s">
                                <div className="owl-carousel barbero-hero-headlines">
                                    {headlines.map((headline) => (
                                        <h1 key={headline} className="barbero-fs-120 barbero-fs-sm-10vw">
                                            {headline}
                                        </h1>
                                    ))}
                                </div>
                            </div>
                            <div className="col-lg-2 wow fadeInUp" data-wow-delay=".45s" data-wow-duration=".8s">
                                <a href={ctaHref} className="barbero-btn-main barbero-fx-slide">
                                    <span>{ctaLabel}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="barbero-gradient-edge-bottom" />
        </section>
    );
}
