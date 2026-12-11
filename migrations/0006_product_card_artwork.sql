-- Separate artwork and realistic photography used on product cards.
-- Keep images_json unchanged for the full product popup gallery.
ALTER TABLE products ADD COLUMN illustration_image TEXT;
ALTER TABLE products ADD COLUMN realistic_image TEXT;
