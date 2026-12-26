import type { NavItem } from '@/types/navigation';

/**
 * Primary navigation links used in the navbar.
 */
export const primaryNav: NavItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Archive', href: '/archive' },
	{ label: 'Search', href: '/search', kind: 'search' },
	{ label: 'About', href: '/about' },
];

/**
 * Link-only navigation items shown in the footer.
 */
export const footerNav: NavItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Archive', href: '/archive' },
	{ label: 'About', href: '/about' },
];
