CREATE DATABASE IF NOT EXISTS kickoff_db;
USE kickoff_db;

CREATE TABLE IF NOT EXISTS pitches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  city VARCHAR(50) NOT NULL,
  surface_type VARCHAR(30) NOT NULL,
  price_per_hour DECIMAL(6,2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS matches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  match_date DATE NOT NULL,
  match_time TIME NOT NULL,
  pitch_id INT NOT NULL,
  missing_players INT NOT NULL DEFAULT 0,
  level VARCHAR(30),
  FOREIGN KEY (pitch_id) REFERENCES pitches(id),
  UNIQUE (pitch_id, match_date, match_time)
);

INSERT INTO pitches (name, city, surface_type, price_per_hour) VALUES
('ספורטק דרום', 'תל אביב', 'דשא סינתטי', 150),
('מגרש נחלת יהודה', 'ראשון לציון', 'אספלט', 0),
('גני יהושע', 'תל אביב', 'דשא', 200);

INSERT INTO matches (title, match_date, match_time, pitch_id, missing_players, level) VALUES
('משחק 5 על 5 - ספורטק דרום', '2026-11-12', '20:00', 1, 1, 'חובבנים'),
('קטרגל חמישי ערב', '2026-11-12', '21:30', 2, 2, 'בינוני'),
('משחק שישי בבוקר', '2026-12-11', '09:00', 3, 4, 'מתחילים');