(() => {
    function barberoAnimateFixedSection() {
        const fixed = document.querySelector(".barbero-fixed-content");
        if (!fixed || !window.gsap) return;
        window.gsap.killTweensOf(fixed);
        window.gsap.set(fixed, { clearProps: "all" });
    }

    function barberoAnimateReviews() {
        const section = document.querySelector(".barbero-section-testimonials");
        const track = document.querySelector(".barbero-testimonials-track");
        if (section && track) {
            const getScrollAmount = () => {
                return track.scrollWidth - window.innerWidth;
            };
            gsap.to(track, {
                x: () => -getScrollAmount(),
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${getScrollAmount()}`,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                    markers: false
                }
            });
            gsap.to(track, {
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: () => {
                        return `top+=${getScrollAmount() * 0.75} top`;
                    },
                    end: () => {
                        return `top+=${getScrollAmount()} top`;
                    },
                    scrub: true,
                    invalidateOnRefresh: true
                }
            });
        }
    }

    window.barberoInitScrollAnimations = () => {
        window.gsap.registerPlugin(window.ScrollTrigger);
        barberoAnimateFixedSection();
        barberoAnimateReviews();
        if (document.readyState === "complete") window.ScrollTrigger.refresh();
        else window.addEventListener("load", () => window.ScrollTrigger.refresh(), { once: true });
    };
})();
