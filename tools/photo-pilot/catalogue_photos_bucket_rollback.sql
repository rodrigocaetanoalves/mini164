-- Draft rollback for catalogue_photos_bucket.sql (NOT applied).
-- Note: if any files have already been uploaded to the "catalogue-photos" bucket,
-- empty the bucket via the Supabase Storage API first (storage.objects has a foreign key
-- to storage.buckets, and deleting objects via the Storage API also cleans up underlying
-- S3 blobs cleanly).

BEGIN;

DROP POLICY IF EXISTS "catalogue_photos_obj_select" ON storage.objects;

DELETE FROM storage.buckets
WHERE id = 'catalogue-photos';

COMMIT;
