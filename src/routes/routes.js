export const barberoRoutes = [
    { id: 'home', path: '/', file: 'index.html', label: 'Home', motion: true },
    { id: 'about', path: '/about/', file: 'about/index.html', label: 'About Us', footerLabel: 'About', motion: true },
    { id: 'services', path: '/services/', file: 'services/index.html', label: 'Services' },
    { id: 'reviews', path: '/reviews/', file: 'reviews/index.html', label: 'Reviews' },
    { id: 'team', path: '/team/', file: 'team/index.html', label: 'Team' },
    { id: 'gallery', path: '/gallery/', file: 'gallery/index.html', label: 'Gallery' },
    { id: 'booking', path: '/booking/', file: 'booking/index.html', label: 'Booking' },
    { id: 'blog', path: '/blog/', file: 'blog/index.html', label: 'Blog' },
    { id: 'article', path: '/blog-single/', file: 'blog-single/index.html', label: 'Hair Care', parent: 'blog' },
    { id: 'notFound', path: '/404.html', file: '404.html', label: 'Page Not Found', hidden: true },
];

export const barberoNavigation = barberoRoutes.filter((route) => !route.parent && !route.hidden);

export function getBarberoRoute(pageId) {
    return barberoRoutes.find((entry) => entry.id === pageId) ?? barberoRoutes[0];
}

export const barberoRedirects = Object.fromEntries(
    barberoRoutes.flatMap(({ id, path, hidden }) => {
        if (hidden) return [];
        if (id === 'home') return [['/index.html', path]];
        const slug = path.slice(0, -1);
        return [
            [slug, path],
            [`${slug}.html`, path],
        ];
    })
);
