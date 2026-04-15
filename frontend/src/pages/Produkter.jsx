import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Produkter.css';
import usePageTitle from '../hooks/usePageTitle';
import { getProductFallbackImage } from '../utils/productImageFallback';

const Produkter = () => {
  usePageTitle('Produkter');

  // Tillstand for att spara var data, kolla om det laddar och fanga fel
  const [produkter, setProdukter] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Kors direkt nar komponenten/produktsidan dyker upp pa skarmen
  useEffect(() => {
    // Anropar lanken in till Express-servern (Var "bro")
    fetch('http://localhost:3000/api/produkter')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Natverksfel vid hamtning av produkter');
        }
        return res.json();
      })
      .then((data) => {
        // Om allt gick bra: Spara in produkterna
        setProdukter(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="produkter-container">
        <h2>Laddar produkter...</h2>
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="produkter-container">
        <h2>Fel</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="produkter-container">
      <h1 className="produkter-title">Vara Produkter</h1>
      <p className="produkter-subtitle">Upptack vart fantastiska sortiment</p>

      <div className="produkter-grid">
        {produkter.map((produkt) => (
          <Link
            key={produkt.id}
            to={`/produkter/${produkt.slug}`}
            className="produkt-card"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            {produkt.image && (
              <div className="produkt-image-wrapper">
                <img
                  src={produkt.image}
                  alt={produkt.namn}
                  className="produkt-image"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = getProductFallbackImage(produkt.namn);
                  }}
                />
              </div>
            )}
            <div className="produkt-content">
              <h3 className="produkt-name">{produkt.namn}</h3>
              {produkt.sku && <span className="produkt-sku">SKU: {produkt.sku}</span>}
              <p className="produkt-desc">{produkt.beskrivning || 'Ingen beskrivning tillganglig.'}</p>
              <div className="produkt-footer">
                <span className="produkt-price">{produkt.pris} kr</span>
                <button className="produkt-button">Kop Nu</button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Produkter;
