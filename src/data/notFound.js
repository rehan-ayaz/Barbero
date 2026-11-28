import notFoundBackground from '../assets/images/background/3.webp';
import { getBarberoRoute } from '../routes/routes';

export const barberoNotFoundContent = {
    code: '404',
    subtitle: 'Error 404',
    title: 'Page Not Found',
    description:
        'The page you are looking for could not be found. It may have been moved, renamed, or is no longer available.',
    background: notFoundBackground,
    primaryAction: {
        label: 'Back to Home',
        href: getBarberoRoute('home').path,
    },
    secondaryAction: {
        label: 'Book Now',
        href: getBarberoRoute('booking').path,
    },
    quickLinks: ['services', 'team', 'gallery', 'reviews'].map((id) => {
        const route = getBarberoRoute(id);
        return { id: route.id, label: route.label, href: route.path };
    }),
};
