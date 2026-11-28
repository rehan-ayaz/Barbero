import servicesIntroBackground from '../assets/images/background/7.webp';
import service1 from '../assets/images/services/1.webp';
import service2 from '../assets/images/services/2.webp';
import service3 from '../assets/images/services/3.webp';
import service4 from '../assets/images/services/4.webp';
import service5 from '../assets/images/services/5.webp';
import service6 from '../assets/images/services/6.webp';

export const barberoServicesIntro = {
    label: 'What We Do',
    title: 'Services',
    background: servicesIntroBackground,
};

export const barberoServicesHeading = {
    subtitle: 'Discover',
    title: 'Our Services',
    description:
        'Experience premium barbering with precision haircuts, beard grooming, and classic shaves, crafted to keep you looking sharp every visit.',
};

export const barberoServices = [
    {
        id: 'classic-haircut',
        delay: '0s',
        number: '01',
        title: 'Classic Haircut',
        price: '$30',
        description:
            'Precision haircut tailored to your face shape and style, finished with clean detailing for a polished look.',
        image: service1,
    },
    {
        id: 'beard-trim',
        delay: '.15s',
        number: '02',
        title: 'Beard Trim',
        price: '$20',
        description: 'Expert beard shaping and trimming to enhance your facial features with a sharp, refined finish.',
        image: service2,
    },
    {
        id: 'skin-fade',
        delay: '.30s',
        number: '03',
        title: 'Skin Fade',
        price: '$35',
        description:
            'Clean skin fade blended with precision techniques for a modern, sharp, and long-lasting appearance.',
        image: service3,
    },
    {
        id: 'hot-towel-shave',
        delay: '.45s',
        number: '04',
        title: 'Hot Towel Shave',
        price: '$25',
        description:
            'Traditional hot towel shave with premium products for an incredibly smooth, refreshing, and relaxing finish.',
        image: service4,
    },
    {
        id: 'hair-beard-combo',
        delay: '.60s',
        number: '05',
        title: 'Hair & Beard Combo',
        price: '$45',
        description:
            'Complete grooming package combining a precision haircut and expert beard styling for a flawless look.',
        image: service5,
    },
    {
        id: 'kids-haircut',
        delay: '.75s',
        number: '06',
        title: 'Kids Haircut',
        price: '$25',
        description:
            'Friendly haircut experience designed to keep young gentlemen comfortable while looking their very best.',
        image: service6,
    },
];
