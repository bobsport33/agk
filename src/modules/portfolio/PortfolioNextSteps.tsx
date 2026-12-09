import Link from "next/link";
import styled from "@emotion/styled";
import { PortfolioArrow, PortfolioContainer } from "@/modules/portfolio/shared";
import { resumeFileUrl } from "@/content/resume";

const NextSteps = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  background: var(--color-teal);
  color: var(--color-ink);
  section { padding-block: 64px; }
  section + section { background: var(--color-coral); color: var(--color-ink); }
  section > div { width: auto; margin-inline: clamp(24px, 4vw, 64px); }
  h2 { color: inherit; font-size: clamp(42px, 4.4vw, 64px); font-weight: 800; line-height: 1; }
  p { margin-top: 20px; font-size: 18px; }
  a, .disabled-arrow { display: grid; place-items: center; width: 64px; height: 64px; margin-top: 32px; border-radius: 50%; background: var(--color-paper); color: var(--color-ink); transition: transform 240ms var(--portfolio-ease); }
  .disabled-arrow { cursor: not-allowed; }
  a:focus-visible { outline: 2px solid var(--color-ink); outline-offset: 6px; }
  a:hover { transform: translate(3px, -3px); }
  .arrow { width: 32px; height: 32px; }
  @media (prefers-reduced-motion: reduce) { a { transition: none; } }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    section { padding-block: 48px; }
  }
`;

export function PortfolioNextSteps() {
  return <NextSteps>
    <section id="resume" aria-labelledby="resume-cta-title"><PortfolioContainer>
      <h2 id="resume-cta-title">my resume</h2><p>If you’re into that kinda thing.</p>
      {resumeFileUrl ? <a href={resumeFileUrl} target="_blank" rel="noopener noreferrer" aria-label="Open my resume in a new tab"><PortfolioArrow /></a> : <span className="disabled-arrow" role="link" aria-disabled="true" aria-label="My resume"><PortfolioArrow /></span>}
    </PortfolioContainer></section>
    <section aria-labelledby="contact-cta-title"><PortfolioContainer>
      <h2 id="contact-cta-title">work with me</h2><p>It’ll be fun!</p>
      <Link href="/contact" aria-label="Work with me"><PortfolioArrow /></Link>
    </PortfolioContainer></section>
  </NextSteps>;
}
