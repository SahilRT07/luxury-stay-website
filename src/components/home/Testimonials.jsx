import { Quote, Star } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { testimonials } from '../../data/testimonials';
import { testimonialsSection } from '../../data/home';
import './Testimonials.css';

function Stars({ rating }) {
  return (
    <div className="testimonial__rating" role="img" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={16} fill={n <= rating ? 'currentColor' : 'none'} aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { eyebrow, title, subtitle, note } = testimonialsSection;

  return (
    <Section tone="beige" id="testimonials">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
      </Reveal>

      <ul className="testimonials__grid list-reset">
        {testimonials.map(({ id, name, stay, rating, quote }, index) => (
          <Reveal as="li" key={id} delay={index * 0.1}>
            <figure className="testimonial">
              <Quote className="testimonial__mark" size={32} strokeWidth={1.25} aria-hidden="true" />
              <Stars rating={rating} />
              <blockquote className="testimonial__text">
                <p>{quote}</p>
              </blockquote>
              <figcaption className="testimonial__author">
                <span className="testimonial__name">{name}</span>
                <span className="testimonial__stay">{stay}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <p className="testimonials__note">{note}</p>
    </Section>
  );
}