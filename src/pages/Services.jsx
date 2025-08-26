import { Link } from "react-router";

const svc = [
  {
    id: "economy",
    name: "Economy",
    desc: "Best value for everyday trips",
    seats: 4,
  },
  {
    id: "premium",
    name: "Premium",
    desc: "Comfort cars & top-rated drivers",
    seats: 4,
  },
  { id: "xl", name: "XL", desc: "Extra space for groups & luggage", seats: 6 },
  { id: "wav", name: "WAV", desc: "Wheelchair accessible vehicles", seats: 4 },
];

export default function Services() {
  return (
    <section className="section">
      <h1>Services</h1>
      <p className="help">Choose the ride that fits your day.</p>
      <div className="grid cols-3" style={{ marginTop: "12px" }}>
        {svc.map((s) => (
          <article key={s.id} className="card">
            <h3 style={{ marginTop: 0 }}>{s.name}</h3>
            <p className="help">{s.desc}</p>
            <p>
              <strong>Seats:</strong> {s.seats}
            </p>
            <Link
              className="btn"
              to={`/booking?service=${encodeURIComponent(s.name)}`}
              aria-label={`Book ${s.name}`}
            >
              Book {s.name}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
