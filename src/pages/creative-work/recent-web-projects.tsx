import React from "react";
import Image from "next/image";
import styled from "@emotion/styled";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";
import PageTitle from "@/components/projectComponents/PageTitle/Index";
import ImageLightbox from "@/components/projectComponents/ImageLightbox/Index";
import { media } from "@/styles/breakpoints";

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

		&__media {
			position: relative;
			aspect-ratio: 16 / 10;
			border-radius: var(--radius-media);
			overflow: hidden;
			background: var(--surface-reading);
			border: 1px solid var(--border-subtle);
		}

		&__image {
			object-fit: contain;
			padding: 0.75rem;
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

			&__media {
				aspect-ratio: 4 / 3;
			}

			&__title {
				margin-bottom: 0.75rem;
				font-size: var(--font-size-h3);
			}

			&__body {
				line-height: 1.7;
			}
		}
	}
`;

const projects = [
 { name: "Nicklaus Children's Hospital", image: "/assets/whats-new-hero_2x.webp", body: "The families who look into Miami-based Nicklaus Children’s Hospital are usually up against some tough health circumstances, so our goal was to make their web experience as warm and comforting as possible. We redeveloped their UX story, lightened the copy and wrapped it all up in playful interaction design. (Rise Interactive, 2019)", credit: "Designer: Jon Larsen", award: "Award: 2020 Internet Advertising Competition Winner", featured: undefined },
 { name: "National Dairy Council", image: "/assets/dairy/dairygood homepage.webp", body: "Big ideas for big dairy. Start to finish UX and creative for U.S. Dairy Checkoff homepage and campaign landing pages (Rise Interactive, 2017-2019)", credit: "Designer: Deanna Devlin", award: undefined, featured: undefined },
 { name: "Cox Communications", image: "/assets/cox/Cox.webp", body: "It’s not just writing about internet packages—it’s helping people stay connected to what matters (especially during a pandemic). I write copy and create page storylines for all sorts of education, sales and campaign webpages on Cox.com. (FCB Chicago, 2019 - 2025)", credit: "Designers: Ben Ludwig, Peter DeGuzman, Daniel Eggert", award: undefined, featured: undefined },
 { name: "Found Fable Creative Co.", image: undefined, body: "My freelance studio brings the same strategic approach to businesses outside the agency world. It starts by getting to know the people behind the brand so the site sounds like them, then building the experience around what their audience actually needs.", credit: "Designer: Bob Kelly", featured: "Featured: Comhar Counseling (2026), MGV Law Firm (2026)", award: undefined }
];
const RecentWebProjects = () => {
	return (
		<ProjectPage>
			<PageTitle
				title="Websites + UX + Content Strategy"
				subtitle="I've led many web projects and .COM teams from brief to launch. This includes writing the copy, wireframing the story, partnering with UX and UI, and never losing sight of what the page actually needs to do: spark action or education."
			/>
			<ProjectList>
				{projects.map((project, index) => (
					<article className="web-project" key={project.name} style={project.image ? undefined : { gridTemplateColumns: "1fr" }}>
						{project.image && <div className="web-project__media">
							<ImageLightbox src={project.image} alt={project.name}>
								<Image
									className="web-project__image"
									src={project.image}
									alt={project.name}
									fill
									priority={index === 0}
									sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 1024px) calc(100vw - 48px), 58vw"
								/>
							</ImageLightbox></div>}
						<div>
							<h2 className="web-project__title">{project.name}</h2>
							<p className="web-project__body">{project.body}</p>
							{project.featured && <p className="web-project__credit">{project.featured}</p>}
							<p className="web-project__credit">{project.credit}</p>
							{project.award && <p className="web-project__credit">{project.award}</p>}
						</div>
					</article>
				))}
			</ProjectList>
		</ProjectPage>
	);
};

export default RecentWebProjects;
