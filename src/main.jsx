import './styles/vendor/bootstrap.min.css';
import './styles/vendor/vendors.css';
import './styles/variables.css';
import './styles/global.css';
import './styles/motion.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BarberoApp } from './App';
import './styles/colors.css';
import './styles/responsive.css';

const container = document.getElementById('barbero-root');
const app = <BarberoApp page={container.dataset.barberoPage} />;

if (container.firstElementChild) {
    hydrateRoot(container, app);
} else {
    createRoot(container).render(app);
}
