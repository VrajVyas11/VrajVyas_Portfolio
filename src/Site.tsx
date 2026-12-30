import App from './App';
import AboutPage from './pages/AboutPage';

/** Picks the page for an address. There are two, so a router would be more code than this. */
export default function Site({ path }: { path: string }) {
  return /^\/about\/?$/.test(path) ? <AboutPage /> : <App />;
}
