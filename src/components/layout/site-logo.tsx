import type { ReactNode } from 'react';
import { siteName } from '@/lib/site';

export function SiteLogo(): ReactNode {
	return (
		<>
			<img src="/favicon.svg" alt="" width={28} height={28} className="size-7 dark:hidden" />
			<img
				src="/favicon-white.svg"
				alt=""
				width={28}
				height={28}
				className="hidden size-7 dark:block"
			/>
			<span className="font-mono text-[13px] tracking-tight">{siteName}</span>
		</>
	);
}
