import { BarberoAboutSection } from '../../components/sections/AboutSection';
import { BarberoBookingSection } from '../../components/sections/BookingSection';
import { BarberoGallerySection } from '../../components/sections/GallerySection';
import { BarberoReviewsSection } from '../../components/sections/ReviewsSection';
import { BarberoServicesSection } from '../../components/sections/ServicesSection';
import { BarberoTeamSection } from '../../components/sections/TeamSection';
import { BarberoHeroSection } from './sections/HeroSection';
import { BarberoLocationSection } from './sections/LocationSection';
import { BarberoMarqueeSection } from './sections/MarqueeSection';

export function BarberoHomePage() {
    return (
        <>
            <BarberoHeroSection />
            <BarberoAboutSection home />
            <BarberoServicesSection home />
            <BarberoReviewsSection home />
            <BarberoTeamSection home />
            <BarberoLocationSection />
            <BarberoGallerySection home />
            <BarberoBookingSection home />
            <BarberoMarqueeSection />
        </>
    );
}
