import logoIcon from '../assets/icons/logo-icon.webp';
import logoWhite from '../assets/icons/logo-white.webp';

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
    copyright: 'Copyright © 2026 Barbero by Designesia. All Rights Reserved.',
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
