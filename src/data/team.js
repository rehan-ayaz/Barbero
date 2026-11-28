import teamIntroBackground from '../assets/images/background/10.webp';
import team1 from '../assets/images/team/1.webp';
import team1Hover from '../assets/images/team/1-hover.webp';
import team2 from '../assets/images/team/2.webp';
import team2Hover from '../assets/images/team/2-hover.webp';
import team3 from '../assets/images/team/3.webp';
import team3Hover from '../assets/images/team/3-hover.webp';
import { barberoSocialUrls } from './site';

export const barberoTeamIntro = {
    label: 'The Barbers',
    title: 'Our Team',
    background: teamIntroBackground,
};

export const barberoTeamHeading = {
    subtitle: 'Our Team',
    title: 'Meet Our Barbers',
    description:
        'Meet our talented barbers, dedicated to delivering precision haircuts, expert grooming, and personalized service for every gentleman.',
};

export const barberoTeamSocials = [
    { label: 'Facebook', icon: 'fa-brands fa-facebook-f', href: barberoSocialUrls.facebook },
    { label: 'X', icon: 'fa-brands fa-x-twitter', href: barberoSocialUrls.x },
    { label: 'Instagram', icon: 'fa-brands fa-instagram', href: barberoSocialUrls.instagram },
];

export const barberoTeam = [
    {
        id: 'sam',
        delay: '0s',
        title: 'Sam',
        position: 'Master Barber',
        hoverImage: team1Hover,
        image: team1,
    },
    {
        id: 'leo',
        delay: '.15s',
        title: 'Leo',
        position: 'Fade Specialist',
        hoverImage: team2Hover,
        image: team2,
    },
    {
        id: 'max',
        delay: '.30s',
        title: 'Max',
        position: 'Beard Grooming Expert',
        hoverImage: team3Hover,
        image: team3,
    },
];
