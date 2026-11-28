import logoIcon from '../assets/icons/logo-icon.webp';
import logoWhite from '../assets/icons/logo-white.webp';
import { getBarberoRoute } from '../routes/routes';
import { barberoGalleryDimensions, barberoGalleryImages } from './gallery';
import { barberoServices } from './services';

export const barberoBrand = {
    name: 'Barbero',
    logoAlt: 'Barbero Logo',
    logoWhite,
    logoIcon,
};

export const barberoContact = {
    addressLines: [
        'Office 210, Al Barsha Business Centre,',
        'Al Barsha 1, Dubai,',
        'United Arab Emirates.',
    ],
    email: 'hello@barbero.com',
    emailHref: 'mailto:hello@barbero.com',
    copyright: '© 2026 BARBERO. All Rights Reserved.',
    credit: {
        prefix: 'Designed & Developed by',
        name: 'Algofort',
        href: 'https://algofort.com/',
    },
};

export const barberoSocialUrls = {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    x: 'https://x.com/',
    youtube: 'https://www.youtube.com/',
};

export const barberoFooterSocials = [
    { label: 'Facebook', icon: 'fa-brands fa-facebook-f', href: barberoSocialUrls.facebook },
    { label: 'Instagram', icon: 'fa-brands fa-instagram', href: barberoSocialUrls.instagram },
    { label: 'X', icon: 'fa-brands fa-x-twitter', href: barberoSocialUrls.x },
    { label: 'YouTube', icon: 'fa-brands fa-youtube', href: barberoSocialUrls.youtube },
];

export const barberoFooterContent = {
    tagline: 'Barbero was founded in 1998 with one mission: precision cuts and honest barbering.',
    aboutLabel: 'Read More',
    aboutHref: getBarberoRoute('about').path,
    servicesHeading: 'Popular Services',
    servicesLinks: [
        ...barberoServices.map(({ title }) => ({
            label: title,
            href: getBarberoRoute('services').path,
        })),
        { label: 'Book Appointment', href: getBarberoRoute('booking').path },
        { label: 'Hair Care Blog', href: getBarberoRoute('blog').path },
    ],
    galleryHeading: 'Studio Gallery',
    galleryHref: getBarberoRoute('gallery').path,
    galleryPhotos: [
        ...barberoGalleryImages.map((src, index) => ({
            src,
            alt: `Barbero signature style ${index + 1}`,
            width: barberoGalleryDimensions[index]?.[0] ?? 1920,
            height: barberoGalleryDimensions[index]?.[1] ?? 1280,
        })),
        ...barberoServices.slice(0, 4).map(({ image, title }) => ({
            src: image,
            alt: title,
            width: 1080,
            height: 1080,
        })),
    ],
    offersHeading: 'Get Offers',
    offersDescription: 'Write your email to receive seasonal studio updates, grooming tips, and member offers.',
    newsletterLabel: 'Newsletters',
    newsletterPlaceholder: 'Email Address *',
    subscribeLabel: 'Subscribe',
    newsletterSuccess: 'Thank you for subscribing! You will receive our latest offers and studio updates soon.',
    newsletterError: 'Please enter a valid email address.',
};
