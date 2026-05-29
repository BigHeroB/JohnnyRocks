import "./App.css";

export default function App() {
  const events = [
    {
      city: "Marion, IL",
      venue: "TBD",
      date: "TBD",
    },
    {
      city: "St. Louis, MO",
      venue: "TBD",
      date: "TBD",
    },
    {
      city: "Nashville, TN",
      venue: "TBD",
      date: "TBD",
    },
  ];

  const gallery = [
    "https://i.imgur.com/KeuM9J1.pngp",
    "https://i.imgur.com/4kMOIJj.jpeg",
    "https://i.imgur.com/BKQB2Zm.jpeg",
  ];

  return (
    <div className="page">
      {/* HERO */}
      <header className="hero">
        <h1>JOHNNY ROCKS</h1>
        <p>Martial Artist • Actor • Global Icon</p>
        <button
  onClick={() => window.open("https://forms.gle/tTzBY4pHAT4rzvJKA")}
>
  Join Fan Club
</button>
      </header>

      {/* ABOUT */}
      <section className="about">
        <img
          src="https://i.imgur.com/9BrbyU1.jpeg"
          alt="Johnny Rocks"
        />

        <div>
          <h2>About Johnny</h2>
          <p>
            Johnny Rocks rose from underground fights to global fame,
            blending MMA, bold fashion, and high-energy live shows.
            Known for unforgettable fan moments and a larger-than-life persona,
            he has become one of the most recognizable stars online.
          </p>

          <div className="stats">
            <div>
              <h3>2.5M</h3>
              <p>Followers</p>
            </div>
            <div>
              <h3>3</h3>
              <p>State Tours</p>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="events">
        <h2>Meet & Greets</h2>

        {events.map((e, i) => (
          <div key={i} className="card">
            <div>
              <h3>{e.city}</h3>
              <p>{e.venue}</p>
            </div>

            <div>{e.date}</div>

            <button>RSVP</button>
          </div>
        ))}
      </section>

      {/* GALLERY */}
      <section className="gallery">
        <h2>Gallery</h2>

        <div className="grid">
          {gallery.map((img, i) => (
            <img key={i} src={img} alt="Johnny Rocks" />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Johnny Rocks Entertainment</p>
        <p></p>
  
      </footer>
    </div>
  );
}