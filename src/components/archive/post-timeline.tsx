import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { CoverImage } from '@/components/shared/cover-image';
import {
	PostTimelineEmptyState,
	PostTimelineErrorState,
	PostTimelineLoading,
} from '@/components/archive/post-timeline-states';
import { getPostPath } from '@/lib/paths';
import { groupPostsByMonth } from '@/lib/posts';
import type { ContentState } from '@/types/content';
import type { PostMonthGroup, PostSummary } from '@/types/post';

interface MonthGroupProps {
	group: PostMonthGroup;
}

function MonthGroup({ group }: MonthGroupProps): ReactNode {
	const headingId = `month-${group.key}`;

	return (
		<section
			aria-labelledby={headingId}
			className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-x-6"
		>
			<div className="border-border relative border-r pr-3">
				<h2
					id={headingId}
					className="font-mono text-[11px] font-normal tracking-[0.06em] uppercase"
				>
					<span className="text-foreground block">{group.monthLabel}</span>
					<span className="text-muted-foreground mt-0.5 block">{group.year}</span>
				</h2>
				<span className="bg-foreground absolute top-1.5 -right-1 size-2" aria-hidden="true" />
			</div>

			<ul className="divide-border divide-y pb-8">
				{group.posts.map((post) => (
					<li key={post.id}>
						<a
							href={getPostPath(post.id)}
							className="group flex flex-col gap-2 py-3 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
						>
							<span className="flex min-w-0 items-center gap-3">
								{post.cover ? (
									<span className="border-border bg-muted block h-11 w-16 shrink-0 overflow-hidden border">
										<CoverImage
											cover={post.cover}
											sizes="64px"
											className="transition-transform duration-500 group-hover:scale-[1.05]"
										/>
									</span>
								) : null}
								<span className="flex min-w-0 flex-col gap-0.5">
									<span className="flex min-w-0 items-baseline gap-1.5">
										<span className="text-foreground decoration-muted-foreground/50 truncate text-[15px] leading-[1.5] font-medium underline-offset-[3px] group-hover:underline">
											{post.title}
										</span>
										<ArrowUpRight
											className="text-muted-foreground size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
											weight="bold"
											aria-hidden="true"
										/>
									</span>
									<span className="text-muted-foreground line-clamp-1 text-[13px] leading-[1.5]">
										{post.description}
									</span>
								</span>
							</span>
							<span className="text-muted-foreground shrink-0 pl-0 font-mono text-[11px] tracking-[0.06em] uppercase sm:pl-0 sm:text-right">
								<time dateTime={post.dateTime}>{post.dayLabel}</time>
							</span>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}

interface PostTimelineProps {
	posts: PostSummary[];
	state?: ContentState;
}

export function PostTimeline({ posts, state = 'ready' }: PostTimelineProps): ReactNode {
	if (state === 'loading') {
		return <PostTimelineLoading />;
	}

	if (state === 'error') {
		return <PostTimelineErrorState />;
	}

	const groups = groupPostsByMonth(posts);

	if (groups.length === 0) {
		return <PostTimelineEmptyState />;
	}

	return (
		<div className="mt-8 space-y-2">
			{groups.map((group) => (
				<MonthGroup key={group.key} group={group} />
			))}
		</div>
	);
}
