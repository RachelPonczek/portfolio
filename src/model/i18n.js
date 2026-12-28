import { contentFr } from './content/french.js';
import { contentEn } from './content/english.js';

export function getInitialLanguage() {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'fr' || saved === 'en') return saved;
    return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export function getContent(lang) {
    return lang === 'fr' ? contentFr : contentEn;
}