import { Plus } from 'lucide-react';
import './Accordion.css';

/** Question and answer list built on native <details>, so it is keyboard and screen-reader friendly. */
export default function Accordion({ items }) {
  return (
    <div className="accordion">
      {items.map(({ id, question, answer }) => (
        <details key={id} className="accordion__item">
          <summary className="accordion__summary">
            <span>{question}</span>
            <Plus className="accordion__icon" size={20} aria-hidden="true" />
          </summary>
          <div className="accordion__panel">
            <p>{answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}