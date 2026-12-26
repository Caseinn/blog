import type { KeyboardEvent, ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, MagnifyingGlass } from '@phosphor-icons/react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { getPostPath } from '@/lib/paths';
import { filterSearchItems } from '@/lib/search';
import { cn } from '@/lib/utils';
import type { SearchItem } from '@/types/post';

interface SearchDialogProps {
	open: boolean;
	items: SearchItem[];
	onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, items, onOpenChange }: SearchDialogProps): ReactNode {
	const [query, setQuery] = useState('');
	const [activeIndex, setActiveIndex] = useState(0);
	const results = useMemo(() => filterSearchItems(items, query), [items, query]);

	useEffect(() => {
		if (open) {
			setQuery('');
			setActiveIndex(0);
		}
	}, [open]);

	useEffect(() => {
		setActiveIndex(0);
	}, [query]);

	const openResult = (item: SearchItem): void => {
		onOpenChange(false);
		window.location.assign(getPostPath(item.id));
	};

	const moveActive = (delta: number): void => {
		if (results.length === 0) {
			return;
		}
		setActiveIndex((current) => (current + delta + results.length) % results.length);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
		if (event.key === 'ArrowDown') {
			event.preventDefault();
			moveActive(1);
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			moveActive(-1);
		} else if (event.key === 'Enter') {
			event.preventDefault();
			const item = results[activeIndex];
			if (item) {
				openResult(item);
			}
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton={false}
				className="top-[16%] translate-y-0 gap-0 overflow-hidden rounded-lg p-0 sm:max-w-lg"
			>
				<DialogTitle className="sr-only">Search posts</DialogTitle>
				<DialogDescription className="sr-only">
					Search every post by title, description, date, or tag.
				</DialogDescription>

				<div className="border-border flex items-center gap-2 border-b px-3">
					<MagnifyingGlass className="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
					<Input
						autoFocus
						type="search"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						onKeyDown={handleKeyDown}
						placeholder="Search posts..."
						aria-label="Search posts"
						className="h-11 border-0 bg-transparent px-0 text-[14px] focus-visible:ring-0 dark:bg-transparent"
					/>
					<kbd className="text-muted-foreground/80 shrink-0 font-mono text-[10px]">Esc</kbd>
				</div>

				{results.length === 0 ? (
					<p className="text-muted-foreground px-4 py-10 text-center text-[13px]">
						No posts match &ldquo;{query}&rdquo;.
					</p>
				) : (
					<ul className="max-h-[min(60vh,380px)] overflow-y-auto p-1.5">
						{results.map((item, index) => (
							<li key={item.id}>
								<a
									href={getPostPath(item.id)}
									onClick={() => onOpenChange(false)}
									onMouseEnter={() => setActiveIndex(index)}
									onFocus={() => setActiveIndex(index)}
									className={cn(
										'group flex flex-col gap-0.5 rounded-md px-2.5 py-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]',
										index === activeIndex && 'bg-muted',
									)}
								>
									<span className="flex items-baseline justify-between gap-3">
										<span className="text-foreground flex min-w-0 items-baseline gap-1.5 text-[14px] leading-[1.4] font-medium">
											<span className="truncate">{item.title}</span>
											<ArrowUpRight
												className="text-muted-foreground size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
												weight="bold"
												aria-hidden="true"
											/>
										</span>
										<span className="text-muted-foreground shrink-0 font-mono text-[10px] tracking-[0.06em] uppercase">
											{item.dateLabel}
										</span>
									</span>
									<span className="text-muted-foreground line-clamp-1 text-[12px] leading-[1.5]">
										{item.description}
									</span>
								</a>
							</li>
						))}
					</ul>
				)}

				<div className="border-border text-muted-foreground flex items-center justify-between border-t px-3 py-2 font-mono text-[10px] tracking-wide">
					<span>
						{results.length} {results.length === 1 ? 'post' : 'posts'}
					</span>
					<span>↑↓ move · Enter open</span>
				</div>
			</DialogContent>
		</Dialog>
	);
}
