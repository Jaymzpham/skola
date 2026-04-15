import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminProdukter.css';
import usePageTitle from '../hooks/usePageTitle';

const AdminProdukter = () => {
  usePageTitle('Admin Produkter');

  const [produkter, setProdukter] = useState([]);
  const [laddad, setLaddad] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Hämtar produkter från backend när knappen trycks
  const laddaProdukter = () => {
    setLoading(true);
    setError(null);

    fetch('http://localhost:3000/api/produkter')
      .then((res) => {
        if (!res.ok) throw new Error('Kunde inte hämta produkter');
        return res.json();
      })
      .then((data) => {
        setProdukter(data);
        setLaddad(true);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  return (
    <div>
      <div className="admin-header">
        <h2>Produkter</h2>
        <button onClick={laddaProdukter} disabled={loading}>
          {loading ? 'Laddar...' : 'Ladda produkter'}
        </button>
        <button onClick={() => navigate('/admin/products/new')}>Ny produkt</button>
      </div>

      {error && <p className="error">{error}</p>}

      {laddad && (
        <table className="produkt-tabell">
          <thead>
            <tr>
              <th>Namn</th>
              <th>SKU</th>
              <th>Pris</th>
            </tr>
          </thead>
          <tbody>
            {produkter.map((p) => (
              <tr key={p.id}>
                <td>{p.namn}</td>
                <td>{p.sku}</td>
                <td>{p.pris}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminProdukter;
