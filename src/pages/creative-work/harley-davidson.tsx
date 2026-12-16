import React from "react";
import MediaGrid from "@/components/projectComponents/MediaGrid/Index";
import NumberedContentSection from "@/components/projectComponents/NumberedContentSection/Index";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";
import PageTitle from "@/components/projectComponents/PageTitle/Index";

const sectionContent = [
	{
		label: "brief",
		body: `Harley's 2024 lineup brought real innovation: new tech, new specs, 12+ bikes.
           We needed one unifying platform that could scale across all of them without
           flattening what made each model distinct.`
	},
	{
		label: "approach",
		body: `"Ride Into a New Era" worked on two levels: the product evolution riders could
           see in the specs, and the personal one they'd feel on the road. Each execution
           was tuned to its bike's personality while staying anchored to the same idea.`
	},
	{
		label: "wins",
		body: `The campaign scaled seamlessly from launch through programmatic display across
           the massive lineup of digital assets. One platform. Twelve bikes. Zero identity crises.`
	}
];
const sectionContent2 = [
	{
		label: "brief",
		body: `Harley was showing up in inboxes but saying nothing. Product-forward, promo-heavy, and completely disconnected from the brand people actually love.
`
	},
	{
		label: "approach",
		body: `We recentered the CRM content strategy around freedom; not as a tagline, but as a storytelling lens. Every send asked: how does this product, this moment, this offer connect to why riders ride?`
	},
	{
		label: "wins",
		body: `The emails started sounding like Harley again. CTR improved, sales lift followed, and the CRM practice moved forward with soul.`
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
		src: "/assets/projects/harley-davidson/flhx-request-quote.mp4",
		poster: "/assets/projects/harley-davidson/launch-frame-2.webp"
	},
	{
		type: "video",
		src: "/assets/projects/harley-davidson/ra1250se-test-ride.mp4",
		poster: "/assets/projects/harley-davidson/ra1250se-still.webp"
	},
	{
		type: "video",
		src: "/assets/projects/harley-davidson/rh975s-test-ride.mp4",
		poster: "/assets/projects/harley-davidson/rh975s-still.webp"
	},
	{
		type: "image",
		src: "/assets/projects/harley-davidson/rh975s-still.webp",
		alt: "Rider"
	},
	{
		type: "image",
		src: "/assets/projects/harley-davidson/ra1250se-still.webp",
		alt: "Rider"
	},
	{
		type: "image",
		src: "/assets/projects/harley-davidson/ra1250se-static.webp",
		alt: "Rider"
	}
	// {
	// 	type: "image",
	// 	src: "/assets/projects/harley-davidson/bike-detail.webp",
	// 	alt: "Rider"
	// }
];

const HarleyDavidson: React.FC = () => {
	return (
		<ProjectPage>
			<PageTitle title="Harley-Davidson Motorcycles" />
			<NumberedContentSection
				title={'Model Year 2024 Launch: "Ride Into a New Era"'}
				content={sectionContent}
				images={[
					{
						src: "/assets/projects/harley-davidson/launch-frame-3.webp",
						alt: "Harley-Davidson 2024 Street Glide launch",
						background: "#000"
					},
					{
						src: "/assets/projects/harley-davidson/launch-frame-2.webp",
						alt: "Harley 2024 Launch",
						background: "#000"
					},
					{
						src: "/assets/projects/harley-davidson/bike-detail.webp",
						alt: "Bike detail",
						background: "#000"
					}
				]}
			/>
			<MediaGrid media={media} />
			<NumberedContentSection
				title="Brand Email/CRM"
				content={sectionContent2}
				images={[
					{ src: "/assets/projects/harley-davidson/email-flex.webp" },
					{ src: "/assets/projects/harley-davidson/email-helmet-month.webp" },
					{ src: "/assets/projects/harley-davidson/email-road-glide-limited.webp" },
					{ src: "/assets/projects/harley-davidson/email-visa-2.webp" },
					{ src: "/assets/projects/harley-davidson/email-visa.webp" }
				]}
			/>
		</ProjectPage>
	);
};

export default HarleyDavidson;
