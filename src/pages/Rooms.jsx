import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import PageHeader from '../components/ui/PageHeader';
import CtaBand from '../components/ui/CtaBand';
import RoomCard from '../components/rooms/RoomCard';
import RoomFilters from '../components/rooms/RoomFilters';
import { ROUTES } from '../data/navigation';
import { roomCategories, rooms, roomsPage, sortOptions } from '../data/rooms';
import { roomInclusions } from '../data/roomFeatures';
import './Rooms.css';

const ease = [0.22, 1, 0.36, 1];
const cardSizes = '(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw';

export default function Rooms() {
  const [category, setCategory] = useState('all');
  const [sortValue, setSortValue] = useState('recommended');

  const visibleRooms = useMemo(() => {
    const filtered =
      category === 'all' ? rooms : rooms.filter((room) => room.category === category);
    const { compare } = sortOptions.find((option) => option.value === sortValue);
    return [...filtered].sort(compare);
  }, [category, sortValue]);

  const { header, inclusionsHeading, cta } = roomsPage;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        subtitle={header.subtitle}
        image={header.image}
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: header.title }]}
      />

      <Section tone="ivory">
        <RoomFilters
          categories={roomCategories}
          category={category}
          onCategoryChange={setCategory}
          sortOptions={sortOptions}
          sortValue={sortValue}
          onSortChange={setSortValue}
          count={visibleRooms.length}
        />

        <ul className="rooms-grid list-reset">
          <AnimatePresence mode="popLayout">
            {visibleRooms.map((room) => (
              <motion.li
                key={room.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease }}
              >
                <RoomCard room={room} sizes={cardSizes} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Section>

      <Section tone="beige">
        <Reveal>
          <SectionHeading
            eyebrow={inclusionsHeading.eyebrow}
            title={inclusionsHeading.title}
            subtitle={inclusionsHeading.subtitle}
          />
        </Reveal>

        <ul className="room-inclusions list-reset">
          {roomInclusions.map(({ id, icon: Icon, title, text }, index) => (
            <Reveal as="li" key={id} delay={index * 0.08} className="room-inclusion">
              <Icon size={30} strokeWidth={1.25} aria-hidden="true" />
              <h3 className="room-inclusion__title">{title}</h3>
              <p className="room-inclusion__text">{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand
        eyebrow={cta.eyebrow}
        title={cta.title}
        text={cta.text}
        primary={{ label: cta.primaryLabel, to: ROUTES.booking }}
        secondary={{ label: cta.secondaryLabel, to: ROUTES.contact }}
      />
    </>
  );
}