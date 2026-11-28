import { BarberoPageIntro } from '../../components/common/PageIntro';
import { BarberoAboutSection } from '../../components/sections/AboutSection';
import { BarberoTeamSection } from '../../components/sections/TeamSection';
import { barberoAboutIntro } from '../../data/about';
import { BarberoTimelineSection } from './sections/TimelineSection';

export function BarberoAboutPage() {
    return (
        <>
            <BarberoPageIntro {...barberoAboutIntro} />
            <BarberoAboutSection />
            <BarberoTimelineSection />
            <BarberoTeamSection about />
        </>
    );
}
