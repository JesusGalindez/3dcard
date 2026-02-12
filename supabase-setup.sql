-- ============================================
-- Supabase setup for Pokémon Holographic Cards
-- ============================================

-- Create the cards table
CREATE TABLE IF NOT EXISTS cards (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text        NOT NULL,
  image_url   text        NOT NULL,
  color1      text,
  color2      text,
  color3      text,
  color4      text,
  color5      text,
  card_type   text        DEFAULT 'standard',
  hp          integer,
  description text,
  created_at  timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE cards ENABLE ROW LEVEL SECURITY;

-- Allow public (anon) read access
CREATE POLICY "Allow public read access"
  ON cards
  FOR SELECT
  TO anon
  USING (true);

-- ============================================
-- Seed data
-- ============================================

INSERT INTO cards (name, image_url, color1, color2, card_type, hp, description)
VALUES (
  'Charizard GX',
  'assets/Charizard.png',
  '#fac',
  '#ddccaa',
  'standard',
  250,
  'Charizard GX - Fire & Flying type. Devastating Flare Blitz attack.'
);

INSERT INTO cards (name, image_url, color1, color2, card_type, hp, description)
VALUES (
  'Corazón Future',
  'assets/corazon-future.jpeg',
  '#00d4ff',
  '#ff00e6',
  'standard',
  200,
  'Corazón Future - A futuristic holographic heart card.'
);

INSERT INTO cards (name, image_url, color1, color2, color3, color4, color5, card_type, hp, description)
VALUES (
  'Corazón Poké',
  'assets/corazon-poke.jpeg',
  '#efb2fb',
  '#acc6f8',
  '#69e4a5',
  '#8ec5d6',
  '#b98cce',
  'rainbow',
  180,
  'Corazón Poké - A rainbow holographic heart card with 5-color spectrum.'
);
