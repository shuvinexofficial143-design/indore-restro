ALTER TABLE website_content ADD COLUMN brand_name text NOT NULL DEFAULT 'THE ROYAL TABLE' CHECK(length(brand_name) BETWEEN 2 AND 40);
ALTER TABLE website_content ADD COLUMN brand_tagline text NOT NULL DEFAULT 'INDORE · EST. CONCEPT' CHECK(length(brand_tagline)<=60);
ALTER TABLE website_content ADD COLUMN contact_note text NOT NULL DEFAULT '' CHECK(length(contact_note)<=200);
ALTER TABLE website_content ADD COLUMN show_experience boolean NOT NULL DEFAULT true;
ALTER TABLE website_content ADD COLUMN show_signature boolean NOT NULL DEFAULT true;
CREATE TABLE demo_media (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 restaurant_id uuid NOT NULL REFERENCES restaurants(id),
 slot text NOT NULL CHECK(length(slot) BETWEEN 1 AND 100),
 payload text NOT NULL CHECK(length(payload) BETWEEN 1 AND 350000),
 width integer NOT NULL CHECK(width BETWEEN 1 AND 1600),
 height integer NOT NULL CHECK(height BETWEEN 1 AND 1600),
 updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(restaurant_id,slot)
);
