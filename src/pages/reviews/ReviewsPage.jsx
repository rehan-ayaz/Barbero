import { BarberoPageIntro } from '../../components/common/PageIntro';
import { BarberoReviewsSection } from '../../components/sections/ReviewsSection';
import { barberoReviewsIntro } from '../../data/reviews';

export function BarberoReviewsPage() {
    return (
        <>
            <BarberoPageIntro {...barberoReviewsIntro} />
            <BarberoReviewsSection />
        </>
    );
}
