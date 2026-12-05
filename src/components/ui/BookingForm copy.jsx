import { useId, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import FormField from '../ui/FormField';
import NumberStepper from '../ui/NumberStepper';
import { bookingLimits, contactMethods } from '../../data/booking';
import { offers } from '../../data/offers';
import { getRoomBySlug, rooms } from '../../data/rooms';
import { addDays, toISODate } from '../../utils/dates';
import { validateInquiry } from '../../utils/validation';
import { cx } from '../../utils/cx';
import './BookingForm.css';

const FIELD_ORDER = ['checkIn', 'checkOut', 'guests', 'name', 'email', 'phone', 'message'];

const roomOptions = [
  { value: '', label: 'No preference' },
  ...rooms.map((room) => ({ value: room.slug, label: `${room.name} (up to ${room.guests} guests)` })),
];

const offerOptions = [
  { value: '', label: 'No offer' },
  ...offers.map((offer) => ({ value: offer.slug, label: offer.title })),
];

/** Controlled form: the page owns `values`, this component owns validation display. */
export default function BookingForm({ values, onChange, onSubmit }) {
  const uid = useId();
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const today = toISODate(new Date());
  const room = getRoomBySlug(values.room);
  const errors = useMemo(() => validateInquiry(values, room), [values, room]);
  const errorCount = Object.keys(errors).length;

  const fieldId = (name) => `${uid}-${name}`;
  const markTouched = (name) => () => setTouched((previous) => ({ ...previous, [name]: true }));
  const errorFor = (name, also = []) =>
    submitted || touched[name] || also.some((other) => touched[other]) ? errors[name] : undefined;

  const handleGuests = (name) => (value) => {
    onChange(name, value);
    setTouched((previous) => ({ ...previous, guests: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (errorCount > 0) {
      const first = FIELD_ORDER.find((name) => errors[name]);
      document.getElementById(fieldId(first))?.focus();
      return;
    }
    onSubmit();
  };

  const guestsError = errorFor('guests', ['room']);

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      {submitted && errorCount > 0 && (
        <p className="booking-form__alert" role="alert">
          Please check the {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} below.
        </p>
      )}

      <fieldset className="booking-form__group">
        <legend className="booking-form__legend">Your stay</legend>
        <div className="booking-form__grid">
          <FormField
            id={fieldId('checkIn')}
            name="checkIn"
            label="Check-in"
            type="date"
            required
            value={values.checkIn}
            min={today}
            onChange={onChange}
            onBlur={markTouched('checkIn')}
            error={errorFor('checkIn')}
          />
          <FormField
            id={fieldId('checkOut')}
            name="checkOut"
            label="Check-out"
            type="date"
            required
            value={values.checkOut}
            min={values.checkIn ? addDays(values.checkIn, 1) : addDays(today, 1)}
            onChange={onChange}
            onBlur={markTouched('checkOut')}
            error={errorFor('checkOut')}
          />

          <div id={fieldId('guests')} tabIndex={-1} className="booking-form__guests">
            <div className="booking-form__steppers">
              <NumberStepper
                label="Adults"
                value={values.adults}
                min={1}
                max={bookingLimits.maxAdults}
                onChange={handleGuests('adults')}
              />
              <NumberStepper
                label="Children"
                value={values.children}
                min={0}
                max={bookingLimits.maxChildren}
                onChange={handleGuests('children')}
              />
            </div>
            {guestsError && <p className="field__error booking-form__guests-error">{guestsError}</p>}
          </div>

          <FormField
            name="room"
            label="Preferred room"
            type="select"
            options={roomOptions}
            value={values.room}
            onChange={onChange}
            onBlur={markTouched('room')}
          />
          <FormField
            name="offer"
            label="Special offer"
            type="select"
            options={offerOptions}
            value={values.offer}
            onChange={onChange}
          />
        </div>
      </fieldset>

      <fieldset className="booking-form__group">
        <legend className="booking-form__legend">Your details</legend>
        <div className="booking-form__grid">
          <FormField
            id={fieldId('name')}
            name="name"
            label="Full name"
            required
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            onBlur={markTouched('name')}
            error={errorFor('name')}
            className="booking-form__full"
          />
          <FormField
            id={fieldId('email')}
            name="email"
            label="Email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            onBlur={markTouched('email')}
            error={errorFor('email')}
          />
          <FormField
            id={fieldId('phone')}
            name="phone"
            label="Phone"
            type="tel"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={onChange}
            onBlur={markTouched('phone')}
            error={errorFor('phone')}
          />

          <fieldset className="choice-group booking-form__full">
            <legend className="field__label">Preferred contact method</legend>
            <div className="choice-group__options">
              {contactMethods.map(({ value, label }) => (
                <label
                  key={value}
                  className={cx('choice', values.contactMethod === value && 'is-selected')}
                >
                  <input
                    type="radio"
                    name="contactMethod"
                    value={value}
                    checked={values.contactMethod === value}
                    onChange={() => onChange('contactMethod', value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </fieldset>

      <fieldset className="booking-form__group">
        <legend className="booking-form__legend">Anything else?</legend>
        <FormField
          id={fieldId('message')}
          name="message"
          label="Special requests"
          type="textarea"
          maxLength={bookingLimits.maxMessageLength + 50}
          value={values.message}
          onChange={onChange}
          onBlur={markTouched('message')}
          error={errorFor('message')}
          hint={`${values.message.length} / ${bookingLimits.maxMessageLength} characters. Dietary needs, arrival time, celebrations, accessibility.`}
        />
      </fieldset>

      <div className="booking-form__actions">
        <Button type="submit" size="lg" icon={ArrowRight}>
          Review Inquiry
        </Button>
        <p className="booking-form__note">
          You will review your inquiry before choosing how to send it. Nothing is submitted from this
          page.
        </p>
      </div>
    </form>
  );
}