import ehandel from '../assets/ehandel.jpg';
import foretag from '../assets/Företag.jpg';
import portfolio from '../assets/Portfolio.jpg';

function Projekt() {
  return (
    <section className="projekt">
      <h2>Mina Projekt</h2>
      <div className="projekt-grid">
        <div className="projekt-kort">
          <h3>Projekt 1</h3>
          <p>PORTFOLIO</p>
          <img src={portfolio} className="foretag-bild" alt="Portfolio" />
          <a href="#" className="knapp">Se projekt</a>
        </div>
        <div className="projekt-kort">
          <h3>Projekt 2</h3>
          <p>DARAKURSER</p>
          <img src={foretag} className="foretag-bild" alt="Darakurser" />
          <a href="#" className="knapp">Se hemsida</a>
        </div>
        <div className="projekt-kort">
          <h3>Projekt 3</h3>
          <p>E-HANDEL</p>
          <img src={ehandel} className="foretag-bild" alt="E-handel" />
          <a href="#" className="knapp">Se Hemsida</a>
        </div>
      </div>
    </section>
  );
}

export default Projekt;
