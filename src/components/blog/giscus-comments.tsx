import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { getGiscusThemeUrl, giscusConfig } from '@/lib/giscus';
import { pageContainer } from '@/lib/layout';
import type { Theme } from '@/types/theme';

function readTheme(): Theme {
	return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function GiscusComments(): ReactNode {
	const containerRef = useRef<HTMLDivElement>(null);
	const [theme, setTheme] = useState<Theme>('light');

	useEffect(() => {
		const root = document.documentElement;
		const syncTheme = (): void => {
			setTheme(readTheme());
		};

		syncTheme();
		const observer = new MutationObserver(syncTheme);
		observer.observe(root, { attributes: true, attributeFilter: ['class'] });
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) {
			return;
		}

		const script = document.createElement('script');
		script.src = 'https://giscus.app/client.js';
		script.async = true;
		script.crossOrigin = 'anonymous';
		script.setAttribute('data-repo', giscusConfig.repo);
		script.setAttribute('data-repo-id', giscusConfig.repoId);
		script.setAttribute('data-category', giscusConfig.category);
		script.setAttribute('data-category-id', giscusConfig.categoryId);
		script.setAttribute('data-mapping', giscusConfig.mapping);
		script.setAttribute('data-strict', giscusConfig.strict);
		script.setAttribute('data-reactions-enabled', giscusConfig.reactionsEnabled);
		script.setAttribute('data-emit-metadata', giscusConfig.emitMetadata);
		script.setAttribute('data-input-position', giscusConfig.inputPosition);
		script.setAttribute('data-lang', giscusConfig.lang);
		script.setAttribute('data-theme', getGiscusThemeUrl(readTheme()));
		container.appendChild(script);

		return () => {
			container.replaceChildren();
		};
	}, []);

	useEffect(() => {
		const iframe = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
		if (!iframe?.contentWindow) {
			return;
		}

		iframe.contentWindow.postMessage(
			{
				giscus: {
					setConfig: { theme: getGiscusThemeUrl(theme) },
				},
			},
			'https://giscus.app',
		);
	}, [theme]);

	return (
		<section aria-labelledby="comments-heading" className={`${pageContainer} pb-16`}>
			<div className="border-border border-t pt-8">
				<h2
					id="comments-heading"
					className="text-foreground mb-4 font-mono text-[11px] font-normal tracking-[0.06em] uppercase"
				>
					Comments
				</h2>
				<div ref={containerRef} className="giscus" />
			</div>
		</section>
	);
}
