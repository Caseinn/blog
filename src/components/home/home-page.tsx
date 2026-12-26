import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import { BentoEmptyState, BentoErrorState, BentoLoading } from '@/components/home/bento-states';
import { CoverImage } from '@/components/shared/cover-image';
import { formatCount, formatTags } from '@/lib/format';
import { bentoGrid, pageContainer } from '@/lib/layout';
import { getPostPath } from '@/lib/paths';
import { siteDescription } from '@/lib/site';
import type { ContentState } from '@/types/content';
import type { PostSummary } from '@/types/post';

interface HomePageProps {
	recentPosts: PostSummary[];
	totalCount: number;
	status?: ContentState;
}

function FeaturedPostCard({ post }: { post: PostSummary }): ReactNode {
	const meta = formatTags(post.tags);

	return (
		<a
			href={getPostPath(post.id)}
			className="group border-border bg-muted relative min-h-[320px] overflow-hidden border outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] md:col-span-2 md:row-span-2 md:min-h-0"
		>
			{post.cover ? (
				<CoverImage
					cover={post.cover}
					sizes="(min-width: 768px) 66vw, 100vw"
					loading="eager"
					className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
				/>
			) : null}
			<span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
			<span className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-6">
				<span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.14em] text-white/75 uppercase">
					<time dateTime={post.dateTime}>{post.dayLabel}</time>
					{meta ? <span>· {meta}</span> : null}
				</span>
				<span className="font-mono text-[22px] leading-[1.25] font-medium tracking-[-0.02em] text-white sm:text-[26px]">
					{post.title}
				</span>
				<span className="line-clamp-2 max-w-[52ch] text-[13px] leading-[1.5] text-white/80">
					{post.description}
				</span>
				<span className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-medium text-white">
					Read post
					<ArrowUpRight
						className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						weight="bold"
						aria-hidden="true"
					/>
				</span>
			</span>
		</a>
	);
}

function SmallPostCard({ post }: { post: PostSummary }): ReactNode {
	return (
		<a
			href={getPostPath(post.id)}
			className="group border-border bg-card flex min-h-[196px] flex-col overflow-hidden border outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] md:min-h-0"
		>
			<span className="bg-muted relative block min-h-0 flex-1 overflow-hidden">
				{post.cover ? (
					<CoverImage
						cover={post.cover}
						sizes="(min-width: 768px) 33vw, 100vw"
						className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]"
					/>
				) : null}
			</span>
			<span className="flex shrink-0 flex-col gap-1 p-3.5">
				<span className="text-muted-foreground flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
					<time dateTime={post.dateTime}>{post.dayLabel}</time>
					<ArrowUpRight
						className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
						weight="bold"
						aria-hidden="true"
					/>
				</span>
				<span className="text-foreground decoration-muted-foreground/50 line-clamp-2 text-[14px] leading-[1.4] font-medium underline-offset-[3px] group-hover:underline">
					{post.title}
				</span>
			</span>
		</a>
	);
}

function AllPostsTile({ countLabel }: { countLabel: string }): ReactNode {
	return (
		<a
			href="/archive"
			className="group bg-foreground text-background flex min-h-[196px] flex-col justify-between p-4 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] md:min-h-0"
		>
			<span className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase opacity-70">
				<span>Archive</span>
				<ArrowRight
					className="size-3.5 transition-transform group-hover:translate-x-0.5"
					weight="bold"
					aria-hidden="true"
				/>
			</span>
			<span className="flex flex-col gap-1">
				<span className="font-mono text-[18px] leading-[1.2] font-medium tracking-[-0.02em]">
					All Posts
				</span>
				<span className="text-[12px] leading-[1.5] opacity-70">
					{countLabel} posts, grouped by month.
				</span>
			</span>
		</a>
	);
}

export function HomePage({ recentPosts, totalCount, status = 'ready' }: HomePageProps): ReactNode {
	const countLabel = formatCount(totalCount);
	const [featured, ...rest] = recentPosts;

	return (
		<>
			<section aria-labelledby="home-heading">
				<div className={`${pageContainer} pt-12`}>
					<h1
						id="home-heading"
						className="text-foreground font-mono text-[22px] leading-[1.3] font-normal tracking-[-0.03em] text-balance"
					>
						Blog
					</h1>
					<p className="text-muted-foreground mt-2 text-[15px] leading-[1.6]">{siteDescription}</p>
					<p className="text-muted-foreground mt-3 font-mono text-xs">{countLabel} posts</p>
				</div>
			</section>

			<section aria-labelledby="recent-heading" className={`${pageContainer} pt-8 pb-12`}>
				<div className="border-border text-muted-foreground mb-4 flex items-baseline justify-between gap-4 border-b py-3 font-mono text-xs">
					<h2
						id="recent-heading"
						className="font-mono text-[11px] font-normal tracking-[0.06em] uppercase"
					>
						Recent Posts
					</h2>
					<span>
						Showing {recentPosts.length} of {countLabel}
					</span>
				</div>

				{status === 'loading' ? (
					<BentoLoading />
				) : status === 'error' ? (
					<BentoErrorState />
				) : recentPosts.length === 0 ? (
					<BentoEmptyState />
				) : (
					<div className={bentoGrid}>
						{featured ? <FeaturedPostCard post={featured} /> : null}
						{rest.map((post) => (
							<SmallPostCard key={post.id} post={post} />
						))}
						<AllPostsTile countLabel={countLabel} />
					</div>
				)}
			</section>
		</>
	);
}
