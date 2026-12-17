CREATE TABLE equipment (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  available BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE loans (
  id SERIAL PRIMARY KEY,
  equipment_id INTEGER NOT NULL REFERENCES equipment(id),
  borrower TEXT NOT NULL,
  borrowed_at TIMESTAMP NOT NULL DEFAULT NOW(),
  returned_at TIMESTAMP
);

INSERT INTO equipment (name, category, available) VALUES
  ('Ordinateur portable', 'informatique', TRUE),
  ('Videoprojecteur', 'audiovisuel', TRUE),
  ('Cable HDMI 5 m', 'cable', TRUE),
  ('Camera', 'audiovisuel', FALSE),
  ('Casque audio', 'audiovisuel', TRUE);

INSERT INTO loans (equipment_id, borrower) VALUES (4, 'Camille');
