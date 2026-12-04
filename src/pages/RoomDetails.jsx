import { useParams } from 'react-router-dom';
import { ArrowLeft, BedDouble, Eye, Maximize2, Users } from 'lucide-react';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import PageStub from '../components/ui/PageStub';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CtaBand from '../components/ui/CtaBand';
import RoomCard from '../components/rooms/RoomCard';
import RoomGallery from '../components/rooms/RoomGallery';
import RoomFeatures from '../components/rooms/RoomFeatures';
import RoomSidebar from '../components/rooms/RoomSidebar';
import { ROUTES } from '../data/navigation';
import { getRelatedRooms, getRoomBySlug } from '../data/rooms';
import { siteConfig } from '../data/siteConfig';
import './RoomDetails.css';

export default function RoomDetails() {
  const { slug } = useParams();
  const room = getRoomBySlug(slug);

  if (!room) {
    return (
      <PageStub
        eyebrow="Room not found"
        title="We could not find that room"
        description="The room you are looking for may have been renamed or is no longer listed."
        showHomeLink={false}
      >
        <Button to={ROUTES.rooms} variant="outline" icon={ArrowLeft} iconPosition="start">
          View all rooms & suites
        </Button>
      </PageStub>
    );
  }

  const related = getRelatedRooms(room.slug);
  const { contact } = siteConfig;

  return (
    <>
      <section className="room-detail">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', to: ROUTES.home },
              { label: 'Rooms & Suites', to: ROUTES.rooms },
              { label: room.name },
            ]}
          />

          <header className="room-detail__header">
            <span className="eyebrow">{room.category}</span>
            <h1 className="room-detail__title">{room.name}</h1>
            <p className="room-detail__tagline">{room.tagline}</p>
          </header>

          <RoomGallery images={room.gallery} roomName={room.name} />

          <div className="room-detail__layout">
            <div className="room-detail__main">
              <ul className="room-facts list-reset">
                <li>
                  <Users size={20} strokeWidth={1.5} aria-hidden="true" />
                  Up to {room.guests} guests
                </li>
                <li>
                  <Maximize2 size={20} strokeWidth={1.5} aria-hidden="true" />
                  {room.size} m²
                </li>
                <li>
                  <BedDouble size={20} strokeWidth={1.5} aria-hidden="true" />
                  {room.beds}
                </li>
                <li>
                  <Eye size={20} strokeWidth={1.5} aria-hidden="true" />
                  {room.view}
                </li>
              </ul>

              <h2 className="room-detail__section-title">About this room</h2>
              <div className="room-detail__text">
                {room.longDescription.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <h2 className="room-detail__section-title">Room features</h2>
              <RoomFeatures keys={room.features} />

              <h2 className="room-detail__section-title">Good to know</h2>
              <ul className="room-info list-reset">
                <li>
                  <span>Check-in</span>
                  <span>From {contact.checkInTime}</span>
                </li>
                <li>
                  <span>Check-out</span>
                  <span>By {contact.checkOutTime}</span>
                </li>
                <li>
                  <span>Reception</span>
                  <span>{contact.receptionHours}</span>
                </li>
              </ul>
            </div>

            <aside className="room-detail__aside" aria-label="Booking summary">
              <RoomSidebar room={room} />
            </aside>
          </div>
        </div>
      </section>

      <Section tone="beige">
        <Reveal>
          <SectionHeading
            eyebrow="More to explore"
            title="You may also like"
            subtitle="Other rooms and suites at Luxury Stay."
          />
        </Reveal>
        <ul className="related-rooms list-reset">
          {related.map((item, index) => (
            <Reveal as="li" key={item.slug} delay={index * 0.1} className="related-rooms__item">
              <RoomCard room={item} sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand
        eyebrow="Ready when you are"
        title={`Stay in the ${room.name}`}
        text="Send a booking inquiry with your dates and the team can take it from there."
        primary={{ label: 'Request This Room', to: `${ROUTES.booking}?room=${room.slug}` }}
        secondary={{ label: 'Browse All Rooms', to: ROUTES.rooms }}
      />
    </>
  );
}