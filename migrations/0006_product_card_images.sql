-- Add independent artwork and realistic-photo fields for product cards.
-- Existing images_json remains the separate gallery used by the product detail popup.
ALTER TABLE products ADD COLUMN illustration_image TEXT NOT NULL DEFAULT '';
ALTER TABLE products ADD COLUMN realistic_image TEXT NOT NULL DEFAULT '';
