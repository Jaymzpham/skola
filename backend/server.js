const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const db = new Database('produkter.db', { fileMustExist: true });

function ensureProductsTable() {
  const schemaRow = db
    .prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'produkter'")
    .get();

  const correctSchema = `
    CREATE TABLE produkter (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      namn TEXT NOT NULL,
      beskrivning TEXT,
      sku TEXT UNIQUE,
      slug TEXT UNIQUE,
      pris REAL NOT NULL,
      image TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `;

  if (!schemaRow) {
    db.exec(correctSchema);
    return;
  }

  const hasCorrectId =
    schemaRow.sql &&
    schemaRow.sql.toUpperCase().includes('ID INTEGER PRIMARY KEY AUTOINCREMENT');

  if (hasCorrectId) {
    return;
  }

  db.exec(`
    BEGIN TRANSACTION;

    CREATE TABLE produkter_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      namn TEXT NOT NULL,
      beskrivning TEXT,
      sku TEXT UNIQUE,
      slug TEXT UNIQUE,
      pris REAL NOT NULL,
      image TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    INSERT INTO produkter_new (id, namn, beskrivning, sku, slug, pris, image, created_at)
    SELECT
      COALESCE(id, rowid),
      namn,
      beskrivning,
      sku,
      slug,
      pris,
      image,
      COALESCE(created_at, CURRENT_TIMESTAMP)
    FROM produkter
    ORDER BY rowid;

    DROP TABLE produkter;
    ALTER TABLE produkter_new RENAME TO produkter;

    COMMIT;
  `);
}

ensureProductsTable();

app.get('/api/produkter', (req, res) => {
  try {
    const produkter = db.prepare('SELECT * FROM produkter ORDER BY id').all();
    res.json(produkter);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ett fel uppstod vid hamtning av produkter' });
  }
});

app.post('/api/produkter', (req, res) => {
  try {
    const { namn, beskrivning, sku, pris, image } = req.body;

    if (!namn || !pris) {
      return res.status(400).json({ error: 'Namn och pris ar obligatoriska' });
    }

    const slug = namn.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const stmt = db.prepare(
      'INSERT INTO produkter (namn, beskrivning, sku, slug, pris, image) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const result = stmt.run(namn, beskrivning || null, sku || null, slug, pris, image || null);

    res.status(201).json({ id: result.lastInsertRowid, message: 'Produkt skapad' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ett fel uppstod vid skapande av produkt' });
  }
});

app.get('/api/produkter/:slug', (req, res) => {
  try {
    const produkt = db.prepare('SELECT * FROM produkter WHERE slug = ?').get(req.params.slug);
    if (!produkt) {
      return res.status(404).json({ error: 'Produkt hittades inte' });
    }

    res.json(produkt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ett fel uppstod' });
  }
});

app.listen(port, () => {
  console.log(`Backend server kors pa http://localhost:${port}`);
});
