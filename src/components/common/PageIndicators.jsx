import './PageIndicators.css';

export function BarberoPageIndicators() {
    return (
        <>
            <div id="top" />
            <div className="barbero-float-text barbero-show-on-scroll">
                <span>
                    <a href="#top">Scroll to Top</a>
                </span>
            </div>
            <div className="barbero-scrollbar-v barbero-show-on-scroll" aria-hidden="true" />
            <div id="de-loader" aria-hidden="true" />
        </>
    );
}
