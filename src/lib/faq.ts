import type { FaqItem } from '@/types/faq';

/**
 * Frequently asked questions about the blog, its author, and how posts are written.
 */
export const faqItems: FaqItem[] = [
	{
		question: 'What Is This Blog About?',
		answer:
			'This is a personal blog about everyday grumbles, small stories, and ordinary days, with an occasional tech note. There are no tutorials here.',
	},
	{
		question: 'Who Writes Here?',
		answer: 'Dito Rifki Irawan writes every post here.',
	},
	{
		question: 'Is the Writing Done by AI?',
		answer: 'I write the ideas and stories. AI helps tidy up the writing.',
	},
	{
		question: 'How Do I Find an Older Post?',
		answer:
			'Press Ctrl+K or click Search in the navigation. It looks through post titles, descriptions, dates, and tags.',
	},
];
