import React from "react";
import Image from "next/image";
import styled from "@emotion/styled";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";

const Introduction = styled.header`
	display: grid;
	grid-template-columns: 1fr;
	gap: 24px;
	padding-block: 32px 12px;

	.eyebrow {
		margin: 0 0 20px;
		font-size: 12px;
		letter-spacing: 0.14em;
		font-weight: 500;
	}
	h1 {
		margin: 0;
		font-size: clamp(48px, 6.2vw, 88px);
		line-height: 1;
	}
	.intro {
		margin: 0;
		max-width: 72ch;
		font-size: 18px;
		line-height: 1.6;
	}
	@media (max-width: 800px) {
		grid-template-columns: 1fr;
		gap: 24px;
		padding-top: 20px;
		.intro { font-size: 16px; }
	}
`;

const Articles = styled.div`
	display: grid;
	grid-template-columns: 1fr;
	article { padding-block: 28px; border-top: 1px solid var(--border-subtle); }
	article:last-of-type { padding-bottom: 0; }
	a {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		align-items: stretch;
		gap: clamp(28px, 4vw, 56px);
		color: inherit;
		text-decoration: none;
	}
	a:focus-visible { outline: 2px solid currentColor; outline-offset: 8px; }
	.photograph { overflow: hidden; background: var(--color-sand); aspect-ratio: 3 / 2; }
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 300ms ease;
	}
	article:nth-of-type(2) img { object-position: center 38%; }
	.caption {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
	}
	h2 {
		margin: 0;
		font-size: clamp(26px, 2.8vw, 40px);
		line-height: 1.15;
	}
	p { margin: 16px 0 0; max-width: 38ch; font-size: 16px; line-height: 1.5; }
	.link-title { text-decoration: underline; text-underline-offset: 0.2em; }
	.arrow {
		flex: 0 0 40px;
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border: 1px solid currentColor;
		border-radius: 50%;
		transition: transform 200ms ease;
	}
	@media (hover: hover) {
		a:hover img { transform: scale(1.025); }
		a:hover .arrow { transform: translate(2px, -2px); }
	}
	@media (prefers-reduced-motion: reduce) {
		img, .arrow { transition: none; }
	}
	article.text-only a { grid-template-columns: 1fr; }
	@media (min-width: 641px) {
		article:nth-of-type(even) .photograph { grid-column: 2; grid-row: 1; }
		article:nth-of-type(even) .caption { grid-column: 1; grid-row: 1; }
	}
	@media (max-width: 640px) {
		article { padding-block: 24px; }
		a { grid-template-columns: 1fr; gap: 20px; }
		.caption { gap: 16px; }
		h2 { font-size: 26px; }
	}
`;

type Story = { title: string; copy: string; linkTitle: string; href: string; image?: string; width?: number; height?: number; alt?: string };

const stories: Story[] = [
	{
		title: "TIME100 Sports x Target",
		copy: "It’s TIME100 Sports’s first time honoring the greatest in the game, and Target’s first time as their official design partner.",
		linkTitle: "Target Becomes the Inaugural Design Partner of TIME100 Sports",
		href: "https://time.com/branded-content/target/target-the-inaugural-design-partner-of-time100-sports/",
		image: "sports",
		width: 2048,
		height: 1365,
		alt: "The TIME100 Sports event lounge designed by Target"
	},
	{
		title: "TIME100 Creators x Target",
		copy: "What happens when a retailer and a creator are on the same team? Target and Kahlana Barfield Brown show how it's done.",
		linkTitle: "How Target Backs Growing Brands, from TIME100 Creators to Kahlana Barfield Brown",
		href: "https://time.com/branded-content/target/how-target-backs-growing-brands/?utm_source=linkedin&utm_medium=paidsocial&utm_campaign=target",
		image: "creators",
		width: 1365,
		height: 2048,
		alt: "Two guests on the red carpet at TIME100 Creators"
	},
	{
		title: "TIME x L’Oréal Groupe: The Refill Movement",
		copy: "Same favorite formulas, smarter routine. L'Oréal makes the case for the refill.",
		linkTitle: "Product Refills Become the Next Smart Move in Beauty",
		href: "https://time.com/branded-content/loreal/product-refills-become-the-next-smart-move-in-beauty/"
	},
	{
		title: "TIME100 Next x Target",
		copy: "Great design shouldn't be a luxury. Target took that message to the TIME100 NEXT Gala.",
		linkTitle: "At TIME100 Next, Target Shares How It’s Supporting the Future of Great Design for All",
		href: "https://time.com/branded-content/target/time100-next-supporting-the-future-of-great-design-for-all/",
		image: "next",
		width: 2048,
		height: 1365,
		alt: "Two speakers on stage at TIME100 Next"
	}
];

export default function TimeMagazine() {
	return (
		<ProjectPage>
			<Introduction>
				<div>
					<p className="eyebrow">AGK PORTFOLIO</p>
					<h1>TIME Magazine</h1>
				</div>
				<p className="intro">I write branded content for TIME Studios, long-form stories and event coverage that put brand partners inside one of the most trusted names in media.</p>
			</Introduction>
			<Articles>
				{stories.map((story, index) => (
					<article key={story.href} className={story.image ? undefined : "text-only"}>
						<a href={story.href} target="_blank" rel="noopener noreferrer">
							{story.image && <div className="photograph">
								<Image src={`/assets/projects/time/${story.image}.webp`} unoptimized width={story.width} height={story.height} alt={story.alt ?? ""} priority={index === 0} />
							</div>}
							<div className="caption">
								<div>
									<h2>{story.title}</h2>
									<p>{story.copy}</p>
										<p className="link-title">{story.linkTitle}</p>
								</div>
								<span className="arrow" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 19 19 5M5 5h14v14" /></svg></span>
							</div>
						</a>
					</article>
				))}
			</Articles>
		</ProjectPage>
	);
}
