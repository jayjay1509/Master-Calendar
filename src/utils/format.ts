import { dateObject } from '../domain/calendar';
import type { Preferences } from '../domain/calendar';

export function displayDate(key: string, preferences: Preferences): string {
  return preferences.dateFormat === 'iso' ? key : key.split('-').reverse().join('/');
}
export function longDate(key: string, language: Preferences['language']): string {
  return new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dateObject(key));
}
export function shortDay(key: string, language: Preferences['language']): string {
  const text = new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'short' }).format(dateObject(key)).replace(/\./g, '').slice(0, 3);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
