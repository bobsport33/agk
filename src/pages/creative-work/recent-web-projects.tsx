import React from "react";
import Image from "next/image";
import styled from "@emotion/styled";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";
import PageTitle from "@/components/projectComponents/PageTitle/Index";
import ImageLightbox from "@/components/projectComponents/ImageLightbox/Index";
import LaptopVideo from "@/components/projectComponents/LaptopVideo/Index";
import LaptopScroll from "@/components/projectComponents/LaptopScroll/Index";
import { media } from "@/styles/breakpoints";

const ASSETS = "/assets/projects/web-projects";

const ProjectList = styled.section`
	display: flex;
	flex-direction: column;
	border-top: 1px solid var(--border-subtle);

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
	}

	.web-project {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
		gap: clamp(1.5rem, 4vw, 4rem);
		/* Top-align so every title starts on the same line as its media, instead of floating mid-column. */
		align-items: start;
		padding: clamp(2.5rem, 5vw, 4.5rem) 0;
		border-bottom: 1px solid var(--border-subtle);

		/* ProjectFooter draws its own rule; avoid a doubled line before it. */
		&:last-of-type {
			border-bottom: 0;
			padding-bottom: clamp(1rem, 2vw, 1.5rem);
		}

		&:nth-of-type(even) {
			grid-template-columns: minmax(300px, 0.85fr) minmax(0, 1.15fr);
		}

		&:nth-of-type(even) .web-project__media {
			order: 2;
		}

		&--text-only,
		&--text-only:nth-of-type(even) {
			grid-template-columns: 1fr;
		}

		&__media {
			position: relative;
			display: flex;
			flex-direction: column;
			gap: clamp(1rem, 2vw, 1.5rem);
			min-width: 0;
		}

		&__image {
			display: block;
			width: 100%;
			height: auto;
		}

		&__copy {
			display: flex;
			flex-direction: column;
			min-width: 0;
		}

		&__title {
			margin: 0;
			font-family: var(--font-display);
			font-size: clamp(2rem, 3vw, 2.75rem);
			font-weight: var(--weight-heading);
			line-height: 1.08;
			letter-spacing: -0.02em;
			color: var(--text-heading);
			text-wrap: balance;
		}

		&__type {
			display: block;
			margin-top: 0.75rem;
			font-family: var(--font-body);
			font-size: var(--font-size-small);
			font-weight: var(--weight-medium);
			line-height: 1.4;
			letter-spacing: 0.1em;
			text-transform: uppercase;
			color: var(--text-secondary, var(--text-muted));
		}

		&__body {
			max-width: 60ch;
			margin-top: 1.25rem;
			font-size: var(--font-size-body);
			line-height: var(--leading-body);
			color: var(--text-body);
		}

		&__meta {
			display: flex;
			flex-direction: column;
			gap: 0.25rem;
			margin-top: 1.25rem;
			padding-top: 1rem;
			border-top: 1px solid var(--border-subtle);
			max-width: 60ch;
		}

		&__credit {
			margin: 0;
			font-size: var(--font-size-small);
			line-height: 1.6;
			color: var(--text-muted);
		}

		&__gallery {
			grid-column: 1 / -1;
			order: 3;
			min-width: 0;
		}

		&__gallery-intro {
			margin-bottom: 1rem;
			font-size: var(--font-size-body);
			font-weight: 600;
			color: var(--text-heading);
		}

		&__gallery-grid {
			display: grid;
			gap: clamp(1rem, 2vw, 1.5rem);
		}

		&__gallery-grid--wide {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		&__gallery-grid--pages {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		&__gallery-grid--row {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			align-items: start;
		}

		&__tile {
			position: relative;
			overflow: hidden;
			border-radius: var(--radius-media);
			border: 1px solid var(--border-subtle);
			background: #fff;
		}

		&__gallery-grid--pages &__tile {
			aspect-ratio: 4 / 3;
		}

		&__gallery-grid--pages &__tile img {
			object-fit: cover;
			object-position: top center;
		}
	}

	${media.tablet} {
		.web-project,
		.web-project:nth-of-type(even) {
			grid-template-columns: 1fr;
		}

		.web-project:nth-of-type(even) .web-project__media {
			order: 0;
		}

		.web-project__gallery-grid--row {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	${media.mobile} {
		.web-project {
			gap: 1.25rem;
			padding: 1.5rem 0;

			&__title {
				font-size: 1.75rem;
			}

			&__body {
				line-height: 1.7;
			}

			&__gallery-grid--wide,
			&__gallery-grid--pages,
			&__gallery-grid--row {
				grid-template-columns: 1fr;
			}
		}
	}
`;

