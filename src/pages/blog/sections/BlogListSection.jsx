import { barberoBlogPosts, barberoPaginationPages } from '../../../data/blog';
import { getBarberoRoute } from '../../../routes/routes';

const blogPath = getBarberoRoute('blog').path;

function BarberoBlogCard({ day, month, image, category, title, href }) {
    return (
        <div className="col-lg-6">
            <a href={href} className="d-block barbero-hover barbero-relative overflow-hidden text-light">
                <div className="barbero-relative">
                    <div className="barbero-abs end-0 barbero-z-2 barbero-bg-blur text-white p-3 pb-2 m-4 text-center barbero-fw-600">
                        <div className="barbero-fs-32 mb-0 lh-1">{day}</div>
                        <span>{month}</span>
                    </div>
                </div>
                <img
                    src={image}
                    className="w-100 barbero-hover-scale-1-1"
                    alt={title}
                    width={1254}
                    height={1254}
                    loading="lazy"
                    decoding="async"
                />
                <div className="barbero-absolute start-0 bottom-0 barbero-p-40 barbero-z-2 col-lg-10">
                    <div className="barbero-bg-color rounded-1 p-0 px-2 d-inline-block mb-3">{category}</div>
                    <h3>{title}</h3>
                </div>
                <div className="barbero-gradient-edge-bottom barbero-h-70" />
            </a>
        </div>
    );
}

function BarberoBlogPagination() {
    const handleDisabledClick = (event) => event.preventDefault();

    return (
        <div className="col-lg-12 pt-4 text-center">
            <div className="d-inline-block">
                <nav aria-label="Blog pagination">
                    <ul className="pagination">
                        <li className="page-item">
                            <a
                                className="page-link"
                                href={blogPath}
                                aria-disabled="true"
                                aria-label="Previous"
                                onClick={handleDisabledClick}
                            >
                                <span aria-hidden="true">
                                    <i className="fa-solid fa-chevron-left" />
                                </span>
                            </a>
                        </li>
                        {barberoPaginationPages.map((pageNumber) => {
                            const active = pageNumber === 1;
                            return (
                                <li
                                    key={pageNumber}
                                    className={active ? 'page-item active' : 'page-item'}
                                    aria-current={active ? 'page' : undefined}
                                >
                                    <a
                                        className="page-link"
                                        href={blogPath}
                                        aria-disabled={active ? undefined : 'true'}
                                        onClick={active ? undefined : handleDisabledClick}
                                    >
                                        {pageNumber}
                                    </a>
                                </li>
                            );
                        })}
                        <li className="page-item">
                            <a
                                className="page-link"
                                href={blogPath}
                                aria-disabled="true"
                                aria-label="Next"
                                onClick={handleDisabledClick}
                            >
                                <span aria-hidden="true">
                                    <i className="fa-solid fa-chevron-right" />
                                </span>
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    );
}

export function BarberoBlogListSection() {
    return (
        <section>
            <div className="container">
                <div className="row g-4">
                    {barberoBlogPosts.map((post) => (
                        <BarberoBlogCard key={post.id} {...post} />
                    ))}
                    <BarberoBlogPagination />
                </div>
            </div>
        </section>
    );
}
