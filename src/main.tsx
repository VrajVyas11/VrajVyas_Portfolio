import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { countVisits } from './lib/tracking';
import Site from './Site';
import './styles.css';

const root = document.getElementById('root')!;
const app = <StrictMode><Site path={location.pathname} /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
countVisits();
