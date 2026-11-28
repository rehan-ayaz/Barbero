import { getBarberoRoute } from '../../routes/routes';
import './PageIntro.css';

export function BarberoPageIntro({ label, title, background, breadcrumb = title, article = false }) {
    const headingSize = article ? ' barbero-hs-2' : ' barbero-fs-72 barbero-fs-xs-10vw';

    return (
        <section
            id="section-intro"
            className={'p-0 text-light barbero-section-dark barbero-relative' + (background ? ' jarallax' : '')}
        >
            {background && (
                <img
                    src={background}
                    className="jarallax-img"
                    alt=""
                    width={2000}
                    height={1121}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                />
            )}
            <div className="container barbero-relative barbero-z-2">
                <div className="row g-4 justify-content-center text-center">
                    <div className={article ? 'col-lg-10' : 'col-lg-6'}>
                        <div className="barbero-spacer-double" />
                        <div className="barbero-spacer-double" />
                        <div className="barbero-subtitle wow fadeInUp" data-wow-delay="0s">
                            {label}
                        </div>
                        <h1 className={'barbero-lh-1-2' + headingSize + ' wow fadeInUp'} data-wow-delay=".15s">
                            {title}
                        </h1>
                        <ul className="barbero-crumb wow fadeInUp" data-wow-delay=".3s">
                            <li>
                                <a href={getBarberoRoute('home').path}>Home</a>
                            </li>
                            {article && (
                                <li>
                                    <a href={getBarberoRoute('blog').path}>Blog</a>
                                </li>
                            )}
                            <li className="barbero-menu-item--active" aria-current="page">
                                {breadcrumb}
                            </li>
                        </ul>
                        <div className="barbero-spacer-double" />
                    </div>
                </div>
            </div>
            <div className="barbero-sw-overlay barbero-op-8" />
            <div className="barbero-gradient-edge-start" />
            <div className="barbero-gradient-edge-bottom" />
        </section>
    );
}
