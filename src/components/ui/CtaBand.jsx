import { ArrowRight } from 'lucide-react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import Button from './Button';
import './CtaBand.css';

/** Closing call-to-action band, reused at the bottom of inner pages. */
export default function CtaBand({ eyebrow, title, text, primary, secondary }) {
  return (
    <Section tone="dark" className="cta-band">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={text} />
        <div className="cta-band__actions">
          <Button to={primary.to} size="lg" icon={ArrowRight}>
            {primary.label}
          </Button>
          {secondary && (
            <Button to={secondary.to} size="lg" variant="outline-light">
              {secondary.label}
            </Button>
          )}
        </div>
      </Reveal>
    </Section>
  );
}