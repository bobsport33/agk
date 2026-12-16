import React from "react";
import Image from "next/image";
import styled from "@emotion/styled";

const Laptop = styled.div`
	position: relative;

	.laptop__frame {
		display: block;
		width: 100%;
		height: auto;
	}

	/* Video plays inside the MacBook mockup's screen, as on the live site. */
	.laptop__screen {
		position: absolute;
		left: 12.08%;
		top: 7.13%;
		width: 75.78%;
		height: 79.81%;
		object-fit: cover;
		object-position: top center;
		background: #fff;
	}
`;

interface LaptopVideoProps {
	src: string;
	poster: string;
	label: string;
	sizes?: string;
}

export default function LaptopVideo({ src, poster, label, sizes = "(max-width: 1024px) calc(100vw - 48px), 58vw" }: LaptopVideoProps) {
	return (
		<Laptop>
			<Image className="laptop__frame" src="/assets/web-projects/laptop-frame.webp" alt="" width={1416} height={842} sizes={sizes} />
			<video className="laptop__screen" src={src} poster={poster} aria-label={label} autoPlay muted loop playsInline preload="metadata" />
		</Laptop>
	);
}
