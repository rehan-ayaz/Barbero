import { barberoBrand, barberoContact, barberoFooterSocials } from '../../data/site';
import { barberoNavigation } from '../../routes/routes';
import { BarberoContactDetails } from '../common/ContactDetails';
import { BarberoSocialLinks } from '../common/SocialLinks';
import './Footer.css';

export function BarberoFooter() {
    return (
        <footer className="barbero-footer">
            <div className="container">
                <div className="row g-4 align-items-center text-center">
                    <div className="col-lg-12">
                        <img
                            src={barberoBrand.logoWhite}
                            className="barbero-logo-footer"
                            alt={barberoBrand.logoAlt}
                            loading="eager"
                        />
                        <br />
                        <div className="text-center">
                            <div className="barbero-fs-20">
                                <BarberoContactDetails variant="footer" />
                            </div>
                        </div>
                    </div>
                    <div className="barbero-spacer-single" />
                    <div className="col-lg-12">
                        <ul className="list-inline">
                            {barberoNavigation.map(({ id, path, label, footerLabel }) => (
                                <li className="list-inline-item" key={id}>
                                    <a href={path}>{footerLabel ?? label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="col-lg-12">
                        <BarberoSocialLinks items={barberoFooterSocials} />
                    </div>
                </div>
            </div>
            <div className="barbero-subfooter">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center">{barberoContact.copyright}</div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
