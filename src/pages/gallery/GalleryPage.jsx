import { BarberoPageIntro } from '../../components/common/PageIntro';
import { BarberoGallerySection } from '../../components/sections/GallerySection';
import { barberoGalleryIntro } from '../../data/gallery';

export function BarberoGalleryPage() {
    return (
        <>
            <BarberoPageIntro {...barberoGalleryIntro} />
            <BarberoGallerySection />
        </>
    );
}
