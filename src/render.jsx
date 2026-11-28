import { renderToString } from 'react-dom/server';
import { BarberoApp } from './App';

export function barberoRenderPage(page) {
    return renderToString(<BarberoApp page={page} />);
}
