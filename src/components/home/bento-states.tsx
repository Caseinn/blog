import type { ReactNode } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { bentoGrid } from '@/lib/layout';

function SkeletonSmallCard(): ReactNode {
	return (
		<div className="border-border bg-card flex min-h-[196px] flex-col overflow-hidden border md:min-h-0">
			<div className="bg-muted relative min-h-0 flex-1 overflow-hidden">
				<Skeleton className="absolute inset-0 rounded-none" />
			</div>
			<div className="flex shrink-0 flex-col gap-2 p-3.5">
				<Skeleton className="h-2.5 w-16" />
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-2/3" />
			</div>
		</div>
	);
}

export function BentoLoading(): ReactNode {
	return (
		<div className={bentoGrid} aria-busy="true" aria-label="Loading posts">
			<div className="border-border bg-muted relative min-h-[320px] overflow-hidden border md:col-span-2 md:row-span-2 md:min-h-0">
				<Skeleton className="absolute inset-0 rounded-none" />
				<div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-6">
					<Skeleton className="h-2.5 w-28" />
					<Skeleton className="h-7 w-3/4 max-w-[320px]" />
					<Skeleton className="h-3.5 w-full max-w-[420px]" />
					<Skeleton className="h-3 w-24" />
				</div>
			</div>
			<SkeletonSmallCard />
			<SkeletonSmallCard />
			<SkeletonSmallCard />
			<SkeletonSmallCard />
			<div className="border-border bg-muted/40 flex min-h-[196px] flex-col justify-between border p-4 md:min-h-0">
				<div className="flex items-center justify-between">
					<Skeleton className="h-2.5 w-14" />
					<Skeleton className="size-3.5" />
				</div>
				<div className="flex flex-col gap-2">
					<Skeleton className="h-5 w-24" />
					<Skeleton className="h-3 w-40" />
				</div>
			</div>
		</div>
	);
}

interface BentoMessageStateProps {
	label: string;
	title: string;
	description: string;
	actionLabel?: string;
	actionHref?: string;
}

function BentoMessageState({
	label,
	title,
	description,
	actionLabel,
	actionHref,
}: BentoMessageStateProps): ReactNode {
	return (
		<div className="border-border bg-muted/30 flex min-h-[320px] flex-col justify-between border border-dashed p-5 sm:p-6 md:col-span-3 md:row-span-3 md:h-full md:min-h-0">
			<span className="text-muted-foreground font-mono text-[10px] tracking-[0.16em] uppercase">
				{label}
			</span>
			<span className="flex max-w-[52ch] flex-col gap-2">
				<span className="text-foreground font-mono text-[22px] leading-[1.25] font-medium tracking-[-0.02em] sm:text-[26px]">
					{title}
				</span>
				<span className="text-muted-foreground text-[13px] leading-[1.5]">{description}</span>
				{actionLabel && actionHref ? (
					<a
						href={actionHref}
						className="text-foreground decoration-muted-foreground/50 mt-1 inline-flex w-fit font-mono text-xs underline-offset-[3px] hover:underline"
					>
						{actionLabel}
					</a>
				) : null}
			</span>
		</div>
	);
}

export function BentoEmptyState(): ReactNode {
	return (
		<div className={bentoGrid}>
			<BentoMessageState
				label="Recent Posts"
				title="No posts yet."
				description="When a post is published, it will show up here as a featured card and recent list."
				actionLabel="About"
				actionHref="/about"
			/>
		</div>
	);
}

export function BentoErrorState(): ReactNode {
	return (
		<div className={bentoGrid}>
			<BentoMessageState
				label="Recent Posts"
				title="Couldn't load posts."
				description="Something went wrong while loading the recent posts. Try refreshing the page."
				actionLabel="Try again"
				actionHref="/"
			/>
		</div>
	);
}
