import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import PageHeader from '../components/ui/PageHeader';
import BookingForm from '../components/booking/BookingForm';
import BookingSummary from '../components/booking/BookingSummary';
import InquiryReady from '../components/booking/InquiryReady';
import { bookingPage } from '../data/booking';
import { ROUTES } from '../data/navigation';
import { getOfferBySlug } from '../data/offers';
import { getRoomBySlug } from '../data/rooms';
import { addDays, getNights } from '../utils/dates';
import { getInitialValues } from '../utils/inquiry';
import './BookingInquiry.css';

const ease = [0.22, 1, 0.36, 1];

export default function BookingInquiry() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(() => getInitialValues(searchParams));
  const [stage, setStage] = useState('form');

  const room = getRoomBySlug(values.room);
  const offer = getOfferBySlug(values.offer);
  const nights = getNights(values.checkIn, values.checkOut);

  const updateValue = useCallback((name, value) => {
    setValues((previous) => {
      const next = { ...previous, [name]: value };
      // Keep check-out after check-in automatically.
      if (name === 'checkIn' && value && next.checkOut && next.checkOut <= value) {
        next.checkOut = addDays(value, 1);
      }
      return next;
    });
  }, []);

  const { header, stepsHeading, steps } = bookingPage;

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
        <div className="booking-layout">
          <div className="booking-layout__main">
            <AnimatePresence mode="wait" initial={false}>
              {stage === 'form' ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <BookingForm
                    values={values}
                    onChange={updateValue}
                    onSubmit={() => setStage('ready')}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="ready"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <InquiryReady
                    values={values}
                    room={room}
                    offer={offer}
                    nights={nights}
                    onEdit={() => setStage('form')}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <aside className="booking-layout__aside" aria-label="Inquiry summary">
            <BookingSummary values={values} room={room} offer={offer} nights={nights} />
          </aside>
        </div>
      </Section>

      <Section tone="beige">
        <Reveal>
          <SectionHeading
            eyebrow={stepsHeading.eyebrow}
            title={stepsHeading.title}
            subtitle={stepsHeading.subtitle}
          />
        </Reveal>
        <ol className="booking-steps list-reset">
          {steps.map(({ id, title, text }, index) => (
            <Reveal as="li" key={id} delay={index * 0.1} className="booking-step">
              <span className="booking-step__number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="booking-step__title">{title}</h3>
              <p className="booking-step__text">{text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
    </>
  );
}