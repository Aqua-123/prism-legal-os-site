import { renderToString } from 'react-dom/server';
import App from './App';
import { SiteEntry } from './SiteEntry';

export function render() {
  return renderToString(<SiteEntry><App /></SiteEntry>);
}
