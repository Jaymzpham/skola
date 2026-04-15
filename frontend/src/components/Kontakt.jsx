import { useState } from 'react';

function Kontakt() {
  const [skickad, setSkickad] = useState(false);

  function hanteraSkicka(e) {
    e.preventDefault();
    setSkickad(true);
  }

  return (
    <section className="kontakt">
      <div className="kontakt-box">
        <div className="kontakt-rubrik">
          <h2>Kontakt</h2>
          <p className="kontakt-text">Hör av dig så hör jag av mig!</p>
        </div>
        <div className="kontakt-kolumner">
          <div className="kontakt-info">
            <div className="kontakt-detaljer">
              <p>📧 james@skola.se</p>
              <p>📞 070-000 00 00</p>
              <p>📍 Helsingborg, Sverige</p>
            </div>
          </div>
          <div className="kontakt-formular">
            {skickad ? (
              <p className="kontakt-bekraftelse">Tack! Ditt meddelande är skickat.</p>
            ) : (
              <form className="kontakt-form" onSubmit={hanteraSkicka}>
                <input className="kontakt-input" type="text" placeholder="Ditt namn" />
                <input className="kontakt-input" type="email" placeholder="Din e-post" />
                <textarea className="kontakt-input" placeholder="Ditt meddelande" rows="5"></textarea>
                <button className="kontakt-knapp" type="submit">Skicka</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Kontakt;
