import React from "react";
import MediaGrid from "@/components/projectComponents/MediaGrid/Index";
import NumberedContentSection from "@/components/projectComponents/NumberedContentSection/Index";
import ProjectPage from "@/components/projectComponents/ProjectPage/Index";
import PageTitle from "@/components/projectComponents/PageTitle/Index";

const sectionContent = [
	{
		label: "brief",
		body: `It's March 2020. Chicago is scared, and the city needs people to listen. The mask-on message had to cut through fear and division and actually move people to act.`
	},
	{
		label: "approach",
		body: `Chicago has always united around its teams, even when those teams don't agree on much. We borrowed that instinct and turned it into a public health rallying cry: mask up, social distance, play for each other.`
	},
	{
		label: "wins",
		body: `The campaign reached over 2 million Chicagoans. The city earned the title of best-masked city in the country and COVID-19 rates dropped; which, for a public health campaign like this, are the only stats that matter.`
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
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-23.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-25.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-08.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-05.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-27.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-33.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-30.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-32.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/lori-waaoht.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-04.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-34.webp"
	},
	{
		type: "image",
		src: "/assets/projects/city-of-chicago/be-safe-chi-page-20.webp"
	}
];

const CityOfChicago = () => {
	return (
		<ProjectPage>
			<PageTitle title="City of Chicago Department of Public Health" />
			<NumberedContentSection
				title={'City of Chicago: "One Home Team" Against COVID-19'}
				content={sectionContent}
			/>
			<MediaGrid media={media} />
		</ProjectPage>
	);
};

export default CityOfChicago;
