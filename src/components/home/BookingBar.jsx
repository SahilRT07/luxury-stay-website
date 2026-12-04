import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Button from '../ui/Button';
import NumberStepper from '../ui/NumberStepper';
import { ROUTES } from '../../data/navigation';
import { bookingBar } from '../../data/home';
import { addDays, getNights, toISODate } from '../../utils/dates';
import './BookingBar.css';

export default function BookingBar() {
  const navigate = useNavigate();
  const uid = useId();
  const today = toISODate(new Date());

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(bookingBar.defaultAdults);
  const [children, setChildren] = useState(bookingBar.defaultChildren);
  const [errors, setErrors] = useState({});

  const nights = getNights(checkIn, checkOut);
  const errorMessages = Object.values(errors).filter(Boolean);
  const errorsId = `${uid}-errors`;

  const handleCheckInChange = (event) => {
    const value = event.target.value;
    setCheckIn(value);
    // Keep check-out after check-in automatically.
    if (value && checkOut && checkOut <= value) {
      setCheckOut(addDays(value, 1));
    }
    setErrors((previous) => ({ ...previous, checkIn: undefined }));
  };

  const handleCheckOutChange = (event) => {
    setCheckOut(event.target.value);
    setErrors((previous) => ({ ...previous, checkOut: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!checkIn) next.checkIn = 'Please choose a check-in date.';
    else if (checkIn < today) next.checkIn = 'Check-in cannot be in the past.';

    if (!checkOut) next.checkOut = 'Please choose a check-out date.';
    else if (checkIn && checkOut <= checkIn) next.checkOut = 'Check-out must be after check-in.';
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Frontend demo: carry the selection to the booking inquiry page via the URL.
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults: String(adults),
      children: String(children),
    });
    navigate({ pathname: ROUTES.booking, search: `?${params.toString()}` });
  };

  return (
    <section className="booking-bar" aria-label="Plan your stay">
      <form className="booking-bar__form" onSubmit={handleSubmit} noValidate>
        <div className="booking-bar__field booking-bar__field--date">
          <label className="booking-bar__label" htmlFor={`${uid}-checkin`}>
            Check-in
          </label>
          <input
            id={`${uid}-checkin`}
            className="booking-bar__input"
            type="date"
            value={checkIn}
            min={today}
            onChange={handleCheckInChange}
            aria-invalid={Boolean(errors.checkIn)}
            aria-describedby={errorMessages.length > 0 ? errorsId : undefined}
          />
        </div>

        <div className="booking-bar__field booking-bar__field--date">
          <label className="booking-bar__label" htmlFor={`${uid}-checkout`}>
            Check-out
          </label>
          <input
            id={`${uid}-checkout`}
            className="booking-bar__input"
            type="date"
            value={checkOut}
            min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)}
            onChange={handleCheckOutChange}
            aria-invalid={Boolean(errors.checkOut)}
            aria-describedby={errorMessages.length > 0 ? errorsId : undefined}
          />
        </div>

        <div className="booking-bar__field">
          <NumberStepper
            label="Adults"
            value={adults}
            min={1}
            max={bookingBar.maxAdults}
            onChange={setAdults}
          />
        </div>

        <div className="booking-bar__field">
          <NumberStepper
            label="Children"
            value={children}
            min={0}
            max={bookingBar.maxChildren}
            onChange={setChildren}
          />
        </div>

        <div className="booking-bar__submit">
          <Button type="submit" size="lg" icon={Search} iconPosition="start" fullWidth>
            {bookingBar.submitLabel}
          </Button>
        </div>
      </form>

      {errorMessages.length > 0 && (
        <ul id={errorsId} className="booking-bar__errors list-reset" role="alert">
          {errorMessages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      <p className="booking-bar__note">
        {nights > 0 && (
          <strong>
            {nights} {nights === 1 ? 'night' : 'nights'} ·{' '}
          </strong>
        )}
        {bookingBar.note}
      </p>
    </section>
  );
}