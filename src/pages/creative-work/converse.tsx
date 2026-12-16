import React from "react";
import MediaGrid from "@/components/projectComponents/MediaGrid/Index";
import NumberedContentSection from "@/components/projectComponents/NumberedContentSection/Index";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";
import PageTitle from "@/components/projectComponents/PageTitle/Index";

const sectionContent = [
	{
		label: "brief",
		body: `Converse speaks to everyone from NBA players to toddlers to fashion kids in Tokyo. The challenge: make it all sound like the same brand without making it all sound the same.`
	},
	{
		label: "approach",
		body: `We developed a voice framework flexible enough to stretch across audiences: same DNA, different dial settings. Basketball gets heat. Kids get joy. Platform fashion gets edge. But the attitude underneath? Always Converse.`
	},
	{
		label: "wins",
		body: `Consistent brand voice across social content for three distinct product lines—without losing what makes each one resonate with its own crowd.`
	}
];
const media: {
	type: "image" | "video";
	src: string;
	alt?: string;
	poster?: string;
}[] = [
	{
		type: "image",
		src: "/assets/projects/converse/social-01.webp",
		alt: "Converse social campaign"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-02.webp",
		alt: "Converse social campaign"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-03.webp",
		alt: "Converse social campaign"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-04.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-05.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-06.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-07.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-08.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-09.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-10.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-11.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-12.webp"
	},
	{
		type: "image",
		src: "/assets/projects/converse/social-13.webp"
	}
];

const Converse = () => {
	return (
		<ProjectPage>
			<PageTitle title="Converse" />
			<NumberedContentSection
				title="Social Copy & Tone Guidelines"
				content={sectionContent}
			/>
			<MediaGrid media={media} />
		</ProjectPage>
	);
};

export default Converse;