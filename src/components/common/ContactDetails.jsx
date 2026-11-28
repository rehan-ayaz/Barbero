import { Fragment } from 'react';
import { barberoContact } from '../../data/site';

/**
 * Renders the barbershop street address lines and contact email link.
 */
export function BarberoContactDetails({ variant = 'location' }) {
    const Wrapper = variant === 'footer' ? 'small' : 'p';

    return (
        <>
            <Wrapper className="mb-1">
                {barberoContact.addressLines.map((line, index) => (
                    <Fragment key={line}>
                        {index > 0 && <br />}
                        {index > 0 ? ` ${line}` : line}
                    </Fragment>
                ))}
            </Wrapper>
            {variant === 'footer' ? (
                <>
                    {' '}
                    <br />{' '}
                </>
            ) : null}
            <Wrapper className="mb-0">
                <a href={barberoContact.emailHref} className="text-light text-decoration-none">
                    <span className="barbero-id-color">{barberoContact.email}</span>
                </a>
            </Wrapper>
        </>
    );
}
