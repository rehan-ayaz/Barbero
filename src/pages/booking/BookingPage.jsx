import { BarberoPageIntro } from '../../components/common/PageIntro';
import { BarberoBookingSection } from '../../components/sections/BookingSection';
import { barberoBookingIntro } from '../../data/booking';

export function BarberoBookingPage() {
    return (
        <>
            <BarberoPageIntro {...barberoBookingIntro} />
            <BarberoBookingSection />
        </>
    );
}
