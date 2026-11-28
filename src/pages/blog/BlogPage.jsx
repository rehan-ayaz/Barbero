import { BarberoPageIntro } from '../../components/common/PageIntro';
import { barberoBlogIntro } from '../../data/blog';
import { BarberoBlogListSection } from './sections/BlogListSection';
import './Blog.css';

export function BarberoBlogPage() {
    return (
        <>
            <BarberoPageIntro {...barberoBlogIntro} />
            <BarberoBlogListSection />
        </>
    );
}
