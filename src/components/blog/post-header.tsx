import type { ReactNode } from 'react';
import { CoverImage } from '@/components/shared/cover-image';
import { formatTags } from '@/lib/format';
import type { PostSummary } from '@/types/post';

interface PostHeaderProps {
	post: PostSummary;
}

export function PostHeader({ post }: PostHeaderProps): ReactNode {
	const tagsLabel = formatTags(post.tags);

	return (
		<header>
			<p className="text-muted-foreground font-mono text-[11px] tracking-[0.2em] uppercase">
				<time dateTime={post.dateTime}>{post.dateLabel}</time>
			</p>
			<h1 className="text-foreground mt-4 font-mono text-[28px] leading-[1.25] font-normal tracking-[-0.03em] text-balance sm:text-[32px]">
				{post.title}
			</h1>
			<p className="text-muted-foreground mt-3 max-w-[65ch] text-[15px] leading-[1.6]">
				{post.description}
			</p>
			{tagsLabel ? (
				<p className="text-muted-foreground mt-3 font-mono text-[11px] tracking-[0.06em] uppercase">
					{tagsLabel}
				</p>
			) : null}
			{post.cover ? (
				<div className="border-border bg-muted mt-8 w-full overflow-hidden border">
					<CoverImage
						cover={post.cover}
						sizes="(min-width: 768px) 768px, calc(100vw - 40px)"
						loading="eager"
						className="h-auto!"
					/>
				</div>
			) : null}
		</header>
	);
}
