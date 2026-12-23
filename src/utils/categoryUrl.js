export function getCategoryPath(category) {
  const genderSlug = category.gender === 'k' ? 'kadin' : 'erkek';
  const codeSlug = category.code?.includes(':')
    ? category.code.split(':')[1]
    : '';

  const categorySlug = (codeSlug || category.title || '')
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return `/shop/${genderSlug}/${categorySlug}/${category.id}`;
}