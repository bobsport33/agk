import React from "react";
import Image from "next/image";
import styled from "@emotion/styled";
import MediaGrid from "@/components/projectComponents/MediaGrid/Index";
import NumberedContentSection from "@/components/projectComponents/NumberedContentSection/Index";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";
import PageTitle from "@/components/projectComponents/PageTitle/Index";
import ImageLightbox from "@/components/projectComponents/ImageLightbox/Index";
import LaptopVideo from "@/components/projectComponents/LaptopVideo/Index";
import { media as breakpoints } from "@/styles/breakpoints";

const sectionContent = [
	{
		label: "brief",
		body: `Cox needed more than a campaign. They needed a new brand: new tagline, new voice and a new face to put it all together.`
	},
	{
		label: "approach",
		body: `"A Step Ahead" became the platform, and Iris became the proof of it. We didn't just create a spokesperson; we built a character whose whole existence embodied the idea. The "Who Is Iris" work gave her a world, a personality, and a reason to stick around.`
	},
	{
		label: "wins",
		body: `Brand scores went up. And Cox finally had something they hadn't had before: a spokesperson who connects, informs and inspires.`
	}
];
const sectionContent2 = [
	{
		label: "brief",
		body: `In 2021, Cox Communications entered the mobile market from scratch. No product awareness, no category presence. Just a brief and a deadline.`
	},
	{
		label: "approach",
		body: `We built the launch from the ground up, from TV and digital to a Super Bowl LVII launch. I was there from the start helping guide the brand, but my main focus was .COM: translating a new brand voice into a site that could do real work: explain a new product, earn trust and convert a skeptical audience who already had a carrier.`
	},
	{
		label: "wins",
		body: `Cox Mobile launched with a fully realized brand presence and a web presence that made the case clearly enough to move people. A new product in a crowded category--introduced like they'd always been there.`
	}
];

const media: {
	type: "image" | "video";
	src: string;
	alt?: string;
	poster?: string;
}[] = [
	{
		type: "video",
		src: "/assets/projects/cox/video-1.mp4",
		poster: "/assets/projects/cox/billboard.webp"
	}

	// {
	// 	type: "video",
	// 	src: "https://www.youtube.com/watch?v=65OVFamsypA&t=2s",
	// 	alt: "Rider"
	// }
];
const media2: {
	type: "image" | "video" | "youtube";
	src: string;
	alt?: string;
	poster?: string;
	shape?: "landscape";
	position?: "top-left";
}[] = [
	{
		type: "image",
		src: "/assets/projects/cox/lamb.webp",
		alt: "Cox Mobile campaign",
		shape: "landscape",
		position: "top-left"
	},
	{
		type: "youtube",
		src: "https://www.youtube.com/watch?v=65OVFamsypA&t=2s",
		alt: "Rider",
		shape: "landscape"
	},
	{
		type: "video",
		src: "/assets/projects/cox/video-2.mp4",
		poster: "/assets/projects/cox/lamb.webp",
		shape: "landscape"
	}
];

const dotComWork = "Upgrading wifi capacity for gamers. Introducing smart home devices. Quick tech support. Rebuilding a new buyflow. I’ve seen just about every brief come through in my 7 years leading copy and creative for the .COM practice, but the goal remains the same each one: make it easy and enjoyable for people to shop and learn across Cox’s .COM world. Here are a few of my favorites from over the years:";

const favoritePages = [
	{ src: "/assets/projects/cox/dotcom-page-1.webp", alt: "Cox.com page, full length" },
	{ src: "/assets/projects/cox/dotcom-page-2.webp", alt: "Cox.com page, full length" },
	{ src: "/assets/projects/cox/dotcom-page-3.webp", alt: "Cox.com page, full length" }
];

const DotCom = styled.section`
	display: flex;
	flex-direction: column;
	gap: 1.35rem;

	.dot-com__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-project-section);
		font-weight: var(--weight-heading);
		line-height: 1.15;
		color: var(--text-heading, var(--color-ink, #1a1a1a));
		text-align: center;
	}

	.dot-com__intro {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		gap: clamp(1.5rem, 4vw, 3.5rem);
		align-items: center;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border-subtle, #1a1a1a33);
	}

	.dot-com__label {
		display: inline-block;
		margin-bottom: 0.5rem;
		font-size: var(--font-size-small);
		font-weight: var(--weight-medium);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--text-secondary, #243d3c);
	}

	.dot-com__body {
		margin: 0;
		font-size: var(--font-size-body);
		line-height: 1.65;
		color: var(--text-body, var(--color-ink, #1a1a1a));
		max-width: 65ch;
	}

	.dot-com__pages {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1rem, 2vw, 1.5rem);
	}

	.dot-com__tile {
		position: relative;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		border-radius: var(--radius-media);
		border: 1px solid var(--border-subtle);
		background: #fff;

		img {
			object-fit: cover;
			object-position: top center;
		}
	}

	${breakpoints.tablet} {
		.dot-com__intro { grid-template-columns: 1fr; }
	}

	${breakpoints.mobile} {
		.dot-com__pages { grid-template-columns: 1fr; }
	}
`;

const CoxCommunications = () => {
	return (
		<ProjectPage>
			<PageTitle title="Cox Internet & Cox Mobile" />
			<NumberedContentSection
				title={'Cox Internet: "A Step Ahead" Brand Evolution'}
				content={sectionContent}
				images={[
					{
						src: "/assets/projects/cox/billboard.webp",
						alt: "Cox billboard",
						fit: "contain"
					},
					{ src: "/assets/projects/cox/connected-home.webp", alt: "Cox connected home experience" },
					{ src: "/assets/projects/cox/connected-home-interface.webp", alt: "Cox connected home interface" }
				]}
			/>
			<MediaGrid media={media} />
			<NumberedContentSection
				title="Cox Mobile: Product & Brand Launch"
				content={sectionContent2}
			/>
			<MediaGrid media={media2} columns={3} />
			<DotCom aria-labelledby="cox-dot-com-title">
				<h2 className="dot-com__title" id="cox-dot-com-title">CoxCommunications.com</h2>
				<div className="dot-com__intro">
					<div>
						<div className="dot-com__label">the work.</div>
						<p className="dot-com__body">{dotComWork}</p>
					</div>
					<LaptopVideo src="/assets/projects/cox/dotcom-walkthrough.mp4" poster="/assets/projects/cox/dotcom-walkthrough-poster.webp" label="Cox.com page walkthrough" sizes="(max-width: 1024px) calc(100vw - 48px), 50vw" />
				</div>
				<div className="dot-com__pages">
					{favoritePages.map((page) => (
						<div className="dot-com__tile" key={page.src}>
							<ImageLightbox src={page.src} alt={page.alt}>
								<Image src={page.src} alt={page.alt} fill sizes="(max-width: 640px) calc(100vw - 36px), 33vw" />
							</ImageLightbox>
						</div>
					))}
				</div>
			</DotCom>
		</ProjectPage>
	);
};

export default CoxCommunications;
