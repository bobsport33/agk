import Image from "next/image";
import styled from "@emotion/styled";
import { clientLogos, clientNames } from "@/content/portfolio";
import { PortfolioContainer } from "./shared";

const Section = styled.section`
	padding-block: clamp(56px, 6vw, 88px);
	background: var(--color-paper);
	h2 { max-width: 15ch; margin-bottom: 40px; font-size: clamp(40px, 4.6vw, 68px); font-weight: 800; line-height: 1; }
	ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border-top: 1px solid var(--border-subtle); border-left: 1px solid var(--border-subtle); }
	li { display: flex; align-items: center; justify-content: center; min-width: 0; min-height: 148px; padding: 24px; border-right: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); }
	img { max-width: 100%; width: auto; max-height: 80px; object-fit: contain; mix-blend-mode: multiply; }
	span { max-width: 18ch; text-align: center; font-family: var(--font-display); font-size: clamp(15px, 1.5vw, 21px); font-weight: 600; line-height: 1.25; letter-spacing: -.02em; overflow-wrap: break-word; }
	@media (max-width: 1024px) { ul { grid-template-columns: repeat(4, minmax(0, 1fr)); } li { min-height: 132px; padding: 20px; } }
	@media (max-width: 640px) { ul { grid-template-columns: repeat(2, minmax(0, 1fr)); } li { min-height: 124px; padding: 20px; } h2 { margin-bottom: 28px; } span { font-size: 17px; } img { max-height: 70px; } }
`;

export function ClientWall() {
	return <Section className="portfolio-clients" aria-labelledby="clients-title">
		<PortfolioContainer>
			<h2 id="clients-title">some of my many voices</h2>
			<ul>{clientNames.map(client => {
				const logo = client.file ? clientLogos.find(item => item.file === client.file) : undefined;
				return <li key={client.name}>{logo ? <Image src={`/assets/clients/${logo.file}.webp`} alt={client.name} width={logo.width} height={logo.height} sizes="(max-width: 640px) 120px, 170px" /> : client.name === "CONVERSE" ? <Image src="/assets/clients/converse.webp" alt={client.name} width={160} height={100} sizes="160px" /> : <span>{client.name}</span>}</li>;
			})}</ul>
		</PortfolioContainer>
	</Section>;
}
