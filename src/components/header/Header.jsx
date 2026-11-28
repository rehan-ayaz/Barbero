import { barberoBrand } from '../../data/site';
import { barberoNavigation, getBarberoRoute } from '../../routes/routes';
import './Header.css';

export function BarberoHeader({ activePage }) {
    return (
        <header className="barbero-header barbero-transparent px-lg-5 px-4">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12">
                        <div className="barbero-flex">
                            <div className="barbero-flex-column">
                                <div id="logo">
                                    <a href={getBarberoRoute('home').path}>
                                        <img
                                            src={barberoBrand.logoWhite}
                                            className="barbero-logo-main"
                                            alt={barberoBrand.logoAlt}
                                        />
                                        <img
                                            src={barberoBrand.logoWhite}
                                            className="barbero-logo-scroll"
                                            alt={barberoBrand.logoAlt}
                                        />
                                        <img
                                            src={barberoBrand.logoWhite}
                                            className="barbero-logo-mobile"
                                            alt={barberoBrand.logoAlt}
                                        />
                                    </a>
                                </div>
                            </div>
                            <div className="barbero-flex-column barbero-header-col-mid">
                                <ul id="mainmenu" aria-label="Main navigation">
                                    {barberoNavigation.map(({ id, path, label }) => {
                                        const current = id === activePage;
                                        return (
                                            <li key={id}>
                                                <a
                                                    className={
                                                        current
                                                            ? 'barbero-menu-item barbero-menu-item--active'
                                                            : 'barbero-menu-item'
                                                    }
                                                    aria-current={current ? 'page' : undefined}
                                                    href={path}
                                                >
                                                    {label}
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                            <div className="barbero-flex-column d-lg-none">
                                <div className="barbero-menu-side-area">
                                    <span
                                        id="menu-btn"
                                        role="button"
                                        tabIndex={0}
                                        aria-label="Toggle navigation"
                                        aria-controls="mainmenu"
                                        aria-expanded="false"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
