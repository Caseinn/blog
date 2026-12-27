import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileMd, OpenAiLogo, WarningCircle } from '@phosphor-icons/react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { PostActionLinks } from '@/types/post';

type CopyState = 'idle' | 'copied' | 'error';

interface PostActionsProps {
	links: PostActionLinks;
}

const actionClass =
	'text-muted-foreground hover:text-foreground h-7 gap-1.5 px-2 font-mono text-[11px] tracking-[0.06em] uppercase';

export function PostActions({ links }: PostActionsProps): ReactNode {
	const [copyState, setCopyState] = useState<CopyState>('idle');
	const resetTimer = useRef<number | undefined>(undefined);

	const scheduleReset = (): void => {
		window.clearTimeout(resetTimer.current);
		resetTimer.current = window.setTimeout(() => setCopyState('idle'), 2000);
	};

	useEffect(() => {
		return () => window.clearTimeout(resetTimer.current);
	}, []);

	const copyMarkdown = async (): Promise<void> => {
		try {
			const response = await fetch(links.markdownPath);
			if (!response.ok) {
				throw new Error('Failed to load markdown');
			}

			await navigator.clipboard.writeText(await response.text());
			setCopyState('copied');
		} catch {
			setCopyState('error');
		}

		scheduleReset();
	};

	const copyLabel =
		copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy Markdown';
	const CopyIcon = copyState === 'copied' ? Check : copyState === 'error' ? WarningCircle : Copy;

	return (
		<div
			role="group"
			aria-label="Post actions"
			className="border-border flex flex-wrap items-center gap-1 border-y py-2"
		>
			<Button
				type="button"
				variant="ghost"
				size="xs"
				onClick={copyMarkdown}
				className={actionClass}
				aria-live="polite"
			>
				<CopyIcon className="size-3.5" weight="bold" />
				{copyLabel}
			</Button>
			<a
				href={links.markdownPath}
				target="_blank"
				rel="noopener noreferrer"
				className={cn(buttonVariants({ variant: 'ghost', size: 'xs' }), actionClass)}
			>
				<FileMd className="size-3.5" weight="bold" />
				Open .md
			</a>
			<span aria-hidden="true" className="bg-border mx-1 hidden h-4 w-px sm:block" />
			<a
				href={links.chatgptUrl}
				target="_blank"
				rel="noopener noreferrer"
				className={cn(buttonVariants({ variant: 'ghost', size: 'xs' }), actionClass)}
			>
				<OpenAiLogo className="size-3.5" weight="bold" />
				ChatGPT
			</a>
			<a
				href={links.claudeUrl}
				target="_blank"
				rel="noopener noreferrer"
				className={cn(buttonVariants({ variant: 'ghost', size: 'xs' }), actionClass)}
			>
				<span
					aria-hidden="true"
					className="size-3.5 shrink-0 bg-current [mask-image:url(/logos/claude.svg)] [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]"
				/>
				Claude
			</a>
		</div>
	);
}
