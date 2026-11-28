import { BarberoPageIntro } from '../../components/common/PageIntro';
import { barberoArticleIntro } from '../../data/blog';
import { BarberoArticleSection } from './sections/ArticleSection';
import './Blog.css';

export function BarberoArticlePage() {
    return (
        <>
            <BarberoPageIntro {...barberoArticleIntro} />
            <BarberoArticleSection />
        </>
    );
}
