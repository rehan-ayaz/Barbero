import bookingIntroBackground from '../assets/images/background/2.webp';

export const barberoBookingIntro = {
    label: 'Your Next Cut',
    title: 'Booking Now',
    background: bookingIntroBackground,
};

export const barberoBookingHeading = {
    subtitle: 'Reservation',
    title: 'Book an Appointment',
    description: 'Reserve your chair today for expert grooming and timeless style tailored to you.',
};

export const barberoBookingServices = [
    'Classic Haircut',
    'Skin Fade',
    'Beard Trim',
    'Hair Wash & Styling',
    'Hot Towel Shave',
    'Kids Haircut',
];

export const barberoOpeningHours = [
    { day: 'Monday', hours: '09:00 AM – 08:00 PM', delay: '.2s' },
    { day: 'Tuesday', hours: '09:00 AM – 08:00 PM', delay: '.3s' },
    { day: 'Wednesday', hours: '09:00 AM – 08:00 PM', delay: '.4s' },
    { day: 'Thursday', hours: '09:00 AM – 08:00 PM', delay: '.5s' },
    { day: 'Friday', hours: '09:00 AM – 09:00 PM', delay: '.6s' },
    { day: 'Saturday', hours: '08:00 AM – 09:00 PM', delay: '.7s' },
    { day: 'Sunday', hours: 'Closed', delay: '.8s', closed: true },
];

export const barberoBookingMessages = {
    action: '#',
    submitLabel: 'Book Appointment',
    successMessage: 'Thank you. Your appointment request has been received. We look forward to welcoming you at Barbero.',
    errorMessage: 'Please complete all required fields and provide a valid email address and phone number.',
};
