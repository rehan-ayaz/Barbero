import { useBarberoSite } from './hooks/useBarberoSite';
import { BarberoMainLayout } from './layouts/MainLayout';
import { barberoPageRegistry } from './routes/pageRegistry';
import { getBarberoRoute } from './routes/routes';

export function BarberoApp({ page }) {
    const route = getBarberoRoute(page);
    const Page = barberoPageRegistry[route.id] ?? barberoPageRegistry.home;

    useBarberoSite();

    return (
        <BarberoMainLayout activePage={route.parent ?? (route.hidden ? null : route.id)}>
            <Page />
        </BarberoMainLayout>
    );
}
