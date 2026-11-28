import signatureImage from '../assets/images/misc/signature.webp';
import pinImage from '../assets/images/misc/pin.webp';
import locationBackground from '../assets/images/background/2.webp';
import { getBarberoRoute } from '../routes/routes';

export const barberoHeroData = {
    videoSrc: 'mp4:/video/1.mp4',
    quote: 'We craft precision haircuts, signature beard grooming, and refined styling that elevate your confidence through expert craftsmanship and timeless barbering tradition.',
    signatureImage,
    founderName: 'Samuel Barbero',
    founderRole: 'Founder & Master Barber',
    headlines: ['Classic Haircuts', 'Beard Trim', 'Skin Fade', 'Kids Haircuts'],
    ctaLabel: 'Book Now',
    ctaHref: getBarberoRoute('booking').path,
};

export const barberoLocationData = {
    pinImage,
    pinAlt: 'Location Pin',
    title: 'Our Location',
    background: locationBackground,
};

export const barberoMarqueeItems = [
    'Sharp Cuts',
    'Clean Fades',
    'Classic Shaves',
    'Beard Styling',
    'Luxury Grooming',
    'Modern Barber',
];
