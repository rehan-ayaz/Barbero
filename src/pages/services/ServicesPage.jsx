import { BarberoPageIntro } from '../../components/common/PageIntro';
import { BarberoServicesSection } from '../../components/sections/ServicesSection';
import { barberoServicesIntro } from '../../data/services';

export function BarberoServicesPage() {
    return (
        <>
            <BarberoPageIntro {...barberoServicesIntro} />
            <BarberoServicesSection />
        </>
    );
}
