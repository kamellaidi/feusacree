// L'adresse vient d'un réglage saisi à la main : on tolère les espaces et les chevrons d'un copier-coller.
export const cleanUrl = (value = '') => value.trim().replace(/^<|>$/g, '');
