-- Draft only: NOT applied. Review by Claude Code and approval by Rodrigo required before running.
-- Creates the public-read storage bucket "catalogue-photos" for large catalogue WebP images.
-- Access model:
--   - Public read (bucket.public = true + SELECT policy on storage.objects for anon, authenticated).
--   - NO INSERT, UPDATE, or DELETE policies for anon or authenticated.
--   - Uploads, replacements, and deletions are performed by service_role only (bypasses RLS).
--   - Allowed MIME type: image/webp only; max file size: 1 MB (1,048,576 bytes).
-- Verified against live pg_policies on storage.objects (project zxemttgikhcusnxlfhjs):
--   existing policies are strictly scoped to bucket_id = 'user-photos' or 'message-images'
--   (no wildcard bucket policy exists).

BEGIN;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'catalogue-photos',
  'catalogue-photos',
  true,
  1048576,
  ARRAY['image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  name = EXCLUDED.name,
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "catalogue_photos_obj_select" ON storage.objects;

CREATE POLICY "catalogue_photos_obj_select"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'catalogue-photos');

COMMIT;
