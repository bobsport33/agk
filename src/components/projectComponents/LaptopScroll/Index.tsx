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

	/* Same screen area as LaptopVideo, so both mockups line up. */
	.laptop__screen {
		position: absolute;
		left: 12.08%;
		top: 7.13%;
		width: 75.78%;
		height: 79.81%;
		overflow: hidden;
		background: #fff;
		container-type: size;
	}

	/* A full-page screenshot scrolls top to bottom and back, like the screen-recording videos. */
	.laptop__page {
		display: block;
		width: 100%;
		height: auto;
		animation: laptop-page-scroll var(--scroll-duration, 36s) ease-in-out infinite;
	}

	@keyframes laptop-page-scroll {
		0%, 5% { transform: translateY(0); }
		45%, 55% { transform: translateY(calc(-100% + 100cqh)); }
		95%, 100% { transform: translateY(0); }
	}

	@media (prefers-reduced-motion: reduce) {
		.laptop__page { animation: none; }
	}
`;

interface LaptopScrollProps {
	src: string;
	width: number;
	height: number;
	label: string;
	/** Full down-and-back cycle, e.g. "36s". */
	duration?: string;
	sizes?: string;
}

export default function LaptopScroll({ src, width, height, label, duration, sizes = "(max-width: 1024px) calc(100vw - 48px), 58vw" }: LaptopScrollProps) {
	return (
		<Laptop style={duration ? ({ "--scroll-duration": duration } as React.CSSProperties) : undefined}>
			<Image className="laptop__frame" src="/assets/site/laptop-frame.webp" alt="" width={1416} height={842} sizes={sizes} />
			<div className="laptop__screen">
				<Image className="laptop__page" src={src} alt={label} width={width} height={height} sizes={sizes} />
			</div>
		</Laptop>
	);
}
