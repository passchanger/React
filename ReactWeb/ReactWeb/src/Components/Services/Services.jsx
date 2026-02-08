import "./Services.css";

export default function Services() {
  return (
    <div className="Services">
      <h1>Our Services</h1>

      <div className="services-container">
        <div className="service-card">
          <h2>Web Development</h2>
          <p>
            Building fast, responsive, and scalable web applications using
            modern technologies.
          </p>
        </div>

        <div className="service-card">
          <h2>UI / UX Design</h2>
          <p>
            Creating clean and user-friendly interfaces that enhance user
            experience.
          </p>
        </div>

        <div className="service-card">
          <h2>Frontend Development</h2>
          <p>
            Developing interactive and high-performance frontend applications
            with React.
          </p>
        </div>
      </div>
    </div>
  );
}
