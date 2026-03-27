function Kontakt() {
  return (
    <section className="kontakt">
      <div className="kontakt-box">
        <h2>Kontakt</h2>
        <p className="kontakt-text">Hör av dig så hör jag av mig!</p>
        <form className="kontakt-form">
          <input className="kontakt-input" type="text" placeholder="Ditt namn" /> 
          <input className="kontakt-input" type="email" placeholder="Din e-post" />
          <textarea className="kontakt-input" placeholder="Ditt meddelande" rows="5"></textarea>
          <button className="kontakt-knapp" type="submit">Skicka</button>
        </form>
      </div>
    </section>
  );
}

export default Kontakt;
