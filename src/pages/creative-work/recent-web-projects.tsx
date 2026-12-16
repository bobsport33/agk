import React from "react";
import Image from "next/image";
import styled from "@emotion/styled";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";
import PageTitle from "@/components/projectComponents/PageTitle/Index";
import ImageLightbox from "@/components/projectComponents/ImageLightbox/Index";
import { media } from "@/styles/breakpoints";

const ASSETS = "/assets/web-projects";

const ProjectList = styled.section`
	display: flex;
	flex-direction: column;
	border-top: 1px solid var(--border-subtle);

	.web-project {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.85fr);
		gap: clamp(1.5rem, 4vw, 3.5rem);
		align-items: center;
		padding: clamp(1.75rem, 3.5vw, 3.25rem) 0;
		border-bottom: 1px solid var(--border-subtle);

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

		&__title {
			margin-bottom: 1rem;
			font-family: var(--font-display);
			font-size: var(--font-size-h2);
			font-weight: var(--weight-heading);
			line-height: 1.15;
			color: var(--text-heading);
		}

		&__body {
			font-size: var(--font-size-body);
			line-height: var(--leading-body);
			color: var(--text-body);
		}

		&__credit {
			margin-top: 1rem;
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

	/* Video plays inside the MacBook mockup's screen, as on the live site. */
	.laptop {
		position: relative;

		&__frame {
			display: block;
			width: 100%;
			height: auto;
		}

		&__screen {
			position: absolute;
			left: 12.08%;
			top: 7.13%;
			width: 75.78%;
			height: 79.81%;
			object-fit: cover;
			object-position: top center;
			background: #fff;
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
	}

	${media.mobile} {
		.web-project {
			gap: 1.25rem;
			padding: 1.5rem 0;

			&__title {
				margin-bottom: 0.75rem;
				font-size: var(--font-size-h3);
			}

			&__body {
				line-height: 1.7;
			}

			&__gallery-grid--wide,
			&__gallery-grid--pages {
				grid-template-columns: 1fr;
			}
		}
	}
`;

type GalleryImage = { src: string; width: number; height: number; alt: string; maxWidth?: number };

type Project = {
	name: string;
	body: string;
	credit: string;
	award?: string;
	featured?: string;
	video?: { src: string; poster: string; label: string };
	image?: GalleryImage;
	gallery?: { intro?: string; layout: "wide" | "pages"; images: GalleryImage[] };
};

