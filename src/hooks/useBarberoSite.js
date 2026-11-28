import { useEffect } from 'react';

/**
 * Initialize DOM-level vendor widgets and scroll animations once mounted.
 */
export function useBarberoSite() {
    useEffect(() => {
        window.barberoInitSite?.();
    }, []);
}
