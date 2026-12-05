import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/dm-sans';
import App from './App';
import { SiteEntry } from './SiteEntry';
import './styles.css';

const root = document.getElementById('root')!;
const page = <React.StrictMode><SiteEntry><App /></SiteEntry></React.StrictMode>;

// Built pages arrive with the content already in place; the dev server sends an empty root.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, page);
else ReactDOM.createRoot(root).render(page);
