import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import { SearchDialog } from '@/components/layout/search-dialog';
import { Button, buttonVariants } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SiteLogo } from '@/components/layout/site-logo';
import { SocialLinks } from '@/components/layout/social-links';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { pageContainer } from '@/lib/layout';
import { primaryNav } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types/navigation';
import type { SearchItem } from '@/types/post';

interface NavbarLinkProps {
	item: NavItem;
	current?: boolean;
	mobile?: boolean;
	onNavigate?: () => void;
}

function NavbarLink({
	item,
	current = false,
	mobile = false,
	onNavigate,
}: NavbarLinkProps): ReactNode {
	const className = mobile
		? cn(
				buttonVariants({ variant: 'ghost', size: 'lg' }),
				'text-foreground flex h-12 w-full items-center justify-start px-0 text-[17px] font-normal hover:bg-transparent',
			)
		: cn(
				buttonVariants({ variant: 'ghost', size: 'sm' }),
				'text-muted-foreground hover:text-foreground h-8 px-0 text-[13px] font-normal hover:bg-transparent',
				current && 'text-foreground',
			);

	return (
		<a
			href={item.href}
			aria-current={current ? 'page' : undefined}
			target={item.external ? '_blank' : undefined}
			rel={item.external ? 'noopener noreferrer' : undefined}
			onClick={onNavigate}
			className={className}
		>
			{item.label}
		</a>
	);
}

interface SearchTriggerProps {
	mobile?: boolean;
	onOpen: () => void;
}

function SearchTrigger({ mobile = false, onOpen }: SearchTriggerProps): ReactNode {
	if (mobile) {
		return (
			<Button
				type="button"
				variant="ghost"
				size="lg"
				onClick={onOpen}
				className="text-foreground flex h-12 w-full items-center justify-between px-0 text-[17px] font-normal hover:bg-transparent"
			>
				<span>Search</span>
				<kbd className="text-muted-foreground font-mono text-[11px]">Ctrl K</kbd>
			</Button>
		);
	}

	return (
		<Button
			type="button"
			variant="ghost"
			size="sm"
			onClick={onOpen}
			className="text-muted-foreground hover:text-foreground inline-flex h-8 items-center gap-1.5 px-0 text-[13px] font-normal hover:bg-transparent"
		>
			<span>Search</span>
			<kbd className="text-muted-foreground/70 font-mono text-[10px] tracking-normal">Ctrl K</kbd>
		</Button>
	);
}

interface NavbarProps {
	currentPath: string;
	searchItems: SearchItem[];
}

export function Navbar({ currentPath, searchItems }: NavbarProps): ReactNode {
	const [menuOpen, setMenuOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);

	const closeMenu = (): void => {
		setMenuOpen(false);
	};

	const openSearch = (): void => {
		setMenuOpen(false);
		setSearchOpen(true);
	};

	useEffect(() => {
		if (!menuOpen) {
			return;
		}

		const handleKeyDown = (event: KeyboardEvent): void => {
			if (event.key === 'Escape') {
				setMenuOpen(false);
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [menuOpen]);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent): void => {
			if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				setMenuOpen(false);
				setSearchOpen(true);
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	return (
		<>
			<header className="border-border bg-background sticky top-0 z-50 w-full border-b">
				<div className={cn(pageContainer, 'flex min-h-[52px] items-center gap-4')}>
					<a
						href="/"
						onClick={closeMenu}
						className="text-foreground inline-flex h-11 shrink-0 items-center gap-2 rounded-sm text-sm font-medium tracking-tight outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ring)] md:h-8"
					>
						<SiteLogo />
					</a>

					<div className="ml-auto flex items-center gap-2 md:gap-4">
						<nav aria-label="Primary" className="hidden items-center gap-x-3.5 md:flex">
							{primaryNav.map((item) =>
								item.kind === 'search' ? (
									<SearchTrigger key={item.label} onOpen={openSearch} />
								) : (
									<NavbarLink key={item.label} item={item} current={item.href === currentPath} />
								),
							)}
						</nav>

						<ThemeToggle />

						<Button
							variant="ghost"
							size="icon"
							className="-mr-3 size-11 hover:bg-transparent md:hidden"
							aria-label={menuOpen ? 'Close menu' : 'Open menu'}
							aria-expanded={menuOpen}
							aria-controls="mobile-navigation"
							onClick={() => setMenuOpen((open) => !open)}
						>
							{menuOpen ? (
								<X className="size-5" weight="bold" />
							) : (
								<List className="size-5" weight="bold" />
							)}
						</Button>
					</div>
				</div>

				{menuOpen ? (
					<nav
						id="mobile-navigation"
						aria-label="Mobile"
						className="bg-background fixed inset-x-0 top-[52px] bottom-0 z-40 flex flex-col overflow-y-auto px-6 py-4 md:hidden"
					>
						{primaryNav.map((item) =>
							item.kind === 'search' ? (
								<SearchTrigger key={item.label} mobile onOpen={openSearch} />
							) : (
								<NavbarLink
									key={item.label}
									item={item}
									current={item.href === currentPath}
									mobile
									onNavigate={closeMenu}
								/>
							),
						)}

						<div className="mt-auto pt-6">
							<Separator className="mb-4" />

							<div className="flex items-center justify-end gap-2">
								<SocialLinks
									className="text-muted-foreground hover:text-foreground inline-flex size-11 items-center justify-center transition-colors"
									iconClassName="size-5"
								/>
							</div>
						</div>
					</nav>
				) : null}
			</header>

			<SearchDialog open={searchOpen} items={searchItems} onOpenChange={setSearchOpen} />
		</>
	);
}
