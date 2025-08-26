import Button from "../components/Button.jsx";

export default function Contact() {
  return (
    <section className="section">
      <h1>Contact</h1>
      <p className="help">We’d love to hear from you.</p>

      <div className="card" style={{ marginTop: "12px" }}>
        <div className="row two">
          <div>
            <p>
              <strong>Support:</strong> support@bookataxi.example
            </p>
            <p>
              <strong>Phone:</strong> (555) 555-5555
            </p>
            <p>
              <strong>Hours:</strong> 24/7
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent! (demo)");
            }}
          >
            <div className="field">
              <label htmlFor="c-name">Your name</label>
              <input id="c-name" className="input" required />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" className="input" type="email" required />
            </div>
            <div className="field">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" rows="4" className="input" required />
            </div>
            <Button type="submit">Send</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
