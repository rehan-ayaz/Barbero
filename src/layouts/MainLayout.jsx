import { BarberoHeader } from '../components/header/Header';
import { BarberoFooter } from '../components/footer/Footer';
import { BarberoPageIndicators } from '../components/common/PageIndicators';

/**
 * Shared site shell wrapping header, main content with scroll indicators, and footer.
 */
export function BarberoMainLayout({ activePage, children }) {
    return (
        <>
            <BarberoHeader activePage={activePage} />
            <main>
                <BarberoPageIndicators />
                {children}
            </main>
            <BarberoFooter />
        </>
    );
}
