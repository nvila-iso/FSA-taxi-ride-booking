import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import Button from "../components/Button.jsx";

const SERVICE_OPTIONS = ["Economy", "Premium", "XL", "WAV"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-() ]{7,20}$/;

export default function Booking() {
  const [params] = useSearchParams();

  const [form, setForm] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    passengers: "1",
    service: "",
    email: "",
    phone: "",
    notes: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Prefill from URL (e.g., /booking?service=XL&pickup=...&dropoff=...)
  useEffect(() => {
    setForm((f) => ({
      ...f,
      service: params.get("service") || f.service,
      pickup: params.get("pickup") || f.pickup,
      dropoff: params.get("dropoff") || f.dropoff,
    }));
  }, [params]);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate(values) {
    const next = {};

    // Required text fields
    if (!values.pickup.trim()) next.pickup = "Pickup location is required.";
    if (!values.dropoff.trim()) next.dropoff = "Dropoff location is required.";

    // Date & Time not in the past
    if (!values.date) next.date = "Please choose a date.";
    if (!values.time) next.time = "Please choose a time.";
    if (values.date && values.time) {
      const dt = new Date(`${values.date}T${values.time}`);
      const now = new Date();
      if (isNaN(dt.getTime())) next.time = "Invalid date/time.";
      else if (dt.getTime() < now.getTime()) next.time = "Pick a future time.";
    }

    // Passengers 1..6
    const pax = Number(values.passengers);
    if (!Number.isInteger(pax) || pax < 1 || pax > 6) {
      next.passengers = "Passengers must be between 1 and 6.";
    }

    // Service selected
    if (!SERVICE_OPTIONS.includes(values.service)) {
      next.service = "Please choose a service type.";
    }

    // Contact
    if (!EMAIL_REGEX.test(values.email)) next.email = "Enter a valid email.";
    if (!PHONE_REGEX.test(values.phone)) next.phone = "Enter a valid phone.";

    // Consent
    if (!values.agree) next.agree = "You must accept the terms.";

    return next;
  }

  const isValid = useMemo(
    () => Object.keys(validate(form)).length === 0,
    [form]
  );

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    setSubmitted(true);
    if (Object.keys(v).length === 0) {
      // Simulate success
      alert(
        `Ride requested!\n\n${form.service} • ${form.passengers} passenger(s)\nFrom: ${form.pickup}\nTo: ${form.dropoff}\nWhen: ${form.date} ${form.time}`
      );
    }
  }

  // Show live errors after first submit or on blur
  function handleBlur() {
    if (!submitted) return;
    setErrors(validate(form));
  }

  return (
    <section className="section">
      <h1>Book a Ride</h1>
      <p className="help">Fill out the details below to request your ride.</p>

      <form className="card" onSubmit={handleSubmit} noValidate>
        <div className="row two">
          <div className="field">
            <label htmlFor="pickup">Pickup location</label>
            <input
              id="pickup"
              className="input"
              value={form.pickup}
              onChange={(e) => update("pickup", e.target.value)}
              onBlur={handleBlur}
              placeholder="e.g., 123 Main St"
            />
            {errors.pickup && <div className="error">{errors.pickup}</div>}
          </div>

          <div className="field">
            <label htmlFor="dropoff">Dropoff location</label>
            <input
              id="dropoff"
              className="input"
              value={form.dropoff}
              onChange={(e) => update("dropoff", e.target.value)}
              onBlur={handleBlur}
              placeholder="e.g., Airport Terminal B"
            />
            {errors.dropoff && <div className="error">{errors.dropoff}</div>}
          </div>
        </div>

        <div className="row two">
          <div className="field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              className="input"
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
              onBlur={handleBlur}
            />
            {errors.date && <div className="error">{errors.date}</div>}
          </div>
          <div className="field">
            <label htmlFor="time">Time</label>
            <input
              id="time"
              type="time"
              className="input"
              value={form.time}
              onChange={(e) => update("time", e.target.value)}
              onBlur={handleBlur}
            />
            {errors.time && <div className="error">{errors.time}</div>}
          </div>
        </div>

        <div className="row two">
          <div className="field">
            <label htmlFor="passengers">Passengers</label>
            <input
              id="passengers"
              className="input"
              type="number"
              min="1"
              max="6"
              value={form.passengers}
              onChange={(e) => update("passengers", e.target.value)}
              onBlur={handleBlur}
            />
            <div className="help">1–6 passengers supported.</div>
            {errors.passengers && (
              <div className="error">{errors.passengers}</div>
            )}
          </div>

          <div className="field">
            <label htmlFor="service">Service</label>
            <select
              id="service"
              value={form.service}
              onChange={(e) => update("service", e.target.value)}
              onBlur={handleBlur}
            >
              <option value="">Select a service</option>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            {errors.service && <div className="error">{errors.service}</div>}
          </div>
        </div>

        <div className="row two">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="input"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              onBlur={handleBlur}
              placeholder="you@example.com"
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              className="input"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              onBlur={handleBlur}
              placeholder="(555) 555-5555"
            />
            {errors.phone && <div className="error">{errors.phone}</div>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            rows="3"
            className="input"
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
          <div className="help">
            Add flight number, gate, or special instructions.
          </div>
        </div>

        <div
          className="field"
          style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}
        >
          <input
            id="agree"
            type="checkbox"
            checked={form.agree}
            onChange={(e) => update("agree", e.target.checked)}
            onBlur={handleBlur}
            style={{ marginTop: "6px" }}
          />
          <label htmlFor="agree" style={{ fontWeight: 400 }}>
            I agree to the Terms and acknowledge the Privacy Policy.
          </label>
        </div>
        {errors.agree && <div className="error">{errors.agree}</div>}

        <div style={{ marginTop: "12px" }}>
          <Button type="submit" className="block" disabled={!isValid}>
            Request ride
          </Button>
          {!isValid && (
            <div className="help" style={{ marginTop: "8px" }}>
              Complete required fields to enable submit.
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
