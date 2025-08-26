import { Link, useNavigate } from "react-router";
import { useState } from "react";
import Button from "../components/Button.jsx";

export default function Home() {
  const nav = useNavigate();
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");

  function goToBooking(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (pickup) params.set("pickup", pickup);
    if (dropoff) params.set("dropoff", dropoff);
    nav(`/booking?${params.toString()}`);
  }

  return (
    <section className="hero">
      <div>
        <p className="kicker">Get Moving with Get-Over-Here~></p>
        <h1>Reliable rides, transparent pricing, and simple booking.</h1>
        <p>Wherever you’re headed, we’ll get you there—safely and on time.</p>
      </div>

      <form
        onSubmit={goToBooking}
        className="card"
        aria-labelledby="quick-book-title"
      >
        <h2 id="quick-book-title" style={{ marginTop: 0 }}>
          Quick book
        </h2>
        <div className="row two">
          <div className="field">
            <label htmlFor="pickup">Pickup location</label>
            <input
              id="pickup"
              className="input"
              placeholder="e.g., 123 Main St"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="dropoff">Dropoff location</label>
            <input
              id="dropoff"
              className="input"
              placeholder="e.g., Airport"
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
          <Button type="submit">Continue to booking</Button>
          <Link to="/services" className="btn ghost">
            View services
          </Link>
        </div>
      </form>

      <div className="grid cols-3 section">
        <div className="card">
          <h3>Upfront Pricing</h3>
          <p className="help">
            See your fare estimate before you ride—no surprises.
          </p>
        </div>
        <div className="card">
          <h3>Safety First</h3>
          <p className="help">
            Licensed drivers, in-app support, and trip sharing.
          </p>
        </div>
        <div className="card">
          <h3>Everyday to Premium</h3>
          <p className="help">
            From Economy to XL and premium rides, pick what fits.
          </p>
        </div>
      </div>
    </section>
  );
}
