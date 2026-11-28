import blogIntroBackground from '../assets/images/background/9.webp';
import articleIntroBackground from '../assets/images/background/6.webp';
import blog1 from '../assets/images/blog/s1.webp';
import blog2 from '../assets/images/blog/s2.webp';
import blog3 from '../assets/images/blog/s3.webp';
import blog4 from '../assets/images/blog/s4.webp';
import avatar1 from '../assets/images/testimonial/1.webp';
import avatar2 from '../assets/images/testimonial/2.webp';
import avatar3 from '../assets/images/testimonial/3.webp';
import avatar4 from '../assets/images/testimonial/4.webp';
import avatar5 from '../assets/images/testimonial/5.webp';
import { getBarberoRoute } from '../routes/routes';

const articlePermalink = getBarberoRoute('article').path;

export const barberoBlogIntro = {
    label: 'Latest',
    title: 'Blog',
    background: blogIntroBackground,
};

export const barberoArticleIntro = {
    label: 'Blog',
    title: 'How to Keep Your Hair Healthy, Strong, and Looking Its Best Every Day',
    background: articleIntroBackground,
    breadcrumb: 'Hair Care',
    article: true,
};

export const barberoBlogPosts = [
    {
        id: 'hair-healthy',
        day: '20',
        month: 'Jun',
        date: '20 Jun 2026',
        image: blog1,
        category: 'Hair Care',
        title: 'How to Keep Your Hair Healthy, Strong, and Looking Its Best Every Day',
        href: articlePermalink,
    },
    {
        id: 'grooming-habits',
        day: '18',
        month: 'Jun',
        date: '18 Jun 2026',
        image: blog2,
        category: 'Grooming',
        title: 'Simple Grooming Habits Every Man Should Add to His Daily Routine',
        href: articlePermalink,
    },
    {
        id: 'right-haircut',
        day: '15',
        month: 'Jun',
        date: '15 Jun 2026',
        image: blog3,
        category: 'Haircuts',
        title: 'How to Choose the Right Haircut for Your Face Shape and Personal Style',
        href: articlePermalink,
    },
    {
        id: 'regular-haircuts',
        day: '12',
        month: 'Jun',
        date: '12 Jun 2026',
        image: blog4,
        category: 'Barber Tips',
        title: 'Why Regular Haircuts Make a Bigger Difference Than You Might Think',
        href: articlePermalink,
    },
];

export const barberoPaginationPages = [1, 2, 3];

export const barberoRelatedPosts = barberoBlogPosts.slice(1);

export const barberoPopularTags = [
    'Hair Care',
    'Haircuts',
    'Grooming',
    'Styling',
    'Barber Tips',
    'Beard Care',
    "Men's Grooming",
    'Hair Health',
    'Hair Products',
    'Daily Routine',
    'Barbershop',
    "Men's Style",
];

export const barberoArticleContent = {
    leadParagraph:
        'Healthy hair is not just about getting the right haircut. The way you wash, condition, style, and care for your hair every day can make a noticeable difference in how it looks and feels. With a few simple habits and the right routine, you can keep your hair stronger, healthier, and easier to manage. Here are some essential habits to help you take better care of your hair:',
    coverImage: blog1,
    steps: [
        {
            title: 'Cleanse Your Hair the Right Way',
            text: 'Washing your hair regularly helps remove excess oil, dirt, and product buildup. Choose a shampoo that suits your hair type and avoid washing too often, as excessive cleansing can strip away the natural oils your hair needs to stay healthy.',
        },
        {
            title: 'Keep Your Hair Hydrated',
            text: 'Conditioner helps restore moisture after shampooing and can make your hair softer, smoother, and easier to manage. Apply conditioner mainly to the mid-lengths and ends, especially if your hair tends to feel dry or becomes difficult to style.',
        },
        {
            title: 'Do Not Forget Your Scalp',
            text: 'A healthy scalp provides a better foundation for healthy-looking hair. Keep your scalp clean and avoid excessive buildup from styling products. Gentle washing and regular care can help maintain a comfortable and balanced scalp.',
        },
        {
            title: 'Protect Your Hair From Heat',
            text: 'Frequent exposure to high heat from hair dryers, straighteners, and other styling tools can leave hair dry and damaged. Use lower heat settings when possible and apply suitable protection before using heated styling tools.',
        },
        {
            title: 'Choose the Right Styling Products',
            text: 'Not every styling product works for every hair type. Choose products based on your desired finish and the natural texture of your hair. Using the right amount can help you achieve a clean, controlled style without unnecessary buildup.',
        },
    ],
    closingParagraph:
        'Keeping your hair healthy does not require a complicated routine. Consistent cleansing, proper conditioning, scalp care, protection from heat, and smart product choices can all contribute to stronger and better-looking hair. Take care of your hair every day, and your next haircut will always have a better foundation.',
};

export const barberoComments = [
    {
        id: 'michael-carter',
        author: 'Michael Carter',
        date: '3 days ago',
        avatar: avatar1,
        text: 'I never really paid attention to how often I wash my hair. The tips about choosing the right shampoo and keeping the scalp clean were really helpful.',
        replies: [
            {
                id: 'ryan-mitchell',
                author: 'Ryan Mitchell',
                date: '2 days ago',
                avatar: avatar2,
                text: 'Same here. I started using conditioner regularly and my hair already feels much easier to manage.',
            },
        ],
    },
    {
        id: 'daniel-brooks',
        author: 'Daniel Brooks',
        date: 'Yesterday',
        avatar: avatar3,
        text: 'The reminder about heat styling is important. I use a hair dryer almost every day and never thought much about the temperature.',
        replies: [
            {
                id: 'alex-turner',
                author: 'Alex Turner',
                date: '18 hours ago',
                avatar: avatar4,
                text: 'Great article. Finding the right styling product really does make a difference, especially for textured hair.',
            },
        ],
    },
    {
        id: 'oliver-grant',
        author: 'Oliver Grant',
        date: '5 days ago',
        avatar: avatar5,
        text: 'Simple and practical tips. I especially like the idea of keeping the routine consistent instead of using too many products.',
        replies: [],
    },
];
