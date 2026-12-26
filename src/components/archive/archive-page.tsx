import type { ReactNode } from 'react';
import { PostTimeline } from '@/components/archive/post-timeline';
import { formatCount } from '@/lib/format';
import { pageContainer } from '@/lib/layout';
import type { ContentState } from '@/types/content';
import type { PostSummary } from '@/types/post';

interface ArchivePageProps {
	posts: PostSummary[];
	status?: ContentState;
}

export function ArchivePage({ posts, status = 'ready' }: ArchivePageProps): ReactNode {
	const countLabel = formatCount(posts.length);

	return (
		<>
			<section aria-labelledby="archive-heading">
				<div className={`${pageContainer} pt-12`}>
					<h1
						id="archive-heading"
						className="text-foreground font-mono text-[22px] leading-[1.3] font-normal tracking-[-0.03em] text-balance"
					>
						Archive
					</h1>
					<p className="text-muted-foreground mt-2 text-[15px] leading-[1.6]">
						Every post, grouped by month, newest first.
					</p>
					<p className="text-muted-foreground mt-3 font-mono text-xs">{countLabel} posts</p>
				</div>
			</section>

			<section aria-label="Post timeline" className={`${pageContainer} pt-10 pb-12`}>
				<div className="border-border text-muted-foreground flex items-baseline justify-between gap-4 border-b py-3 font-mono text-xs">
					<span>All Posts</span>
					<span>{countLabel} total</span>
				</div>
				<PostTimeline posts={posts} state={status} />
			</section>
		</>
	);
}
