function normalize(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е');
}

export function readSearchQuery(search) {
  return (new URLSearchParams(search).get('q') ?? '').trim().slice(0, 100);
}

export function createSearchMatcher(query) {
  const words = normalize(query).match(/[\p{L}\p{N}]+/gu) ?? [];
  return (...fields) => {
    const text = normalize(fields.join(' '));
    return words.length > 0 && words.every((word) => text.includes(word));
  };
}
