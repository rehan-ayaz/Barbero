import { barberoTeam, barberoTeamHeading, barberoTeamSocials } from '../../data/team';
import { BarberoSectionHeading } from '../common/SectionHeading';
import { BarberoSocialLinks } from '../common/SocialLinks';

function BarberoTeamCard({ delay, title, position, hoverImage, image }) {
    return (
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={delay}>
            <div className="barbero-hover rounded-1 barbero-relative overflow-hidden text-light">
                <div className="barbero-abs barbero-p-40 bottom-0 barbero-z-3 w-100 text-center">
                    <h2 className="barbero-fs-96 mb-0 lh-1">{title}</h2>
                    <div className="barbero-id-color">{position}</div>
                    <BarberoSocialLinks
                        items={barberoTeamSocials}
                        className="barbero-social-icons barbero-hover-mh-60"
                        iconClassName="barbero-bg-color text-light barbero-bg-hover-2 barbero-text-hover-white"
                    />
                </div>
                <img
                    src={hoverImage}
                    className="barbero-abs w-100 h-100 barbero-bg-dark-1 barbero-z-1 barbero-hover-op-1"
                    alt=""
                    width={1122}
                    height={1402}
                    loading="lazy"
                    decoding="async"
                />
                <img
                    src={image}
                    className="w-100"
                    alt={`${title} - ${position}`}
                    width={1122}
                    height={1402}
                    loading="lazy"
                    decoding="async"
                />
                <div className="barbero-gradient-edge-bottom h-50" />
            </div>
        </div>
    );
}

export function BarberoTeamSection({ home = false, about = false }) {
    const sectionClass = about ? 'pb-0' : undefined;

    return (
        <section id="section-team" className={sectionClass}>
            <div className="container">
                {(home || about) && (
                    <>
                        <BarberoSectionHeading {...barberoTeamHeading} />
                        <div className="barbero-spacer-20" />
                    </>
                )}
                <div className="row g-4">
                    {barberoTeam.map((member) => (
                        <BarberoTeamCard key={member.id} {...member} />
                    ))}
                </div>
            </div>
        </section>
    );
}
