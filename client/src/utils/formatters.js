export const CATEGORIES = [
  'All',
  'Design & UI/UX',
  'Web Development',
  'Data & AI',
  'Product & Growth',
  'Career Skills',
];

const CATEGORY_SURFACES = {
  'Design & UI/UX': { bg: '#FDF2ED', accent: '#C2410C', border: '#F5D0BE' },
  'Web Development': { bg: '#EEF2F7', accent: '#1E293B', border: '#CBD5E1' },
  'Data & AI': { bg: '#EDF7F5', accent: '#0F766E', border: '#BCE3DC' },
  'Product & Growth': { bg: '#F7F3EB', accent: '#9A3412', border: '#E7DAC2' },
  'Career Skills': { bg: '#F2F3F7', accent: '#334155', border: '#D4D9E2' },
};

export function getCategorySurface(category) {
  return (
    CATEGORY_SURFACES[category] || {
      bg: '#F4F2ED',
      accent: '#1E293B',
      border: '#E2E8F0',
    }
  );
}

export function getCoverStyle(course) {
  if (course.thumbnail) {
    return {
      backgroundImage: `linear-gradient(180deg, rgba(24,24,27,0.38), rgba(24,24,27,0.78)), url(${course.thumbnail})`,
      color: '#ffffff',
    };
  }
  return {
    background: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',
    color: '#ffffff',
  };
}

export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function formatPrice(price) {
  if (!price || Number(price) <= 0) {
    return 'Free';
  }
  return `₹${Number(price).toLocaleString('en-IN')}`;
}
