import '@a11y-lens/ui/styles/fonts.css';
import '@a11y-lens/ui/styles/tokens.css';
import '@a11y-lens/ui/styles/base.css';
import '@a11y-lens/ui/styles/components.css';
import './panel.css';
import { createRoot } from 'react-dom/client';
import { Panel } from './Panel';
import { detectLocale } from './texts';

const locale = detectLocale(navigator.language);
const preference = matchMedia('(prefers-color-scheme: dark)');

const applyTheme = (): void => {
  document.documentElement.dataset.theme = preference.matches ? 'dark' : 'light';
};

document.documentElement.lang = locale;
applyTheme();
preference.addEventListener('change', applyTheme);

const root = document.getElementById('root');
if (root) createRoot(root).render(<Panel locale={locale} />);
