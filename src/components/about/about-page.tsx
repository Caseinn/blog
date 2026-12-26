import type { ReactNode } from 'react';
import { faqItems } from '@/lib/faq';
import { pageContainer } from '@/lib/layout';
import { siteAuthor } from '@/lib/site';

interface AboutSectionProps {
	id: string;
	title: string;
	children: ReactNode;
}

function AboutSection({ id, title, children }: AboutSectionProps): ReactNode {
	const headingId = `${id}-heading`;

	return (
		<section id={id} aria-labelledby={headingId}>
			<h2 id={headingId} className="text-foreground mb-3 text-[15px] leading-[1.5] font-medium">
				{title}
			</h2>
			{children}
		</section>
	);
}

export function AboutPage(): ReactNode {
	return (
		<section aria-labelledby="about-heading">
			<div className={`${pageContainer} pt-12`}>
				<h1
					id="about-heading"
					className="text-foreground font-mono text-[22px] leading-[1.3] font-normal tracking-[-0.03em] text-balance"
				>
					About
				</h1>
				<p className="text-muted-foreground mt-2 text-[15px] leading-[1.6]">
					Hi, I&rsquo;m {siteAuthor}. This is my personal blog for everyday grumbles, small stories,
					and notes about ordinary days. Posts are about slow mornings, long rides home, cancelled
					plans, and small things that help.
				</p>

				<div className="mt-10 space-y-10">
					<AboutSection id="writing" title="What You&rsquo;ll Find Here">
						<div className="text-muted-foreground space-y-3 text-[15px] leading-[1.6]">
							<p>Short posts about annoying mornings, small wins, and moments worth remembering.</p>
							<p>
								Some are a few lines written after a long day. Others are longer notes about a
								morning that started too fast, a quiet ride home, or a plan changed by rain. Once in
								a while I also write about tech and things I&rsquo;m learning.
							</p>
							<p>
								It is mostly stories, with the occasional tech note. Most posts take a few minutes
								to read.
							</p>
						</div>
					</AboutSection>

					<AboutSection id="why" title="Why I Write">
						<div className="text-muted-foreground space-y-3 text-[15px] leading-[1.6]">
							<p>
								I write because I forget things. The small parts of a day are easy to lose once the
								week gets busy, so this blog keeps them somewhere I can find them later.
							</p>
							<p>
								Mostly I write for myself. If someone else reads it and recognizes the same kind of
								day, that&rsquo;s fine too.
							</p>
						</div>
					</AboutSection>

					<AboutSection id="say-hi" title="Say Hi">
						<div className="text-muted-foreground space-y-3 text-[15px] leading-[1.6]">
							<p>Want to get in touch? Links are in the footer.</p>
						</div>
					</AboutSection>

					<AboutSection id="faq" title="Frequently Asked Questions">
						<div className="divide-border border-border divide-y border-y">
							{faqItems.map((item) => (
								<details key={item.question} className="group py-3">
									<summary className="text-foreground flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] leading-[1.5] font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]">
										{item.question}
										<span
											aria-hidden="true"
											className="text-muted-foreground shrink-0 font-mono text-lg leading-none transition-transform group-open:rotate-45"
										>
											+
										</span>
									</summary>
									<p className="text-muted-foreground pt-2 text-[15px] leading-[1.6]">
										{item.answer}
									</p>
								</details>
							))}
						</div>
					</AboutSection>
				</div>
			</div>
		</section>
	);
}
