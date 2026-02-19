/*
  # Create Medicinal Plants Table

  1. New Tables
    - `medicinal_plants`
      - `id` (uuid, primary key) - Unique identifier for each plant
      - `name` (text) - Common name of the plant
      - `scientific_name` (text) - Scientific/botanical name
      - `description` (text) - Detailed description of the plant
      - `medicinal_uses` (text) - Medicinal properties and uses
      - `habitat` (text) - Natural habitat and growing conditions
      - `image_url` (text) - URL to plant image
      - `category` (text) - Plant category (herb, shrub, tree, etc.)
      - `created_at` (timestamp) - Record creation timestamp
      
  2. Security
    - Enable RLS on `medicinal_plants` table
    - Add policy for public read access (educational content)
    - Restrict write access to authenticated users only

  3. Indexes
    - Add index on name for search functionality
    - Add index on category for filtering
*/

CREATE TABLE IF NOT EXISTS medicinal_plants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  scientific_name text NOT NULL,
  description text NOT NULL,
  medicinal_uses text NOT NULL,
  habitat text NOT NULL,
  image_url text NOT NULL,
  category text DEFAULT 'herb',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE medicinal_plants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view medicinal plants"
  ON medicinal_plants
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert plants"
  ON medicinal_plants
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update plants"
  ON medicinal_plants
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete plants"
  ON medicinal_plants
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_medicinal_plants_name ON medicinal_plants(name);
CREATE INDEX IF NOT EXISTS idx_medicinal_plants_category ON medicinal_plants(category);