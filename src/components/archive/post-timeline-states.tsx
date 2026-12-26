import type { ReactNode } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function TimelineSkeletonRow(): ReactNode {
	return (
		<li className="flex items-center gap-3 py-3">
			<Skeleton className="h-11 w-16 shrink-0" />
			<span className="flex min-w-0 flex-1 flex-col gap-1.5">
				<Skeleton className="h-4 w-2/3 max-w-[260px]" />
				<Skeleton className="h-3 w-full max-w-[360px]" />
			</span>
			<Skeleton className="hidden h-3 w-12 shrink-0 sm:block" />
		</li>
	);
}

export function PostTimelineLoading(): ReactNode {
	return (
		<div className="mt-8 space-y-2" aria-busy="true" aria-label="Loading posts">
			{[0, 1].map((groupIndex) => (
				<section
					key={groupIndex}
					className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-x-6"
				>
					<div className="border-border border-r pr-3">
						<Skeleton className="h-3 w-16" />
						<Skeleton className="mt-1.5 h-3 w-10" />
					</div>
					<ul className="divide-border divide-y pb-8">
						{[0, 1, 2, 3].map((rowIndex) => (
							<TimelineSkeletonRow key={rowIndex} />
						))}
					</ul>
				</section>
			))}
		</div>
	);
}

interface TimelineMessageStateProps {
	label: string;
	title: string;
	description: string;
	actionLabel?: string;
	actionHref?: string;
}

function TimelineMessageState({
	label,
	title,
	description,
	actionLabel,
	actionHref,
}: TimelineMessageStateProps): ReactNode {
	return (
		<section className="mt-8 grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-x-6">
			<div className="border-border relative border-r pr-3">
				<span className="text-muted-foreground block font-mono text-[11px] font-normal tracking-[0.06em] uppercase">
					{label}
				</span>
			</div>
			<div className="border-border flex min-h-[180px] flex-col items-start justify-center gap-2 border border-dashed p-5">
				<p className="text-foreground font-mono text-[15px] leading-[1.4]">{title}</p>
				<p className="text-muted-foreground text-[13px] leading-[1.5]">{description}</p>
				{actionLabel && actionHref ? (
					<a
						href={actionHref}
						className="text-foreground decoration-muted-foreground/50 mt-1 font-mono text-xs underline-offset-[3px] hover:underline"
					>
						{actionLabel}
					</a>
				) : null}
			</div>
		</section>
	);
}

export function PostTimelineEmptyState(): ReactNode {
	return (
		<TimelineMessageState
			label="Empty"
			title="No posts yet."
			description="Published posts will be grouped here by month."
		/>
	);
}

export function PostTimelineErrorState(): ReactNode {
	return (
		<TimelineMessageState
			label="Error"
			title="Couldn't load posts."
			description="Something went wrong while loading the archive. Try refreshing the page."
			actionLabel="Try again"
			actionHref="/archive"
		/>
	);
}