const projects: Project[] = [
	{
		name: "Nicklaus Children's Hospital",
		body: "The families who look into Miami-based Nicklaus Children’s Hospital are usually up against some tough health circumstances, so our goal was to make their web experience as warm and comforting as possible. We redeveloped their UX story, lightened the copy and wrapped it all up in playful interaction design. (Rise Interactive, 2019)",
		credit: "Designer: Jon Larsen",
		award: "Award: 2020 Internet Advertising Competition Winner",
		video: { src: `${ASSETS}/nicklaus.mp4`, poster: `${ASSETS}/nicklaus-poster.webp`, label: "Nicklaus Children's Hospital website walkthrough" }
	},
	{
		name: "National Dairy Council",
		body: "Big ideas for big dairy. Start to finish UX and creative for U.S. Dairy Checkoff homepage and campaign landing pages (Rise Interactive, 2017-2019)",
		credit: "Designer: Deanna Devlin",
		image: { src: `${ASSETS}/dairy.webp`, width: 1532, height: 808, alt: "Dairy Checkoff homepage on desktop and mobile" },
		video: { src: `${ASSETS}/dairy.mp4`, poster: `${ASSETS}/dairy-poster.webp`, label: "Undeniably Dairy campaign page walkthrough" }
	},
	{
		// Copy taken from the live anastasiaguletsky.com page; no Michaels copy existed in the new site copy.
		name: "Michaels",
		body: "Inspiring everyday creativity, one campaign at a time. Managed day-to-day social and video ads for Michaels Crafts, and launched the Michaels Weddings web experience. (Rise Interactive, 2017-2019)",
		credit: "Designer: Deanna Devlin",
		image: { src: `${ASSETS}/michaels-weddings-badge.webp`, width: 400, height: 384, alt: "Michaels Weddings: Say “I do” to DIY", maxWidth: 400 },
		gallery: {
			layout: "wide",
			images: [
				{ src: `${ASSETS}/michaels-wedding-style-quiz.webp`, width: 1796, height: 998, alt: "Michaels Weddings style quiz on desktop and mobile" },
				{ src: `${ASSETS}/michaels-social-to-landing.webp`, width: 1868, height: 1050, alt: "Michaels Weddings social ad leading to a mobile landing page" },
				{ src: `${ASSETS}/michaels-social-ads.webp`, width: 1644, height: 924, alt: "Michaels wedding style quiz social ads" },
				{ src: `${ASSETS}/michaels-pinterest.webp`, width: 1866, height: 1050, alt: "Michaels wedding style Pinterest pins" }
			]
		}
	},
	{
		name: "Cox Communications",
		body: "It’s not just writing about internet packages—it’s helping people stay connected to what matters (especially during a pandemic). I write copy and create page storylines for all sorts of education, sales and campaign webpages on Cox.com. (FCB Chicago, 2019 - 2025)",
		credit: "Designers: Ben Ludwig, Peter DeGuzman, Daniel Eggert",
		video: { src: `${ASSETS}/cox.mp4`, poster: `${ASSETS}/cox-poster.webp`, label: "Cox.com page walkthrough" },
		gallery: {
			intro: "some of my favorite pages:",
			layout: "pages",
			images: [
				{ src: `${ASSETS}/cox-favorite-1.webp`, width: 1340, height: 5801, alt: "Cox.com page, full length" },
				{ src: `${ASSETS}/cox-favorite-2.webp`, width: 1340, height: 4755, alt: "Cox.com page, full length" },
				{ src: `${ASSETS}/cox-favorite-3.webp`, width: 1340, height: 5732, alt: "Cox.com page, full length" }
			]
		}
	},
	{
		name: "Found Fable Creative Co.",
		body: "My freelance studio brings the same strategic approach to businesses outside the agency world. It starts by getting to know the people behind the brand so the site sounds like them, then building the experience around what their audience actually needs.",
		credit: "Designer: Bob Kelly",
		featured: "Featured: Comhar Counseling (2026), MGV Law Firm (2026)"
	}
];

function LaptopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
	return (
		<div className="laptop">
			<Image className="laptop__frame" src={`${ASSETS}/laptop-frame.webp`} alt="" width={1416} height={842} sizes="(max-width: 1024px) calc(100vw - 48px), 58vw" />
			<video className="laptop__screen" src={src} poster={poster} aria-label={label} autoPlay muted loop playsInline preload="metadata" />
		</div>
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
					const hasMedia = Boolean(project.video || project.image);
					return (
						<article className={`web-project${hasMedia ? "" : " web-project--text-only"}`} key={project.name}>
							{hasMedia && <div className="web-project__media">
								{project.image && <div style={project.image.maxWidth ? { maxWidth: project.image.maxWidth, marginInline: "auto" } : undefined}>
									<ImageLightbox src={project.image.src} alt={project.image.alt}>
										<Image className="web-project__image" src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} priority={index === 0} sizes="(max-width: 1024px) calc(100vw - 48px), 58vw" />
									</ImageLightbox>
								</div>}
								{project.video && <LaptopVideo {...project.video} />}
							</div>}
							<div>
								<h2 className="web-project__title">{project.name}</h2>
								<p className="web-project__body">{project.body}</p>
								{project.featured && <p className="web-project__credit">{project.featured}</p>}
								<p className="web-project__credit">{project.credit}</p>
								{project.award && <p className="web-project__credit">{project.award}</p>}
							</div>
							{project.gallery && <div className="web-project__gallery">
								{project.gallery.intro && <p className="web-project__gallery-intro">{project.gallery.intro}</p>}
								<div className={`web-project__gallery-grid web-project__gallery-grid--${project.gallery.layout}`}>
									{project.gallery.images.map((image) => (
										<div className="web-project__tile" key={image.src}>
											<ImageLightbox src={image.src} alt={image.alt}>
												{project.gallery!.layout === "pages"
													? <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) calc(100vw - 36px), 33vw" />
													: <Image className="web-project__image" src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 640px) calc(100vw - 36px), 50vw" />}
											</ImageLightbox>
										</div>
									))}
								</div>
							</div>}
						</article>
					);
				})}
			</ProjectList>
		</ProjectPage>
	);
};

export default RecentWebProjects;
