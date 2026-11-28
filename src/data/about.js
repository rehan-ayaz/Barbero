import founderPortrait from '../assets/images/misc/p1.webp';
import logoIcon from '../assets/icons/logo-icon.webp';
import aboutIntroBackground from '../assets/images/background/3.webp';
import timelineBackground from '../assets/images/background/2.webp';
import timeline1998 from '../assets/images/misc/s1.webp';
import timeline2005 from '../assets/images/misc/s2.webp';
import timeline2015 from '../assets/images/misc/s3.webp';
import timeline2026 from '../assets/images/misc/s4.webp';

export const barberoAboutIntro = {
    label: 'Since 1998',
    title: 'About Us',
    background: aboutIntroBackground,
};

export const barberoAboutContent = {
    subtitle: 'About Us',
    title: 'Crafting Timeless Styles, Building Confidence',
    description:
        'Our skilled barbers combine classic techniques with modern trends to deliver clean cuts, precision fades, and perfectly groomed beards. Every appointment is tailored to your style, ensuring exceptional service, premium care, and a relaxing atmosphere where you always leave looking sharp and feeling your absolute best.',
    image: founderPortrait,
    circleText: 'CRAFTED FOR MODERN GENTLEMEN ',
    logoIcon,
};

export const barberoTimelineData = {
    background: timelineBackground,
    watermark: 'our history',
    milestones: [
        {
            year: '1998',
            title: 'First Chair',
            description:
                'It all started with a single chair, a pair of sharp scissors, and a passion for timeless barbering. From the very beginning, our focus was simple: great cuts, honest craft, and a welcoming experience.',
            image: timeline1998,
        },
        {
            year: '2005',
            title: 'The First Studio',
            description:
                'Seven years later, Barbero opened its first dedicated studio. A place where traditional barbering met a refined atmosphere, bringing craftsmanship, conversation, and community together.',
            image: timeline2005,
        },
        {
            year: '2015',
            title: 'A New Generation',
            description:
                'New barbers joined the journey, bringing fresh ideas and contemporary techniques while keeping the traditions that defined Barbero at the heart of every cut.',
            image: timeline2015,
        },
        {
            year: '2026',
            title: 'Barbero Today',
            description:
                'Today, Barbero continues to evolve without losing sight of where it began. Classic techniques, modern style, and attention to every detail remain at the core of what we do.',
            image: timeline2026,
        },
    ],
};
