import { BarberoPageIntro } from '../../components/common/PageIntro';
import { BarberoTeamSection } from '../../components/sections/TeamSection';
import { barberoTeamIntro } from '../../data/team';

export function BarberoTeamPage() {
    return (
        <>
            <BarberoPageIntro {...barberoTeamIntro} />
            <BarberoTeamSection />
        </>
    );
}
