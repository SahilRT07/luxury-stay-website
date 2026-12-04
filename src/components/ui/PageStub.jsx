import { ArrowLeft } from 'lucide-react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { ROUTES } from '../../data/navigation';

/**
 * Temporary page body used until each page is built in its own phase.
 * It is deleted from a page as soon as that page is implemented.
 */
export default function PageStub({
  eyebrow,
  title,
  description,
  phase,
  showHomeLink = true,
  children,
}) {
  return (
    <Section tone="ivory" className="page-stub">
      <SectionHeading as="h1" eyebrow={eyebrow} title={title} subtitle={description} />
      {phase && <p className="phase-tag">Built in {phase}</p>}
      <div className="page-stub__actions">
        {showHomeLink && (
          <Button to={ROUTES.home} variant="outline" icon={ArrowLeft} iconPosition="start">
            Back to Home
          </Button>
        )}
        {children}
      </div>
    </Section>
  );
}