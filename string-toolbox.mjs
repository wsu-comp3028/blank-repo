export function capitalise(string) {
  if (!string) return '';
  return string.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export function truncate(string, length) {
  if (!string) return '';
  if (string.length <= length) return string;
  return string.slice(0, length) + '...';
}

export function camelCase(string) {
  if (!string) return '';
  return string
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
}

export function reverse(string) {
  if (!string) return '';
  return string.split('').reverse().join('');
}

export function isPalindrome(string) {
  if (!string) return false;
  const clean = string.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}