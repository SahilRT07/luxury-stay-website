import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import RoomCard from '../rooms/RoomCard';
import { featuredRooms } from '../../data/rooms';
import { roomsSection } from '../../data/home';
import './FeaturedRooms.css';

export default function FeaturedRooms() {
  const { eyebrow, title, subtitle, cta } = roomsSection;

  return (
    <Section tone="beige" id="rooms-preview">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
      </Reveal>

      <ul className="featured-rooms__grid list-reset">
        {featuredRooms.map((room, index) => (
          <Reveal as="li" key={room.slug} delay={index * 0.1} className="featured-rooms__item">
            <RoomCard room={room} />
          </Reveal>
        ))}
      </ul>

      <div className="featured-rooms__cta">
        <Button to={cta.to} variant="dark" size="lg" icon={ArrowRight}>
          {cta.label}
        </Button>
      </div>
    </Section>
  );
}