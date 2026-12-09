/** Grid lines for a tile: columns and rows are 1-based start/end lines. */
export interface TileArea { col: [number, number]; row: [number, number] }

export interface PortfolioProject {
	id: string;
	client: string;
	href: string;
	imageUrl?: string;
	alt: string;
	description: string;
	actionLabel?: string;
	external?: boolean;
	compact?: boolean;
	/** Bento placement: 12-column grid on desktop, 6-column grid on tablet. */
	layout: { desktop: TileArea; tablet: TileArea; mobileAspect: string };
	objectFit?: "cover" | "contain";
	objectPosition?: string;
	/** Inset for contained artwork, so small logos sit inside the tile instead of touching its edges. */
	imagePadding?: string;
	/** Tile background behind contained artwork. */
	background?: string;
}

const entries = [
 { id: "time-magazine", client: "TIME Magazine x Target", href: "/creative-work/time", imageUrl: "/assets/time-target.jpg", description: "Branded content" },
 { id: "harley-davidson", client: "Harley-Davidson", href: "/creative-work/harley-davidson", imageUrl: "/assets/HD-logo-folio 2.webp", description: "FCB Chicago" },
 { id: "recent-web-projects", client: "Web Projects", href: "/creative-work/recent-web-projects", imageUrl: "/assets/Capture.webp", description: "Michaels Crafts, Nicklaus Children’s Hospital, and more" },
 { id: "cox-communications", client: "Cox Internet & Mobile", href: "/creative-work/cox-communications", imageUrl: "/assets/cox-logo-folio-1.webp", description: "FCB Chicago" },
 { id: "city-of-chicago", client: "City of Chicago", href: "/creative-work/city-of-chicago", imageUrl: "/assets/chi-logo-folio-1.webp", description: "FCB Chicago" },
 { id: "converse", client: "Converse", href: "/creative-work/converse", imageUrl: "/assets/converseLogo.webp", description: "Rise Interactive", objectFit: "contain" as const, imagePadding: "36px 28px", background: "#ffffff" },
 { id: "thunder-valley", client: "Thunder Valley Casino Resort", href: "/creative-work/thunder-valley", imageUrl: "/assets/TVCR cover photo logo.webp", description: "RPM Advertising", objectPosition: "50% 100%" },
 { id: "found-fable", client: "Found Fable Creative Co.", href: "https://foundfablecreative.com/", description: "Check out more at my freelance studio", external: true, background: "var(--portfolio-studio)" },
];
// Desktop: large Harley, wide TIME and Web, tall Cox; four lower tiles complete the rectangle.
// Tablet: Harley and Cox share the first block; the remaining projects form paired rows.
const layouts: PortfolioProject["layout"][] = [
 { desktop: { col: [5, 10], row: [1, 3] }, tablet: { col: [1, 4], row: [5, 7] }, mobileAspect: "3 / 2" },
 { desktop: { col: [1, 5], row: [1, 6] }, tablet: { col: [1, 5], row: [1, 5] }, mobileAspect: "1" },
 { desktop: { col: [5, 10], row: [3, 6] }, tablet: { col: [4, 7], row: [5, 7] }, mobileAspect: "3 / 2" },
 { desktop: { col: [10, 13], row: [1, 6] }, tablet: { col: [5, 7], row: [1, 5] }, mobileAspect: "4 / 5" },
 { desktop: { col: [1, 4], row: [6, 10] }, tablet: { col: [1, 4], row: [7, 10] }, mobileAspect: "1" },
 { desktop: { col: [4, 7], row: [6, 10] }, tablet: { col: [1, 4], row: [10, 13] }, mobileAspect: "3 / 2" },
 { desktop: { col: [7, 10], row: [6, 10] }, tablet: { col: [4, 7], row: [7, 10] }, mobileAspect: "1" },
 { desktop: { col: [10, 13], row: [6, 10] }, tablet: { col: [4, 7], row: [10, 13] }, mobileAspect: "1" },
];

export const projects: PortfolioProject[] = entries.map<PortfolioProject>((entry, index) => ({
 ...entry, alt: entry.client, compact: entry.id === "time-magazine", layout: layouts[index],
}));