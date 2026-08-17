const SUFFIXES = { uz: 'Uz', ru: 'Ru' };

export const DEFAULT_LANG = 'uz';

export function localized(item, field, lang) {
  const suffix = SUFFIXES[lang] || SUFFIXES[DEFAULT_LANG];
  return item[`${field}${suffix}`];
}