type GalleryImage = {
	src: string;
	width: number;
	height: number;
	alt: string;
	maxWidth?: number;
};

type Project = {
	name: string;
	body: string;
	credit: string;
	award?: string;
	featured?: string;
	video?: { src: string; poster: string; label: string };
	/** Full-page screenshot that scrolls inside the laptop mockup. */
	scroll?: { src: string; width: number; height: number; label: string };
	image?: GalleryImage;
	gallery?: {
		intro?: string;
		layout: "wide" | "pages" | "row";
		images: GalleryImage[];
	};
};

const projects: Project[] = [
	{
		name: "Nicklaus Children's Hospital, Website Redesign",
		body: "The families who look into Miami-based Nicklaus Children’s Hospital are usually up against some tough health circumstances, so our goal was to make their web experience as warm and comforting as possible. We redeveloped their UX story, lightened the copy and wrapped it all up with a playful interaction design. (Rise Interactive)",
		credit: "Designer: Jon Larsen",
		award: "Award: 2020 Internet Advertising Competition Winner",
		video: {
			src: `${ASSETS}/nicklaus.mp4`,
			poster: `${ASSETS}/nicklaus-poster.webp`,
			label: "Nicklaus Children's Hospital website walkthrough"
		}
	},
	{
		name: "Michaels Weddings, Website & Social",
		body: "Michaels asked us to launch Michaels Weddings, their new DIY sub-brand. I'm an avid crafter and was getting married that year, so it was an easy \"I Do.\" We built the brand, the UX/UI flow, shoppable social ads and a wedding style quiz that over 50,000 people completed in the first 2 months. ROAS on the ads that led to the quiz went up 44%.",
		credit: "Designer: Deanna Devlin",
		scroll: {
			src: `${ASSETS}/michaels-weddings-site.webp`,
			width: 1400,
			height: 5568,
			label: "Michaels Weddings homepage, scrolling from top to bottom"
		},
		gallery: {
			layout: "row",
			images: [
				{
					src: `${ASSETS}/michaels-wedding-style-quiz.webp`,
					width: 1796,
					height: 998,
					alt: "Michaels Weddings style quiz on desktop and mobile"
				},
				{
					src: `${ASSETS}/michaels-social-to-landing.webp`,
					width: 1868,
					height: 1050,
					alt: "Michaels Weddings social ad leading to a mobile landing page"
				},
				{
					src: `${ASSETS}/michaels-social-ads.webp`,
					width: 1644,
					height: 924,
					alt: "Michaels wedding style quiz social ads"
				},
				{
					src: `${ASSETS}/michaels-pinterest.webp`,
					width: 1866,
					height: 1050,
					alt: "Michaels wedding style Pinterest pins"
				}
			]
		}
	},
	{
		name: "Infographic Samples: TransUnion, BrightStar Care",
		body: "My forte is making tough stuff easy to understand. I think we can all agree credit scores and senior care are up there. It may not be glamorous, but I’m proud of it because I like to think it made life just a little bit easier for someone out there.",
		credit: "Designer: Deanna Devlin"
	},
	{
		name: "National Dairy Council, Website Redesign & Landing Page Builds",
		body: "Big ideas for big dairy. Start to finish UX and creative for U.S. Dairy Checkoff homepage and their six campaign landing pages. (Rise Interactive)",
		credit: "Designer: Deanna Devlin",
		image: {
			src: `${ASSETS}/dairy.webp`,
			width: 1532,
			height: 808,
			alt: "Dairy Checkoff homepage on desktop and mobile"
		},
		video: {
			src: `${ASSETS}/dairy.mp4`,
			poster: `${ASSETS}/dairy-poster.webp`,
			label: "Undeniably Dairy campaign page walkthrough"
		}
	}
	// {
	// 	name: "Found Fable Creative Co.",
	// 	body: "My freelance studio brings the same strategic approach to businesses outside the agency world. It starts by getting to know the people behind the brand so the site sounds like them, then building the experience around what their audience actually needs.",
	// 	credit: "Designer: Bob Kelly",
	// 	featured: "Featured: Comhar Counseling (2026), MGV Law Firm (2026)"
	// }
];

