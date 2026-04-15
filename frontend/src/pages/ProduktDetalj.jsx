import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProduktDetalj.css';
import usePageTitle from '../hooks/usePageTitle';
import { getProductFallbackImage } from '../utils/productImageFallback';

const ProduktDetalj = () => {
  const { slug } = useParams();
  const [produkt, setProdukt] = useState(null);
  const [liknande, setLiknande] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  usePageTitle(produkt ? produkt.namn : 'Produkt');

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`http://localhost:3000/api/produkter/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error('Produkt hittades inte');
        return res.json();
      })
      .then((data) => {
        setProdukt(data);
        return fetch('http://localhost:3000/api/produkter');
      })
      .then((res) => res.json())
      .then((alla) => {
        const andra = alla.filter((p) => p.slug !== slug).slice(0, 3);
        setLiknande(andra);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <div className="detalj-container"><p>Laddar...</p></div>;
  if (error) return <div className="detalj-container"><p className="detalj-error">{error}</p></div>;

  return (
    <div className="detalj-container">
      <div className="detalj-produkt">
        <div className="detalj-bild-wrapper">
          {produkt.image ? (
            <img
              src={produkt.image}
              alt={produkt.namn}
              className="detalj-bild"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = getProductFallbackImage(produkt.namn);
              }}
            />
          ) : (
            <div className="detalj-bild-placeholder" />
          )}
        </div>

        <div className="detalj-info">
          <h1 className="detalj-namn">{produkt.namn}</h1>
          {produkt.sku && <p className="detalj-sku">{produkt.sku}</p>}
          <p className="detalj-beskrivning">{produkt.beskrivning || 'Ingen beskrivning tillganglig.'}</p>
          <p className="detalj-pris">{produkt.pris} SEK</p>
          <button className="detalj-knapp">Lagg i varukorg</button>
        </div>
      </div>

      {liknande.length > 0 && (
        <section className="liknande-sektion">
          <h2 className="liknande-titel">Liknande produkter</h2>
          <div className="liknande-grid">
            {liknande.map((p) => (
              <Link key={p.id} to={`/produkter/${p.slug}`} className="liknande-kort">
                <div className="liknande-bild-wrapper">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.namn}
                      className="liknande-bild"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = getProductFallbackImage(p.namn);
                      }}
                    />
                  ) : (
                    <div className="liknande-bild-placeholder" />
                  )}
                </div>
                <div className="liknande-info">
                  <span className="liknande-namn">{p.namn}</span>
                  <span className="liknande-pris">{p.pris} SEK</span>
                </div>
                {p.sku && <span className="liknande-sku">{p.sku}</span>}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="trust-badges">
        <div className="badge">
          <span className="badge-ikon">Varld</span>
          <span>Gratis frakt och returer</span>
        </div>
        <div className="badge">
          <span className="badge-ikon">Flyg</span>
          <span>Expressfrakt</span>
        </div>
        <div className="badge">
          <span className="badge-ikon">Skydd</span>
          <span>Sakra betalningar</span>
        </div>
        <div className="badge">
          <span className="badge-ikon">Glad</span>
          <span>Nyheter varje dag</span>
        </div>
      </div>
    </div>
  );
};

export default ProduktDetalj;
