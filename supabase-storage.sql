-- Create storage bucket for card images
INSERT INTO storage.buckets (id, name, public)
VALUES ('cards', 'cards', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to card images
CREATE POLICY "Allow public read access on cards bucket"
  ON storage.objects
  FOR SELECT
  TO anon
  USING (bucket_id = 'cards');

-- Allow authenticated uploads (optional, for admin)
CREATE POLICY "Allow authenticated uploads to cards bucket"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'cards');

-- Allow anon uploads too (for initial setup)
CREATE POLICY "Allow anon uploads to cards bucket"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'cards');
