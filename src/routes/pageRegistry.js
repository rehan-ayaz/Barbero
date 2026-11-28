import { BarberoHomePage } from '../pages/home/HomePage';
import { BarberoAboutPage } from '../pages/about/AboutPage';
import { BarberoServicesPage } from '../pages/services/ServicesPage';
import { BarberoReviewsPage } from '../pages/reviews/ReviewsPage';
import { BarberoTeamPage } from '../pages/team/TeamPage';
import { BarberoGalleryPage } from '../pages/gallery/GalleryPage';
import { BarberoBookingPage } from '../pages/booking/BookingPage';
import { BarberoBlogPage } from '../pages/blog/BlogPage';
import { BarberoArticlePage } from '../pages/blog/ArticlePage';
import { BarberoNotFoundPage } from '../pages/not-found/NotFoundPage';

export const barberoPageRegistry = {
    home: BarberoHomePage,
    about: BarberoAboutPage,
    services: BarberoServicesPage,
    reviews: BarberoReviewsPage,
    team: BarberoTeamPage,
    gallery: BarberoGalleryPage,
    booking: BarberoBookingPage,
    blog: BarberoBlogPage,
    article: BarberoArticlePage,
    notFound: BarberoNotFoundPage,
};
