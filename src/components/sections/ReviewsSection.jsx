import { useRef, useState } from 'react';
import { barberoReviews, barberoReviewsBg } from '../../data/reviews';
import './ReviewsSection.css';

function BarberoReviewCard({ quote, image, person, service }) {
    return (
        <div className="barbero-reviews-slide">
            <div className="row justify-content-center">
                <div className="col-lg-9 col-md-10 px-lg-5 px-3">
                    <i className="barbero-fs-48 barbero-fs-sm-8vw mb-3 d-block icofont-quote-right barbero-id-color" />
                    <h3 className="mb-4 barbero-lh-1-4 barbero-fs-40 barbero-fs-sm-8vw">{quote}</h3>
                    <div className="border-bottom mb-4" />
                    <div className="d-flex align-items-center">
                        <img
                            className="barbero-w-90px barbero-circle me-3"
                            src={image}
                            alt={`${person} portrait`}
                            width={90}
                            height={90}
                            loading="eager"
                            decoding="async"
                            fetchPriority="low"
                        />
                        <div className="mt-2">
                            <div className="text-white barbero-fw-600">{person}</div>
                            <small>{service}</small>
                            <div className="barbero-rating barbero-xs-hide">
                                <span className="barbero-d-stars">
                                    {[0, 1, 2, 3, 4].map((star) => (
                                        <i key={star} className="fa-solid fa-star" />
                                    ))}
                                </span>{' '}
                                <span className="ms-2 text-white">5.0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function BarberoReviewsSection({ home = false }) {
    const shownReviews = home ? barberoReviews.slice(0, 4) : barberoReviews;
    const total = shownReviews.length;
    const [activeIndex, setActiveIndex] = useState(0);
    const touchStartX = useRef(null);

    const goPrev = () => setActiveIndex((current) => (current - 1 + total) % total);
    const goNext = () => setActiveIndex((current) => (current + 1) % total);

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goPrev();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            goNext();
        }
    };

    const handleTouchStart = (event) => {
        touchStartX.current = event.changedTouches[0]?.clientX ?? null;
    };

    const handleTouchEnd = (event) => {
        if (touchStartX.current === null) return;
        const deltaX = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (deltaX > 45) goPrev();
        else if (deltaX < -45) goNext();
    };

    return (
        <section
            id="section-reviews"
            className="barbero-reviews-section barbero-v-center barbero-relative"
            data-speed="0.2"
            aria-label="section"
            data-bgimage={`url(${barberoReviewsBg}) center`}
        >
            <div className="barbero-sw-overlay barbero-op-7" />
            <div className="barbero-gradient-edge-top" />
            <div className="barbero-gradient-edge-bottom" />
            <div className="container barbero-relative barbero-z-2">
                <div
                    className={home ? 'barbero-reviews-carousel wow fadeInUp' : 'barbero-reviews-carousel'}
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Client Testimonials"
                    tabIndex={0}
                    onKeyDown={handleKeyDown}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <div className="barbero-reviews-viewport">
                        <div
                            className="barbero-reviews-track"
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {shownReviews.map((review) => (
                                <BarberoReviewCard key={review.id} {...review} />
                            ))}
                        </div>
                    </div>

                    <div className="barbero-reviews-controls">
                        <button
                            type="button"
                            className="barbero-reviews-nav barbero-reviews-nav--prev"
                            aria-label="Previous review"
                            onClick={goPrev}
                        >
                            <i className="fa-solid fa-chevron-left" aria-hidden="true" />
                        </button>

                        <div className="barbero-reviews-pagination" role="tablist" aria-label="Review slides">
                            {shownReviews.map((review, index) => (
                                <button
                                    key={review.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={index === activeIndex}
                                    aria-label={`View review ${index + 1} of ${total}`}
                                    className={
                                        index === activeIndex
                                            ? 'barbero-reviews-dot barbero-reviews-dot--active'
                                            : 'barbero-reviews-dot'
                                    }
                                    onClick={() => setActiveIndex(index)}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            className="barbero-reviews-nav barbero-reviews-nav--next"
                            aria-label="Next review"
                            onClick={goNext}
                        >
                            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
