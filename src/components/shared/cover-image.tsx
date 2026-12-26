import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { PostCover } from '@/types/post';

interface CoverImageProps {
	cover: PostCover;
	className?: string;
	sizes?: string;
	loading?: 'eager' | 'lazy';
}

export function CoverImage({
	cover,
	className,
	sizes = '(min-width: 768px) 768px, calc(100vw - 40px)',
	loading = 'lazy',
}: CoverImageProps): ReactNode {
	return (
		<img
			src={cover.src}
			srcSet={cover.srcSet}
			sizes={sizes}
			width={cover.width}
			height={cover.height}
			alt={cover.alt}
			loading={loading}
			decoding="async"
			className={cn('h-full w-full object-cover', className)}
		/>
	);
}
