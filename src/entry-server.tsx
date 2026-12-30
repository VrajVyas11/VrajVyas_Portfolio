import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import Site from './Site';

export const render = (path: string) => renderToString(<StrictMode><Site path={path} /></StrictMode>);