/** "Client, Project type" from the copy doc: client is the heading, the project type sits under it as a label. */
function SplitTitle({ name }: { name: string }) {
	const split = name.indexOf(", ");
	if (split === -1 || name.includes(": ")) return <h2 className="web-project__title">{name}</h2>;
	return (
		<h2 className="web-project__title">
			{name.slice(0, split)}
			<span className="visually-hidden">, </span>
			<span className="web-project__type">{name.slice(split + 2)}</span>
		</h2>
	);
}

const RecentWebProjects = () => {
	return (
		<ProjectPage>
			<PageTitle
				title="Websites + UX + Content Strategy"
				subtitle="I've led many web projects and .COM teams from brief to launch. This includes writing the copy, wireframing the story, partnering with UX and UI, and never losing sight of what the page actually needs to do: spark action or education."
			/>
			<ProjectList>
				{projects.map((project, index) => {
					const hasMedia = Boolean(project.video || project.image || project.scroll);
					return (
						<article
							className={`web-project${hasMedia ? "" : " web-project--text-only"}`}
							key={project.name}
						>
							{hasMedia && (
								<div className="web-project__media">
									{project.image && (
										<div
											style={
												project.image.maxWidth
													? {
															maxWidth:
																project.image
																	.maxWidth,
															marginInline: "auto"
														}
													: undefined
											}
										>
											<ImageLightbox
												src={project.image.src}
												alt={project.image.alt}
											>
												<Image
													className="web-project__image"
													src={project.image.src}
													alt={project.image.alt}
													width={project.image.width}
													height={
														project.image.height
													}
													priority={index === 0}
													sizes="(max-width: 1024px) calc(100vw - 48px), 58vw"
												/>
											</ImageLightbox>
										</div>
									)}
									{project.scroll && (
										<LaptopScroll {...project.scroll} />
									)}
									{project.video && (
										<LaptopVideo {...project.video} />
									)}
								</div>
							)}
							<div className="web-project__copy">
								<SplitTitle name={project.name} />
								<p className="web-project__body">
									{project.body}
								</p>
								<div className="web-project__meta">
									{project.featured && (
										<p className="web-project__credit">
											{project.featured}
										</p>
									)}
									<p className="web-project__credit">
										{project.credit}
									</p>
									{project.award && (
										<p className="web-project__credit">
											{project.award}
										</p>
									)}
								</div>
							</div>
							{project.gallery && (
								<div className="web-project__gallery">
									{project.gallery.intro && (
										<p className="web-project__gallery-intro">
											{project.gallery.intro}
										</p>
									)}
									<div
										className={`web-project__gallery-grid web-project__gallery-grid--${project.gallery.layout}`}
									>
										{project.gallery.images.map((image) => (
											<div
												className="web-project__tile"
												key={image.src}
											>
												<ImageLightbox
													src={image.src}
													alt={image.alt}
												>
													{project.gallery!.layout ===
													"pages" ? (
														<Image
															src={image.src}
															alt={image.alt}
															fill
															sizes="(max-width: 640px) calc(100vw - 36px), 33vw"
														/>
													) : (
														<Image
															className="web-project__image"
															src={image.src}
															alt={image.alt}
															width={image.width}
															height={
																image.height
															}
															sizes={project.gallery!.layout === "row" ? "(max-width: 640px) calc(100vw - 36px), (max-width: 1024px) 50vw, 25vw" : "(max-width: 640px) calc(100vw - 36px), 50vw"}
														/>
													)}
												</ImageLightbox>
											</div>
										))}
									</div>
								</div>
							)}
						</article>
					);
				})}
			</ProjectList>
		</ProjectPage>
	);
};

export default RecentWebProjects;
