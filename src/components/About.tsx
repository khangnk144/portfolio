import { aboutParagraphs } from '../data/portfolio';
import { ResearchCard } from './ResearchCard';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="section-shell border-t border-line">
      <SectionHeading
        index="01"
        eyebrow="About"
        title={
          <>
            Visual retrieval that understands <em className="text-rosewood">what you mean.</em>
          </>
        }
      />

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <div className="grid gap-5 text-base leading-8 text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ResearchCard />
        </Reveal>
      </div>
    </section>
  );
}
